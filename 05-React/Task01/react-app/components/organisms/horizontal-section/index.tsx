import type { ReactNode } from "react";
import ImageCard from "@/components/molecules/image-card";

interface HorizontalSectionProps {
  label: string;
  title: string;
  children: ReactNode;
  image: {
    src: string;
    alt: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  imagePosition?: "left" | "right";
  className?: string;
}

export default function HorizontalSection({
  label,
  title,
  children,
  image,
  imagePosition = "right",
  className = "",
}: HorizontalSectionProps) {
  const imageFirst = imagePosition === "left";

  return (
    <section
      className={`mx-auto grid max-w-5xl items-center gap-10 px-6 py-16 text-slate-200 md:grid-cols-2 ${className}`.trim()}
    >
      <div className={`space-y-6 ${imageFirst ? "md:order-2" : ""}`}>
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          {label}
        </p>
        <h2 className="text-3xl font-bold leading-tight text-white">{title}</h2>
        <div className="space-y-4 text-base leading-relaxed text-slate-300">
          {children}
        </div>
      </div>

      <div className={`w-full ${imageFirst ? "md:order-1" : ""}`}>
        <ImageCard {...image} />
      </div>
    </section>
  );
}
