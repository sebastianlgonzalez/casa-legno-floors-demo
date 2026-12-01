export default function List({
  title,
  description,
  items,
  columns = false,
}: {
  title: string;
  description?: string;
  items: readonly string[];
  columns?: boolean;
}) {
  return (
    <div>
      <h3 className="text-sub-heading border-b-2 border-line pb-3">
        {title}
      </h3>
      {description && <p className="text-paragraph mt-4">{description}</p>}
      <ul className={`mt-4 ${columns ? "columns-[152px] gap-x-8" : ""}`}>
        {items.map((item) => (
          <li
            key={item}
            className="text-paragraph relative break-inside-avoid pb-3 pl-6"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}