export default function ListFill({ title, items }: { title: string, items: readonly string[] }) {
  return (
        <div>
          <h3 className="text-section-heading border-b-2 border-line pb-3">{title}</h3>
          <ul className="mt-4 space-y-3 sm:columns-2 md:columns-3 sm:gap-x-8">
            {items.map((s) => (
              <li key={s} className="text-paragraph relative pl-6">
                {s}
              </li>
            ))}
          </ul>
        </div>
  );
}

/*

*/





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
*/