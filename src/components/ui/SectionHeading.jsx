const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
}) => {
  const alignment =
    align === "center"
      ? "text-center mx-auto"
      : "text-left";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-300/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl font-semibold leading-tight text-leaf-900 md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-7 text-gray-500 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
