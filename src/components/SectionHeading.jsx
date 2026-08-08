export default function SectionHeading({ eyebrow, title, desc, align = "left", light = false }) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`text-xs font-semibold tracking-[0.18em] uppercase mb-3 ${light ? "text-gold-light" : "text-gold"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-display text-[32px] sm:text-[40px] leading-[1.1] font-medium ${light ? "text-cream" : "text-forest"}`}>
        {title}
      </h2>
      {desc && <p className={`mt-4 text-[15px] leading-relaxed ${light ? "text-cream/70" : "text-ink/60"}`}>{desc}</p>}
    </div>
  );
}
