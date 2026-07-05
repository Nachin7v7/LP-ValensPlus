interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-[820px] ${alignClass} mb-14`}>
      {eyebrow && (
        <span
          className={`inline-block text-xs font-bold tracking-[0.12em] uppercase mb-4 px-4 py-1.5 rounded-full ${
            light
              ? "bg-white/10 text-celeste border border-white/10"
              : "bg-white text-azul border border-celeste/30 shadow-sm"
          }`}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className={`text-3xl md:text-4xl font-extrabold ${
          light ? "text-white" : "text-azul"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-5 text-[1.05rem] leading-relaxed ${
            light ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
