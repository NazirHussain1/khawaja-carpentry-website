export function SectionHeading({ eyebrow, title, subtitle, className = '' }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      {eyebrow && (
        <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base leading-8 text-slate-600">{subtitle}</p>
      )}
    </div>
  );
}

export function PageHero({ 
  eyebrow, 
  title, 
  subtitle, 
  breadcrumbs,
  ctaPrimary,
  ctaSecondary,
  className = ''
}) {
  return (
    <section className={`relative isolate min-h-[calc(100svh-150px)] overflow-hidden bg-[#2a170f] text-white lg:h-[calc(100vh-128px)] lg:min-h-[540px] ${className}`}>
      <img 
        className="absolute inset-0 -z-20 h-full w-full object-cover" 
        src="https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp" 
        alt="" 
        aria-hidden="true" 
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(42,23,15,0.92),rgba(91,53,31,0.72)_50%,rgba(42,23,15,0.62))]" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[calc(100svh-150px)] max-w-7xl flex-col justify-center px-4 py-7 sm:px-6 lg:h-full lg:min-h-0 lg:px-8 lg:py-6">
        {breadcrumbs && (
          <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#fff2dd]" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={crumb.href || crumb.label}>
                {i > 0 && <span>/</span>}
                {crumb.href ? (
                  <a className="transition hover:text-white" href={crumb.href} data-spa-link="true">
                    {crumb.label}
                  </a>
                ) : (
                  <span className="text-white">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        <div className="flex flex-1 items-center pt-6 lg:pt-2">
          <div className="w-full max-w-xl">
            {eyebrow && (
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f3c16a] sm:text-xs">
                {eyebrow}
              </span>
            )}
            <h1 className="brand-arabic-style mt-3 max-w-xl text-4xl leading-[0.98] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            {subtitle && (
              <h2 className="mt-3 text-lg font-semibold text-[#fff2dd] sm:text-xl lg:text-2xl">
                {subtitle}
              </h2>
            )}
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              {ctaPrimary && <PrimaryButton className="min-h-11 sm:min-h-0">{ctaPrimary}</PrimaryButton>}
              {ctaSecondary && <DarkButton className="border border-white/45 bg-black/10 min-h-11 sm:min-h-0">{ctaSecondary}</DarkButton>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}