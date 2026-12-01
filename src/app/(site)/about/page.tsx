import {reader} from "@/src/app/reader";
import {cache} from "react";
import List from "@/src/components/List"
import Table from "@/src/components/Table";

const getAboutData = cache(async () => {
	return await reader.singletons.about.read();
});

export default async function AboutPage() {
  const about = await getAboutData()

  if (!about) return null;

  return (
    <main className="article">
      <h1 className="text-main-heading">
        {about.title}
      </h1>

      <div className="mt-6 space-y-2">
        {about.story.map((p, i) => (
          <p key={i} className="text-paragraph indent-4">
            {p}
          </p>
        ))}
      </div>

      <Table></Table>

      <h2 className="text-main-heading mt-10">
        {about.tipsHeading}
      </h2>

      <p className="text-sub-heading mt-4">
        {about.tipsDescription}
      </p>

      <div className="text-paragraph grid gap-x-16 gap-y-4 grid-cols-2 mt-10">
        {about.tips.map((section) => (
          <List key={section.title} title={section.title} items={section.items} ></List>
        ))}
      </div>
    </main>
  );
}
