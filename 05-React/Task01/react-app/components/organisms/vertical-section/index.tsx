import type { ReactNode } from "react";
import ImageCard from "@/components/molecules/image-card";
import TextCard from "@/components/molecules/text-card";

interface Step {
  label: string;
  title: string;
  description: ReactNode;
  icon?: ReactNode;
}

interface VerticalSectionProps {
  label: string;
  title: string;
  subtitle?: string;
  image?: {
    src: string;
    alt: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  steps: Step[];
  columns?: 2 | 3;
  callout?: ReactNode;
  className?: string;
}

const rowSpan: Record<number, string> = {
  2: "md:col-span-6",
  3: "md:col-span-4",
};

const lastRowSpan: Record<number, string> = {
  1: "md:col-span-12",
  2: "md:col-span-6",
};

export default function VerticalSection({
  label,
  title,
  subtitle,
  image,
  steps,
  columns,
  callout,
  className = "",
}: VerticalSectionProps) {
  const cardSpan = (index: number) => {
    if (!columns) return "md:flex-1";
    const remainder = steps.length % columns;
    if (remainder && index >= steps.length - remainder) {
      return lastRowSpan[remainder];
    }
    return rowSpan[columns];
  };

  return (
    <div className={`vertical-section ${className}`.trim()}> 
    <section
      className={`mx-auto max-w-5xl space-y-10 px-6 py-16 text-slate-200`}
    >
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          {label}
        </p>
        <h2 className="text-3xl font-bold leading-tight text-white">{title}</h2>
        {subtitle && <p className="text-slate-400">{subtitle}</p>}
      </header>

      {image && <ImageCard {...image} />}

      <div
        className={
          columns
            ? "grid gap-6 md:grid-cols-12"
            : "flex flex-col gap-6 md:flex-row"
        }
      >
        {steps.map((step, index) => (
          <TextCard key={step.label} className={cardSpan(index)} {...step} />
        ))}
      </div>

      {callout}
    </section>
    </div>
  );
}
