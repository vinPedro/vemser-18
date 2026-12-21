import type { ReactNode } from "react";

interface CalloutProps {
  children: ReactNode;
  className?: string;
}

export default function Callout({ children, className = "" }: CalloutProps) {
  return (
    <div
      className={`rounded-xl border border-slate-700 bg-slate-900/60 p-5 text-sm leading-relaxed text-slate-300 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
