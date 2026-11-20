import { reader } from "@/src/app/reader";
import ListFill from "@/src/components/ListFill";
import { cache } from "react";

const getProductsData = cache(async () => {
  return await reader.singletons.products.read();
});

export default async function Products() {
  const products = await getProductsData();

  if (!products) return null;

  return (
    <main className="article">
      <h1 className="text-main-heading">
        {products.title}
      </h1>

      <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <ListFill title={products.speciesHeading} items={products.species}></ListFill>
        <ListFill title={products.finishesHeading} items={products.finishes}></ListFill>



      <h2 className="text-section-heading mt-16 border-t-2 border-line pt-14">
        {products.infoHeading}
      </h2>
      <div className="mt-8 space-y-6">
        {products.info.map((p, i) => (
          <p className="text-paragraph" key={i}>
            {p}
          </p>
        ))}
      </div>
    </main>
  );
}

/*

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

*/
