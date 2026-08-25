import { CheckCircle2, ChevronDown, Clock, PackageCheck, Ruler, ShieldCheck, Truck } from 'lucide-react';
import { useState } from 'react';
import { CallIcon } from '../components/common/ContactIcons.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import ProductInquirySection from '../components/contact/ProductInquirySection.jsx';
import { createWhatsAppUrl, getImageUrl } from '../config/constants.js';

const introFeatures = ['NEW Only', 'Custom Sizes Available', 'ISPM-15 Treated', 'Export Quality'];

const crateSizes = [
  {
    id: 'crate-100x100',
    label: '100 × 100 cm',
    quoteLabel: '100x100',
    heading: '100 cm x 100 cm Wooden Crate',
    description: 'Compact square crate ideal for machinery parts, automotive components, electrical equipment, and medium-sized industrial goods. Sturdy construction with reinforced corners.',
    image: 'wooden boxes.jpeg',
    badge: 'NEW Only',
    specs: [
      ['Base Dimensions', '100 cm x 100 cm'],
      ['Height', 'Custom (typically 60-100 cm)'],
      ['Availability', 'New Only'],
      ['Construction', 'Plywood / Timber boards'],
      ['Treatment', 'ISPM-15 Heat Treatment available']
    ]
  },
  {
    id: 'crate-100x120',
    label: '100 × 120 cm',
    quoteLabel: '100x120',
    heading: '100 cm x 120 cm Wooden Crate',
    description: 'Standard pallet-compatible crate size. Fits perfectly on 100x120 pallets for seamless logistics. Ideal for export shipments and containerized cargo.',
    image: 'wooden boxes heavy duty.jpeg',
    badge: 'NEW Only',
    specs: [
      ['Base Dimensions', '100 cm x 120 cm'],
      ['Height', 'Custom (typically 60-120 cm)'],
      ['Availability', 'New Only'],
      ['Construction', 'Heavy-duty timber frame'],
      ['Treatment', 'ISPM-15 Heat Treatment available']
    ]
  },
  {
    id: 'crate-80x200',
    label: '80 × 200 cm',
    quoteLabel: '80x200',
    heading: '80 cm x 200 cm Wooden Crate',
    description: 'Long-form crate designed for pipes, structural steel, long machinery parts, and elongated industrial equipment. Reinforced bottom and sides for heavy loads.',
    image: '80 cm x 200 cm heavy duty.jpeg',
    badge: 'NEW Only',
    specs: [
      ['Base Dimensions', '80 cm x 200 cm'],
      ['Height', 'Custom'],
      ['Availability', 'New Only'],
      ['Construction', 'Reinforced timber with steel banding'],
      ['Treatment', 'ISPM-15 available']
    ]
  },
  {
    id: 'crate-200x400',
    label: '200 × 400 cm',
    quoteLabel: '200x400',
    heading: '200 cm x 400 cm Wooden Crate',
    description: 'Extra-large heavy-duty crate for heavy machinery, generators, transformers, construction equipment, and large industrial exports.',
    image: 'wooden boxes heavy duty.jpeg',
    badge: 'NEW Only - Heavy Duty',
    specs: [
      ['Base Dimensions', '200 cm x 400 cm'],
      ['Height', 'Custom up to 250 cm'],
      ['Availability', 'New Only'],
      ['Construction', 'Heavy-duty engineered timber + steel reinforcement'],
      ['Load Capacity', 'Up to 5000+ kg']
    ]
  },
  {
    id: 'crate-100x400',
    label: '100 × 400 cm',
    quoteLabel: '100x400',
    heading: '100 cm x 400 cm Wooden Crate',
    description: 'Extra-long narrow crate for elongated industrial cargo, steel beams, piping systems, scaffolding, turbine blades, and long machinery components.',
    image: '100cm x 200 cm normal.jpeg',
    badge: 'NEW Only - Heavy Duty',
    specs: [
      ['Base Dimensions', '100 cm x 400 cm'],
      ['Height', 'Custom'],
      ['Availability', 'New Only'],
      ['Construction', 'Reinforced timber frame with steel banding'],
      ['Load Capacity', 'Up to 4000+ kg']
    ]
  }
];

