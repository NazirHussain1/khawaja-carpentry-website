import { PackageCheck, MapPin, ArrowRight } from 'lucide-react';
import CTASection from '../components/common/CTASection.jsx';
import { industries, serviceAreas } from '../data/industries.js';
import { createWhatsAppUrl } from '../config/constants.js';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import { CallIcon } from '../components/common/ContactIcons.jsx';

const whatsappUrl = `https://wa.me/971542046121?text=${encodeURIComponent('Hello, I need a quote for pallets, crates, plastic pallets, or jumbo bags.')}`;

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">{eyebrow}</span>}
      <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-base leading-8 text-slate-600">{subtitle}</p>}
    </div>
  );
}

export default function Industries() {
  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-150px)] overflow-hidden bg-[#2a170f] text-white lg:h-[calc(100vh-128px)] lg:min-h-[540px]">
        <img className="absolute inset-0 -z-20 h-full w-full object-cover" src="https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp" alt="" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(42,23,15,0.92),rgba(91,53,31,0.72)_50%,rgba(42,23,15,0.62))]" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[calc(100svh-150px)] max-w-7xl flex-col justify-center px-4 py-7 sm:px-6 lg:h-full lg:min-h-0 lg:px-8 lg:py-6">
          <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#fff2dd]" aria-label="Breadcrumb">
            <a className="transition hover:text-white" href="/" data-spa-link="true">Home</a>
            <span>/</span>
            <span className="text-white">Industries</span>
          </nav>
          <div className="flex flex-1 items-center pt-6 lg:pt-2">
            <div className="w-full max-w-xl">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f3c16a] sm:text-xs">Industries We Serve</span>
              <h1 className="brand-arabic-style mt-3 max-w-xl text-4xl leading-[0.98] sm:text-5xl lg:text-6xl">Pallet & Packaging Solutions</h1>
              <h2 className="mt-3 text-lg font-semibold text-[#fff2dd] sm:text-xl lg:text-2xl">For Every UAE Business Sector</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                Serving construction, logistics, food, pharma, manufacturing, oil and gas, and export operations across the UAE.
              </p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-6 py-3 text-sm font-bold text-[#5b351f] shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:bg-[#fff2dd] sm:min-h-0" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="size-5" /> Get Quote
                </a>
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/45 bg-black/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/10 sm:min-h-0" href="/contact" data-spa-link="true">
                  Contact Us <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Our Industries" title="Built for Demanding Commercial & Industrial Workflows" subtitle="Industry-specific pallet, crate, and packaging supply for businesses across the UAE." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <article className="flex items-center justify-center gap-3 border border-[#ead2b5] bg-white p-5 shadow-[0_12px_28px_rgba(63,36,23,0.06)]" key={industry}>
                <PackageCheck className="shrink-0 text-[#8b4f24]" size={22} />
                <span className="font-black text-[#2a170f]">{industry}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Delivery Coverage" title="We Deliver Across UAE" subtitle="Nationwide delivery to all major industrial zones and emirates." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceAreas.map((area) => (
              <article className="flex items-center gap-3 border border-[#ead2b5] bg-white p-5 shadow-[0_12px_28px_rgba(63,36,23,0.06)]" key={area}>
                <MapPin className="shrink-0 text-[#8b4f24]" size={24} />
                <span className="font-black text-[#2a170f]">{area}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}