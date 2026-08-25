import { BadgeCheck, Quote, Star } from 'lucide-react';
import { CallIcon } from '../components/common/ContactIcons.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import { createWhatsAppUrl } from '../config/constants.js';

const whatsappUrl = `https://wa.me/971542046121?text=${encodeURIComponent('Hello, I want to work with a trusted pallet supplier in UAE.')}`;

const testimonials = [
  ['Ahmed Logistics LLC', 'Excellent quality wooden pallets and fast delivery in Dubai.'],
  ['Al Noor Warehouse', 'Affordable pricing and custom pallet sizes exactly as required.'],
  ['Global Shipping UAE', 'Reliable export pallet supplier with great support.'],
  ['Industrial Packing Solutions', 'Wooden crates and pallets are always delivered on time.'],
  ['UAE Factory Supplies', 'Professional team and strong quality pallets for bulk orders.'],
  ['Gulf Storage Company', 'Best supplier for warehouse pallets and packaging materials.']
];

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">{eyebrow}</span>}
      <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-base leading-8 text-slate-600">{subtitle}</p>}
    </div>
  );
}

export default function Testimonials() {
  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-150px)] overflow-hidden bg-[#2a170f] text-white lg:h-[calc(100vh-128px)] lg:min-h-[540px]">
        <img className="absolute inset-0 -z-20 h-full w-full object-cover" src="https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp" alt="" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(42,23,15,0.92),rgba(91,53,31,0.72)_50%,rgba(42,23,15,0.62))]" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[calc(100svh-150px)] max-w-7xl flex-col justify-center px-4 py-7 sm:px-6 lg:h-full lg:min-h-0 lg:px-8 lg:py-6">
          <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#fff2dd]" aria-label="Breadcrumb">
            <a className="transition hover:text-white" href="/" data-spa-link="true">Home</a>
            <span>/</span>
            <span className="text-white">Testimonials</span>
          </nav>
          <div className="flex flex-1 items-center pt-6 lg:pt-2">
            <div className="w-full max-w-xl">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f3c16a] sm:text-xs">Testimonials — Client Reviews</span>
              <h1 className="brand-arabic-style mt-3 max-w-xl text-4xl leading-[0.98] sm:text-5xl lg:text-6xl">Faisal Fareed Woods TR L.L.C</h1>
              <h2 className="mt-3 text-lg font-semibold text-[#fff2dd] sm:text-xl lg:text-2xl">Trusted by UAE Industrial Clients</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                Trusted by warehouses, factories, exporters, logistics companies, and industrial businesses across UAE.
              </p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-6 py-3 text-sm font-bold text-[#5b351f] shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:bg-[#fff2dd] sm:min-h-0" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="size-5" /> Get Quote
                </a>
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/45 bg-black/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/10 sm:min-h-0" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="size-5" /> WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Trusted Feedback" title="What Our Clients Say" subtitle="Premium pallet and packaging supply trusted by UAE businesses." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map(([name, review], index) => (
              <article className="group border border-[#ead2b5] bg-white p-7 shadow-[0_18px_38px_rgba(63,36,23,0.08)] transition duration-300 hover:border-[#d18a2f] hover:shadow-[0_22px_44px_rgba(63,36,23,0.14)]" key={name}>
                <div className="flex items-start justify-between gap-4">
                  <div className="grid size-12 place-items-center rounded-full bg-[#fff8ed] text-[#8b4f24] shadow-lg shadow-[#2a170f]/20">
                    <Quote size={23} />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#fff8ed] px-3 py-1 text-xs font-bold text-[#8b4f24]">
                    <BadgeCheck size={13} />
                    Verified Client
                  </span>
                </div>

                <div className="mt-5 flex gap-1 text-[#f3c16a]" aria-label="5 star rating">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star className="transition duration-300 group-hover:scale-110" fill="currentColor" size={18} strokeWidth={0} style={{ transitionDelay: `${star * 40}ms` }} key={star} />
                  ))}
                </div>

                <p className="mt-5 text-base leading-8 text-slate-600">"{review}"</p>
                <h3 className="mt-7 font-serif text-2xl font-normal text-[#2a170f]">{name}</h3>
                <span className="mt-2 block text-sm font-semibold text-[#8b4f24]">UAE Industrial Client #{index + 1}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#2a170f] px-4 py-14 text-center text-white sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl font-normal">Ready to Work With a Trusted Pallet Supplier?</h2>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-7 py-4 text-sm font-extrabold text-[#5b351f] transition hover:-translate-y-1 hover:bg-[#fff2dd]" href={whatsappUrl} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="size-5" /> Request Quote
          </a>
          <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/15" href="tel:+971588441600">
            <CallIcon className="size-5" /> Call Now
          </a>
          <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/15" href={whatsappUrl} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="size-5" /> WhatsApp Us
          </a>
        </div>
      </section>
    </>
  );
}