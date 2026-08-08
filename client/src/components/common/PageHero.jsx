export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="bg-[#1F3864] text-white border-b border-[#16294A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 text-center space-y-3">
        {eyebrow && (
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#E15B3F] bg-[#E15B3F]/10 border border-[#E15B3F]/30 px-3.5 py-1 rounded-full">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          {title}
        </h1>
        {description && (
          <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed pt-1 font-medium">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
