type Program = {
  name: string;
  thickness: string;
  width: string;
  length: string;
  topLayer: string;
  core: string;
};

const programs: Program[] = [
  {
    name: "PRESTIGE / Maxi",
    thickness: '1/2" (13mm) or 5/8" (16mm)',
    width: '3 9/16" (90mm) or 4 3/4" (120mm)',
    length: '60" (1,500mm)',
    topLayer: "3mm or 4mm",
    core: "Birch Plywood",
  },
  {
    name: "CARISMA / Maxi",
    thickness: '1/2" (13mm) or 5/8" (16mm)',
    width: '5 1/2" (140mm) or 7" (180mm) or 8 3/4" (220mm) or 10" (250mm)',
    length: '96" (2,400mm)',
    topLayer: "4mm",
    core: "Birch Plywood",
  },
  {
    name: "Signature (XL) Mini/Maxi",
    thickness: '3/4" (19/21mm)',
    width: '5 1/2" (140mm) or 7" (180mm) or 8 3/4" (220mm) or 10" (250mm)',
    length: '96" (2,440mm)',
    topLayer: "6mm",
    core: "Birch Plywood",
  },
  {
    name: "EGO",
    thickness: '3/4" (19/21mm)',
    width: '12" (290-300mm)',
    length: '86 1/2" (2,200mm)',
    topLayer: "6mm",
    core: "Birch Plywood",
  },
  {
    name: "MEGA",
    thickness: '3/4" (19/21mm)',
    width: '13 1/2" (340mm)',
    length: '153 1/2" (3,900mm)',
    topLayer: "6mm",
    core: "Birch Plywood",
  },
  {
    name: "MYTH",
    thickness: '3/4" (19/21mm)',
    width: '20" (500mm)',
    length: '118" (3,000mm)',
    topLayer: "6mm",
    core: "Birch Plywood",
  },
];

const columns = [
  { key: "name", label: "Programs" },
  { key: "thickness", label: "Thickness" },
  { key: "width", label: "Width" },
  { key: "length", label: "Lengths-RL" },
  { key: "topLayer", label: "Top Layer" },
  { key: "core", label: "Core" },
] as const;

export default function SpecsTable() {
  return (
    <div className="overflow-x-auto">
      <table className="text-paragraph w-full min-w-[56rem] border-collapse border border-black text-center">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className="border border-black px-3 py-1 font-normal"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {programs.map((program) => (
            <tr key={program.name}>
              {columns.map((col) =>
                col.key === "name" ? (
                  <th
                    key={col.key}
                    scope="row"
                    className="border border-black px-3 py-1 font-normal"
                  >
                    {program[col.key]}
                  </th>
                ) : (
                  <td key={col.key} className="border border-black px-3 py-1">
                    {program[col.key]}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}