import {Metadata} from "next";

type KeystaticSeo = {
	title?: string | null;
	description?: string | null;
	image?: string | null;
	canonicalUrl?: string | null;
};

type MetadataArgs = {
	seo?: KeystaticSeo;
	fallbackTitle: string;
	pagePath: string;
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;
const siteName = "Pianeta Legno Floors USA";

export function constructMetadata({
	seo,
	fallbackTitle,
	pagePath
}: MetadataArgs): Metadata {
	const title = seo?.title ?? fallbackTitle;
	const description = seo?.description ?? undefined;

	const normalizedPath = pagePath.startsWith("/") ? pagePath : `/${pagePath}`;
	const canonicalUrl = seo?.canonicalUrl ?? `${baseUrl}${normalizedPath}`;
	const pageUrl = `${baseUrl}${normalizedPath}`;

	const ogImages = seo?.image
		? [{url: `${baseUrl}${seo.image}`, width: 1200, height: 630}]
		: [];

	return {
		title,
		description,
		alternates: {
			canonical: canonicalUrl
		},
		openGraph: {
			title,
			description,
			url: pageUrl,
			siteName,
			images: ogImages
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: ogImages.map((img) => img.url)
		}
	};
}
