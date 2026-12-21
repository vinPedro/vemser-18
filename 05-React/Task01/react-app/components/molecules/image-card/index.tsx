import Image from "next/image";

interface ImageCardProps {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function ImageCard({
  src,
  alt,
  caption,
  width = 1200,
  height = 675,
  className = "",
}: ImageCardProps) {
  return (
    <figure
      className={`w-full rounded-2xl border border-slate-700 bg-slate-950 p-5 text-slate-200 shadow-2xl ${className}`.trim()}
    >
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full"
        />
      </div>

      {caption && (
        <figcaption className="mt-4 flex items-center justify-between gap-4 text-xs text-slate-400">
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
