import type { ReactNode } from "react";

type TProps = {
  th: ReactNode;
  en: ReactNode;
};

export function T({ th, en }: TProps) {
  return (
    <>
      <span className="th">{th}</span>
      <span className="en">{en}</span>
    </>
  );
}