const customChecklist = [
  'Any width, length, and height',
  'Lid options: open-top, nailed, bolted, hinged',
  'Foam-lined and moisture barriers',
  'Stenciling, branding, and labeling',
  'ISPM-15 heat treated for export',
  'Fast turnaround 24 to 72 hours'
];

const benefits = [
  [Ruler, 'Made to Order'],
  [ShieldCheck, 'Maximum Protection'],
  [PackageCheck, 'Export Compliant'],
  [Clock, 'Quick Turnaround'],
  [Truck, 'Free Delivery'],
  [CheckCircle2, '15+ Years Experience']
];

const useCases = ['Export & Shipping', 'Machinery Protection', 'Warehouse Storage', 'Automotive Parts', 'Electronics', 'Construction Materials'];

const faqs = [
  ['Do you sell used wooden crates?', 'No, wooden crates are manufactured new only so the size, structure, and protection match the cargo requirement.'],
  ['Can I get a custom size crate?', 'Yes, custom wooden crates can be manufactured in any width, length, height, and lid style.'],
  ['Are your crates ISPM-15 compliant?', 'Yes, ISPM-15 heat treatment is available for export wooden crates.'],
  ['How fast can you deliver?', 'Standard and custom crate orders can usually be completed within 24 to 72 hours depending on size and quantity.'],
  ['Can crates be foam-lined for fragile items?', 'Yes, foam lining, moisture barriers, labeling, and extra protection can be added for fragile cargo.']
];

function imageUrl(file) {
  return getImageUrl(file);
}

function quoteUrl(size) {
  return createWhatsAppUrl(`Hello, I need a quote for ${size} wooden crate.`);
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">{eyebrow}</span>}
      <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-base leading-8 text-slate-600">{subtitle}</p>}
    </div>
  );
}

