import {reader} from "@/src/app/reader";
import {cache} from "react";

const getAboutData = cache(async () => {
	return await reader.singletons.about.read();
});

const TIPS = [
  {
    title: "Cleaning & Usage",
    items: [
      "Sweep or vacuum regularly so abrasive dirt won't scratch the finish.",
      "Wipe up any spilled liquid quickly from your floor.",
      "Watch out for high heels—they are a hardwood floor's worst enemy after sand and water. Be mindful of sports footwear, particularly if worn or damaged.",
    ],
  },
  {
    title: "Mats & Carpets",
    items: [
      "Always place mats outside and inside entrances to prevent the build-up of sand and dirt.",
      "Put mats in front of the kitchen sink, dishwasher, and all workstations to protect your floor from dropped utensils, detergent, and food spills.",
    ],
  },
  {
    title: "Furniture Protection",
    items: [
      "Attach felt pads to the feet of all furniture to make moving easier and prevent scratches. Keep pads clean and replace them if damaged.",
      "Replace hard plastic casters with wide rubber or soft polyurethane/silicone casters.",
      "Protect the floor when moving heavy furniture: use a mat turned upside down with a slightly smaller piece of plywood on top of it, place the furniture on the plywood, and slide it safely.",
    ],
  },
  {
    title: "Moisture & Light",
    items: [
      "Maintain humidity levels between 40% and 60% year-round for your health and the protection of your wood.",
      "Use a hygrometer to ensure relative humidity remains in the recommended range.",
      "Avoid exposing the floor to intense sunlight or artificial light, which naturally causes wood to change color (especially lighter woods).",
      "Move carpets occasionally and use a minimum number of light sources to keep color changes uniform.",
    ],
  },
  {
    title: "Things to Avoid",
    items: [
      "Do not pour cleaners, acetone, or mineral spirits directly onto the floor.",
      "Do not use a wet mop that leaves excess water behind.",
      "Even with permitted systems, do not raise or lower the temperature of radiant/underfloor heating by more than 2.8°C (5°F) per day when turning the system on or off.",
    ],
  },
];

export default async function AboutPage() {
  const about = await getAboutData()

  if (!about) return null;

  return (
    <main className="mx-auto max-w-[900px] py-20 text-dark">
      <h1 className="font-oswald text-main-heading uppercase">
        {about.title}
      </h1>

      <div className="mt-10 space-y-6 font-open-sans">
        {about.story.map((p, i) => (
          <p key={i} className="text-xl text-paragraph leading-9">
            {p}
          </p>
        ))}
      </div>

      <h2 className="font-oswald text-4xl font-light uppercase leading-none tracking-[0.02em]">
        {about.tipsHeading}
      </h2>

      <p className="mt-4 text-sm uppercase tracking-[0.12em]">
        {about.tipsDescription}
      </p>

      <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
        {about.tips.map((section) => (
          <div key={section.title}>
            <h3 className="border-b border-line pb-3 font-oswald text-xl font-normal uppercase leading-none tracking-[0.02em]">
              {section.title}
            </h3>
            <ul className="mt-5 space-y-3">
              {section.items.map((item) => (
                <li
                  key={item}
                  className="relative pl-6 text-xl leading-9 text-neutral-950 before:absolute before:left-0 before:top-[0.75em] before:size-1.5 before:rounded-full before:bg-neutral-400"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}