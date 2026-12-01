import { reader } from "@/src/app/reader";
import { cache } from "react";
import List from "@/src/components/List";

const getProductsData = cache(async () => {
  return await reader.singletons.products.read();
});

export default async function Products() {
  const products = await getProductsData();

  if (!products) return null;

  return (
    <main>
      <div className="article">
        <h1 className="text-main-heading">
          {products.title}
        </h1>

        <div className="mt-10 grid gap-x-16 gap-y-12 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <List title={products.speciesHeading} items={products.species} columns />
          <List title={products.finishesHeading} items={products.finishes} columns />
        </div>

        <h2 className="text-main-heading mt-10">
          {products.infoHeading}
        </h2>
        <div className="mt-6 space-y-2">
          {products.info.map((p, i) => (
            <p key={i} className="text-paragraph indent-4">
              {p}
            </p>
          ))}
        </div>
      </div>
    </main>
  );
}