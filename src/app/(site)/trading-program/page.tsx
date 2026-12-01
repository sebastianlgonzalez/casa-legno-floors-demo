import { reader } from "@/src/app/reader";
import List from "@/src/components/List";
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

      <h2 className="text-sub-heading mt-4">
        {tradingProgram.subheading}
      </h2>

      <div className="mt-10 space-y-2">
        {tradingProgram.intro.map((p, i) => (
          <p key={i} className="text-paragraph indent-4">
            {p}
          </p>
        ))}
      </div>

      <div className="mt-10 grid gap-x-16 gap-y-12 grid-cols-2">
        {tradingProgram.groups.map((group) => (
          <List key={group.title} title={group.title} description={group.text} items={group.items} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <p className="text-sub-heading normal-case">
          {tradingProgram.closingText}
        </p>
        <Link
          href="/contacts"
          className="mt-6 text-paragraph text-white uppercase inline-block bg-neutral-900 px-8 py-4"
        >
          {tradingProgram.buttonLabel}
        </Link>
      </div>
    </main>
  );
}