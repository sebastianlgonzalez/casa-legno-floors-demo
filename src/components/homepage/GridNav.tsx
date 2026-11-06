import type { ReactNode } from "react";

export default function GridNav({ children }: { children: ReactNode }) {
  return (
    <div className="w-full mx-auto flex max-w-[1600px] flex-wrap gap-8 justify-center">
      {children}
    </div>
  );
}