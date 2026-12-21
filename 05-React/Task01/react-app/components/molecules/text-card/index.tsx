import type { ReactNode } from "react";

interface TextCardProps {
  label: string;
  title: string;
  description: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export default function TextCard({
  label,
  title,
  description,
  icon,
  className = "",
}: TextCardProps) {
  return (
    <article
      className={`flex flex-col gap-3 rounded-xl border border-slate-700 bg-slate-900/60 p-5 text-slate-200 ${className}`.trim()}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-amber-300">{label}</span>
        {icon}
      </div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <div className="text-sm leading-relaxed text-slate-300">{description}</div>
    </article>
  );
}
