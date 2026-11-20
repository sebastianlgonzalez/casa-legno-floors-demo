import {reader} from "@/src/app/reader";
import {cache} from "react";
import List from "@/src/components/List"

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

      <div className="mt-10 space-y-6">
        {about.story.map((p, i) => (
          <p className="text-paragraph" key={i}>
            {p}
          </p>
        ))}
      </div>

      <h2 className="text-main-heading mt-16">
        {about.tipsHeading}
      </h2>

      <p className="text-sub-heading mt-6">
        {about.tipsDescription}
      </p>

      <div className="text-paragraph grid gap-x-16 gap-y-12 grid-cols-2 mt-10">
        {about.tips.map((section) => (
          <List key={section.title} title={section.title} items={section.items} ></List>
        ))}
      </div>
    </main>
  );
}
