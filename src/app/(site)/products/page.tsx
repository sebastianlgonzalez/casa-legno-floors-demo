import {reader} from "@/src/app/reader";
import {cache} from "react";

const getProductsData = cache(async () => {
	return await reader.singletons.products.read();
});

export default async function Products() {
  const products = await getProductsData();

  if (!products) return null;

  return (
    <main>
      <div className="mx-auto max-w-[900px] py-14 md:py-20">
        <h1 className="font-oswald text-5xl font-light uppercase leading-none tracking-[0.02em] md:text-6xl">
          {products.title}
        </h1>

        <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <div>
            <h2 className="border-b border-line pb-3 font-oswald text-xl font-normal uppercase leading-none tracking-[0.02em]">{products.speciesHeading}</h2>
            <ul className="mt-5 sm:columns-2 md:columns-3 sm:gap-x-8">
              {products.species.map((s) => (
                <li key={s} className="relative break-inside-avoid pl-6 text-xl leading-9 text-neutral-950 before:absolute before:left-0 before:top-[0.75em] before:size-1.5 before:rounded-full before:bg-neutral-400">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="border-b border-line pb-3 font-oswald text-xl font-normal uppercase leading-none tracking-[0.02em]">{products.finishesHeading}</h2>
            <ul className="mt-5">
              {products.finishes.map((f) => (
                <li key={f} className="relative break-inside-avoid pl-6 text-xl leading-9 text-neutral-950 before:absolute before:left-0 before:top-[0.75em] before:size-1.5 before:rounded-full before:bg-neutral-400">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-14">
          <h2 className="font-oswald text-4xl font-light uppercase leading-none tracking-[0.02em]">
            {products.infoHeading}
          </h2>
          <div className="mt-8 space-y-6">
            {products.info.map((p, i) => (
              <p key={i} className="text-xl leading-9 text-neutral-950">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}