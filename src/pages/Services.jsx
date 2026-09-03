import { ArrowRight, CheckCircle2, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import CTASection from '../components/common/CTASection.jsx';
import ServicesSection from '../components/home/ServicesSection.jsx';
import HowWeWork from '../components/home/HowWeWork.jsx';
import { createWhatsAppUrl } from '../config/constants.js';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import { CallIcon } from '../components/common/ContactIcons.jsx';

const whatsappUrl = `https://wa.me/971542046121?text=${encodeURIComponent('Hello, I need a quote for pallets, crates, plastic pallets, or jumbo bags.')}`;

const serviceHighlights = [
  ['Custom Manufacturing', 'Pallets, crates, and packaging built to exact specifications.'],
  ['Bulk Supply', 'High-volume orders for warehouses, factories, and logistics companies.'],
  ['Free UAE Delivery', 'Delivery to Dubai, Sharjah, Abu Dhabi, JAFZA, and all emirates.'],
  ['ISPM-15 Certified', 'Heat-treated pallets and crates for international export compliance.'],
  ['Repair & Refurbish', 'Pallet sorting, reconditioning, and refurbishing services.'],
  ['15+ Years Experience', 'Trusted by hundreds of businesses across the UAE.'],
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

export default function Services() {
  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-150px)] overflow-hidden bg-[#2a170f] text-white lg:h-[calc(100vh-128px)] lg:min-h-[540px]">
        <img className="absolute inset-0 -z-20 h-full w-full object-cover" src="https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp" alt="" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(42,23,15,0.92),rgba(91,53,31,0.72)_50%,rgba(42,23,15,0.62))]" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[calc(100svh-150px)] max-w-7xl flex-col justify-center px-4 py-7 sm:px-6 lg:h-full lg:min-h-0 lg:px-8 lg:py-6">
          <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#fff2dd]" aria-label="Breadcrumb">
            <a className="transition hover:text-white" href="/" data-spa-link="true">Home</a>
            <span>/</span>
            <span className="text-white">Services</span>
          </nav>
          <div className="flex flex-1 items-center pt-6 lg:pt-2">
            <div className="w-full max-w-xl">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f3c16a] sm:text-xs">Industrial Packaging Services</span>
              <h1 className="brand-arabic-style mt-3 max-w-xl text-4xl leading-[0.98] sm:text-5xl lg:text-6xl">Complete Packaging Solutions</h1>
              <h2 className="mt-3 text-lg font-semibold text-[#fff2dd] sm:text-xl lg:text-2xl">Manufacturing, Repair, and Bulk Supply Across UAE</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                We provide end-to-end industrial packaging services including custom wooden pallets, crates, plastic pallets, jumbo bags, and repair services. Reliable quality, practical lead times, and nationwide delivery.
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
          <SectionHeading eyebrow="Our Services" title="Why Choose Our Services" subtitle="Practical packaging support for daily industrial operations across the UAE." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceHighlights.map(([title, text], index) => (
              <article className="border border-[#ead2b5] bg-white p-6 shadow-[0_18px_38px_rgba(63,36,23,0.08)]" key={index}>
                <div className="flex items-start gap-3">
                  <div className="shrink-0 grid size-12 place-items-center rounded-full bg-[#fff8ed] text-[#8b4f24]">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-black text-[#2a170f]">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ServicesSection />
      <HowWeWork />

      <section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">Quick Quote</span>
            <h2 className="mt-3 font-serif text-3xl font-normal text-[#2a170f] sm:text-4xl">Request a Free Packaging Quote</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Send your product type, quantity, size, and UAE delivery location. The request is saved and sent to our team for follow-up.
            </p>
          </div>
          <div className="border border-[#ead2b5] bg-white p-6 shadow-[0_18px_38px_rgba(63,36,23,0.08)]">
            <form action={whatsappUrl} target="_blank" rel="noreferrer" className="space-y-4">
              <input type="hidden" name="text" value="Hello, I need a quote for pallets, crates, plastic pallets, or jumbo bags." />
              <div className="grid gap-4 sm:grid-cols-2">
                <input type="text" placeholder="Your Name" className="border border-[#ead2b5] bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#8b4f24]" required />
                <input type="tel" placeholder="Phone Number" className="border border-[#ead2b5] bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#8b4f24]" required />
              </div>
              <input type="email" placeholder="Email Address" className="border border-[#ead2b5] bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#8b4f24]" required />
              <select className="border border-[#ead2b5] bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#8b4f24]" required>
                <option value="" disabled>Select Product</option>
                <option value="Wooden Pallets">Wooden Pallets</option>
                <option value="Plastic Pallets">Plastic Pallets</option>
                <option value="Wooden Crates">Wooden Crates</option>
                <option value="Plastic Jumbo Bags">Plastic Jumbo Bags</option>
                <option value="Custom Orders">Custom Requirement</option>
              </select>
              <textarea placeholder="Requirements (size, quantity, location, custom specs...)" className="border border-[#ead2b5] bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#8b4f24] min-h-28 resize-y" required />
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#5b351f] px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-[#2a170f]/20 transition hover:-translate-y-1 hover:bg-[#2a170f]">
                <WhatsAppIcon className="size-5" /> Submit Quote Request
              </button>
            </form>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
