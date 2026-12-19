import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
};

export default function SectionHeading({ eyebrow, title, sub }: SectionHeadingProps) {
  return (
    <div className="section-head">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {sub ? <p className="section-sub">{sub}</p> : null}
    </div>
  );
}
