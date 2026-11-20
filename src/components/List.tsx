export default function List({ title, items }: { title: string, items: readonly string[] }) {
  return (
    <div>
      <h3 className="text-section-heading border-b-2 border-line pb-3">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="text-paragraph relative pl-6">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}