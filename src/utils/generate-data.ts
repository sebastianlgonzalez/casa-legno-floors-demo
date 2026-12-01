import fs from "fs/promises";
import path from "path";
import {reader} from "@/src/app/reader";

const CONTENT_DIR = path.join(process.cwd(), "content");

function prioritySort(a: any, b: any) {
	const aPriority = a.entry.priority ?? 0;
	const bPriority = b.entry.priority ?? 0;

	if (aPriority !== bPriority) return bPriority - aPriority;

	return a.entry.name.localeCompare(b.entry.name);
}

async function fetchCollections() {
	console.log("Fetching all collections...");

	const [whiteOaks, exotics, entireProjects, selectedProjects] =
		await Promise.all([
			reader.collections.whiteOaks.all(),
			reader.collections.exotics.all(),
			reader.collections.entireProjects.all(),
			reader.collections.selectedProjects.all()
		]);

	console.log("Fetched all collections");
	return {whiteOaks, exotics, entireProjects, selectedProjects};
}

async function writeJson(filePath: string, data: unknown) {
	await fs.mkdir(path.dirname(filePath), {recursive: true});
	await fs.writeFile(filePath, JSON.stringify(data, null, "\t"), "utf-8");
	console.log(`Written: ${path.relative(process.cwd(), filePath)}`);
}

async function run() {
	const {whiteOaks, exotics, entireProjects, selectedProjects} =
		await fetchCollections();

	const products = {
		whiteOaks: whiteOaks.sort(prioritySort).map(({slug, entry}) => ({
			slug,
			name: entry.name,
			thumbnail: entry.thumbnail ?? null,
			priority: entry.priority
		})),
		exotics: exotics.sort(prioritySort).map(({slug, entry}) => ({
			slug,
			name: entry.name,
			thumbnail: entry.thumbnail ?? null,
			priority: entry.priority
		}))
	};

	const projects = {
		entireProjects: entireProjects.sort(prioritySort).map(({slug, entry}) => ({
			slug,
			name: entry.name,
			thumbnail: entry.gallery?.[0] ?? null,
			units: entry.info?.unitsSupplied ?? null,
			priority: entry.priority
		})),
		selectedProjects: selectedProjects
			.sort(prioritySort)
			.map(({slug, entry}) => ({
				slug,
				name: entry.name,
				thumbnail: entry.gallery?.[0] ?? null,
				units: null,
				priority: entry.priority
			}))
	};

	[...products.whiteOaks, ...products.exotics].forEach(({slug, thumbnail}) => {
		if (!thumbnail) console.warn(`No thumbnail: products/${slug}`);
	});

	[...projects.entireProjects, ...projects.selectedProjects].forEach(
		({slug, thumbnail}) => {
			if (!thumbnail) console.warn(`No thumbnail: projects/${slug}`);
		}
	);

	await Promise.all([
		writeJson(path.join(CONTENT_DIR, "products/products.json"), products),
		writeJson(path.join(CONTENT_DIR, "projects/projects.json"), projects)
	]);

	console.log("Done");
}

run().catch((err) => {
	console.error("Failed:", err);
	process.exit(1);
});
