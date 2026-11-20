import { reader } from "@/src/app/reader";
import Link from "next/link";
import { cache } from "react";

const getTradingProgramData = cache(async () => {
  return await reader.singletons.tradingProgram.read();
});

export default async function TradingProgram() {
  const tradingProgram = await getTradingProgramData();

  if (!tradingProgram) return null;
  return (
    <main className="article">
      <h1 className="text-main-heading">
        {tradingProgram.title}
      </h1>

      <h2 className="text-sub-heading mt-10">
        {tradingProgram.subheading}
      </h2>

      <div className="mt-6 space-y-6">
        {tradingProgram.intro.map((p, i) => (
          <p key={i} className="text-paragraph">
            {p}
          </p>
        ))}
      </div>

      <div className="mt-16 grid gap-x-16 gap-y-12 grid-cols-2">
        {tradingProgram.groups.map((g) => (
          <div key={g.title}>
            <h3 className="border-b-2 border-line pb-3 font-oswald text-section-heading">
              {g.title}
            </h3>
            <p className="mt-5 text-xl leading-9 text-neutral-950">{g.text}</p>
            <ul className="mt-5 space-y-3">
              {g.items.map((item) => (
                <li key={item} className="relative pl-6 text-xl leading-9 text-neutral-950 before:absolute before:left-0 before:top-[0.75em] before:size-1.5 before:rounded-full before:bg-neutral-400">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 border-t border-line pt-14 text-center">
        <p className="mx-auto text-xl leading-9 text-neutral-950">
          {tradingProgram.closingText}
        </p>
        <Link
          href="/contacts"
          className="mt-8 inline-block bg-neutral-900 px-8 py-4 text-[15px] font-normal uppercase tracking-widest text-white no-underline transition-colors hover:bg-neutral-700"
        >
          {tradingProgram.buttonLabel}
        </Link>
      </div>
    </main>
  );
}