function CrateSizeSection({ item, index }) {
  const isAlt = index % 2 === 1;

  return (
    <section className={`${isAlt ? 'bg-[#f7efe2]' : 'bg-[#fff8ed]'} scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8`} id={item.id}>
      <div className={`mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center ${isAlt ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <img
          className="h-80 w-full object-cover sm:h-96 shadow-[0_18px_38px_rgba(63,36,23,0.08)]"
          src={imageUrl(item.image)}
          alt={item.heading}
          width="1000"
          height="680"
          loading="lazy"
          decoding="async"
        />
        <div>
          <span className="border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">
            {item.badge}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">{item.heading}</h2>
          <p className="mt-4 text-base leading-8 text-slate-600">{item.description}</p>
          <div className="mt-6 overflow-hidden border-t border-[#ead2b5]">
            {item.specs.map(([label, value]) => (
              <div className="grid grid-cols-[44%_1fr] border-b border-slate-100 last:border-b-0" key={label}>
                <strong className="bg-[#fff8ed] px-4 py-3 text-sm text-[#315b5d]">{label}</strong>
                <span className="px-4 py-3 text-sm font-medium text-slate-700">{value}</span>
              </div>
            ))}
          </div>
          <a
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#5b351f] px-9 py-4 text-base font-semibold text-white shadow-xl shadow-[#2a170f]/20 transition hover:-translate-y-1 hover:bg-[#2a170f]"
            href={quoteUrl(item.quoteLabel)}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon className="size-5" /> Get Quote {item.label}
          </a>
        </div>
      </div>
    </section>
  );
}

export default function WoodenCrates() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeSize, setActiveSize] = useState('');

  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-150px)] overflow-hidden bg-[#2a170f] text-white lg:h-[calc(100vh-128px)] lg:min-h-[540px]">
        <img className="absolute inset-0 -z-20 h-full w-full object-cover" src="https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp" alt="" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(42,23,15,0.92),rgba(91,53,31,0.72)_50%,rgba(42,23,15,0.62))]" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[calc(100svh-150px)] max-w-7xl flex-col justify-center px-4 py-7 sm:px-6 lg:h-full lg:min-h-0 lg:px-8 lg:py-6">
          <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#fff2dd]" aria-label="Breadcrumb">
            <a className="transition hover:text-white" href="/" data-spa-link="true">Home</a>
            <span>/</span>
            <a className="transition hover:text-white" href="/products" data-spa-link="true">Products</a>
            <span>/</span>
            <span className="text-white">Wooden Crates</span>
          </nav>
          <div className="flex flex-1 items-center pt-6 lg:pt-2">
            <div className="w-full max-w-xl">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f3c16a] sm:text-xs">Wooden Crates</span>
              <h1 className="brand-arabic-style mt-3 max-w-xl text-4xl leading-[0.98] sm:text-5xl lg:text-6xl">Heavy-Duty Wooden Crates</h1>
              <h2 className="mt-3 text-lg font-semibold text-[#fff2dd] sm:text-xl lg:text-2xl">For Safe Shipping & Storage</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                We manufacture brand new wooden crates for industrial packaging, export shipping, machinery protection, warehouse storage, fragile cargo, and heavy equipment transport across UAE.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {introFeatures.map((feature) => (
                  <li className="flex items-start gap-2 text-sm font-bold text-slate-100" key={feature}>
                    <CheckCircle2 className="mt-0.5 shrink-0 text-[#f3c16a]" size={18} /> {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-6 py-3 text-sm font-bold text-[#5b351f] shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:bg-[#fff2dd] sm:min-h-0" href={quoteUrl('wooden crates')} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="size-5" /> Get Quote
                </a>
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/45 bg-black/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/10 sm:min-h-0" href="tel:+971588441600">
                  <CallIcon className="size-5" /> Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <img
            className="h-[360px] w-full object-cover shadow-[0_18px_38px_rgba(63,36,23,0.08)] sm:h-[460px]"
            src={imageUrl('wooden boxes heavy duty.jpeg')}
            alt="Heavy-duty wooden crates"
            width="1200"
            height="800"
            decoding="async"
          />
          <div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-indigo-700">Wooden Crates</span>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">Heavy-Duty Wooden Crates for Safe Shipping & Storage</h2>
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              We manufacture brand new wooden crates for industrial packaging, export shipping, machinery protection, warehouse storage, fragile cargo, and heavy equipment transport across UAE.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {introFeatures.map((feature) => (
                <li className="flex items-start gap-2 text-sm font-bold text-slate-700" key={feature}>
                  <CheckCircle2 className="mt-0.5 shrink-0 text-indigo-600" size={18} /> {feature}
                </li>
              ))}
            </ul>
            <a
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#5b351f] px-9 py-4 text-base font-semibold text-white shadow-xl shadow-[#2a170f]/20 transition hover:-translate-y-1 hover:bg-[#2a170f]"
              href={quoteUrl('wooden crates')}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="size-5" /> Get Best Price
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f7efe2] px-4 py-14 sm:px-6 lg:px-8" id="crate-sizes">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Standard Crate Sizes" />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {crateSizes.map((item) => (
              <a
                className={`inline-flex items-center gap-2 rounded-[50px] border-2 px-[34px] py-3 text-base font-semibold transition-all duration-300 ${
                  activeSize === item.id 
                    ? 'border-sky-500 bg-sky-500 text-white shadow-lg' 
                    : 'border-gray-200 bg-white text-[#02024f] hover:border-sky-400 hover:bg-sky-50 hover:text-sky-600'
                }`}
                href={`#${item.id}`}
                onClick={() => setActiveSize(item.id)}
                key={item.id}
              >
                {item.label}
              </a>
            ))}
            <a
              className={`inline-flex items-center gap-2 rounded-[50px] border-2 px-[34px] py-3 text-base font-semibold transition-all duration-300 ${
                activeSize === 'custom-crate' 
                  ? 'border-sky-500 bg-sky-500 text-white shadow-lg' 
                  : 'border-sky-500 bg-sky-500 text-white shadow-lg hover:border-sky-600 hover:bg-sky-600'
              }`}
              href="#custom-crate"
              onClick={() => setActiveSize('custom-crate')}
            >
              Custom Size
            </a>
          </div>
        </div>
      </section>

      {crateSizes.map((item, index) => <CrateSizeSection item={item} index={index} key={item.id} />)}

      <section className="bg-[#f7efe2] px-4 py-16 sm:px-6 lg:px-8" id="custom-crate">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div className="grid min-h-80 place-items-center rounded-none bg-white p-10 text-center shadow-2xl shadow-indigo-950/10 ring-1 ring-indigo-100">
            <div>
              <Ruler className="mx-auto text-indigo-600" size={76} />
              <h3 className="mt-5 text-3xl font-black text-[#02024f]">Any Size. Any Shape.</h3>
              <p className="mx-auto mt-3 max-w-md text-slate-600">We build custom crates to your exact specifications.</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-black text-[#02024f] sm:text-4xl">Custom Wooden Crates</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">Need a non-standard size? We manufacture custom wooden crates in any dimension for any purpose.</p>
            <ul className="mt-6 grid gap-3">
              {customChecklist.map((item) => (
                <li className="flex items-start gap-2 text-sm font-semibold text-slate-700" key={item}>
                  <CheckCircle2 className="mt-0.5 shrink-0 text-indigo-600" size={18} /> {item}
                </li>
              ))}
            </ul>
            <a className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1" href={quoteUrl('custom size')} target="_blank" rel="noreferrer">
              <WhatsAppIcon className="size-5" /> Discuss Custom Crate
            </a>
          </div>
        </div>
      </section>

<section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-7xl">
    <SectionHeading eyebrow="Benefits" title="Why Our Wooden Crates?" />
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {benefits.map(([Icon, title]) => (
        <article className="border border-[#ead2b5] bg-white p-6 text-center shadow-[0_18px_38px_rgba(63,36,23,0.08)]" key={title}>
          <Icon className="mx-auto text-[#8b4f24]" size={32} />
          <h3 className="mt-4 font-black text-[#2a170f]">{title}</h3>
        </article>
      ))}
    </div>
  </div>
</section>

<section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-7xl">
    <SectionHeading eyebrow="Applications" title="What Are Wooden Crates Used For?" />
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {useCases.map((item) => (
        <article className="flex items-center justify-center gap-3 border border-[#ead2b5] bg-white p-5 shadow-[0_12px_28px_rgba(63,36,23,0.06)]" key={item}>
          <PackageCheck className="shrink-0 text-[#8b4f24]" size={22} />
          <span className="font-black text-[#2a170f]">{item}</span>
        </article>
      ))}
    </div>
  </div>
</section>

<section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-4xl">
    <SectionHeading eyebrow="FAQs" title="Frequently Asked Questions" />
    <div className="mt-10 grid gap-4">
      {faqs.map(([question, answer], index) => {
        const isOpen = openFaq === index;
        return (
          <article className="overflow-hidden rounded-none border border-[#ead2b5] bg-white shadow-[0_12px_28px_rgba(63,36,23,0.06)]" key={question}>
            <button className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left" type="button" onClick={() => setOpenFaq(isOpen ? -1 : index)}>
              <span className="font-black text-[#2a170f]">{question}</span>
              <ChevronDown className={`shrink-0 text-[#8b4f24] transition ${isOpen ? 'rotate-180' : ''}`} size={20} />
            </button>
            <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <p className="border-t border-[#ead2b5] px-6 pb-6 pt-4 text-sm leading-7 text-slate-600">{answer}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </div>
</section>

<ProductInquirySection productType="Wooden Crates" />

<section className="bg-[#2a170f] px-4 py-14 text-center text-white sm:px-6 lg:px-8">
  <h2 className="font-serif text-4xl font-normal">Need Wooden Crates in UAE?</h2>
  <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#fff2dd]">Send your crate size, cargo details, and delivery location to get the best price.</p>
  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
    <a className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-7 py-4 text-sm font-extrabold text-[#5b351f] transition hover:-translate-y-1 hover:bg-[#fff2dd]" href={quoteUrl('wooden crates')} target="_blank" rel="noreferrer">
      <WhatsAppIcon className="size-5" /> Request Quote
    </a>
    <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/15" href="tel:+971588441600">
      <CallIcon className="size-5" /> Call Now
    </a>
  </div>
</section>
    </>
  );
}
