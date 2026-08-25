import { CheckCircle2, ChevronDown, Droplets, Feather, HeartPulse, PackageCheck, Recycle, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { CallIcon } from '../components/common/ContactIcons.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import ProductInquirySection from '../components/contact/ProductInquirySection.jsx';
import { createWhatsAppUrl, getImageUrl } from '../config/constants.js';

const introFeatures = ['New Pallets', 'Used Pallets', 'Heavy Duty', 'Normal Duty', 'Hygienic & Washable', 'Weather Resistant'];

const plasticSizes = [
  {
    id: 'plastic-80x120',
    label: '80120',
    quoteLabel: '80x120',
    size: '80 cm x 120 cm',
    title: '80 cm x 120 cm Plastic Pallet',
    note: 'Euro Size',
    description: 'European standard size. Ideal for food and beverage logistics, pharmaceutical warehousing, and international shipping. Stackable and nestable designs available.',
    image: 'plastic pallets.jpeg',
    load: 'Up to 1500 kg HD static',
    material: 'HDPE / PP Recycled Plastic'
  },
  {
    id: 'plastic-100x100',
    label: '100100',
    quoteLabel: '100x100',
    size: '100 cm x 100 cm',
    title: '100 cm x 100 cm Plastic Pallet',
    description: 'Square plastic pallet perfect for drum storage, chemical containers, and IBC tank bases. Excellent chemical resistance and easy to clean.',
    image: 'new plastic pallet normal duty.jpeg',
    load: 'Up to 1500 kg HD static',
    material: 'HDPE / PP Recycled Plastic'
  },
  {
    id: 'plastic-100x120',
    label: '100120',
    quoteLabel: '100x120',
    size: '100 cm x 120 cm',
    title: '100 cm x 120 cm Plastic Pallet',
    note: 'Most Popular',
    description: 'Most popular industrial size. High demand across supermarkets, FMCG distribution centers, and warehousing operations. Strong racking capability.',
    image: '100 cm x 120 cm heavy duty new plastic pallet.jpeg',
    load: 'Up to 2000 kg HD static',
    material: 'HDPE / PP Recycled Plastic'
  },
  {
    id: 'plastic-114x114',
    label: '114114',
    quoteLabel: '114x114',
    size: '114 cm x 114 cm',
    title: '114 cm x 114 cm Plastic Pallet',
    description: 'North American GMA standard, approximately 48 inch x 45 inch. Suitable for export to US and Canada. Compatible with standard racking systems.',
    image: 'plastic 100 cm x120 cm used heavu duty.jpeg',
    load: 'Up to 1800 kg HD static',
    material: 'HDPE / PP Recycled Plastic'
  },
  {
    id: 'plastic-110x130',
    label: '110130',
    quoteLabel: '110x130',
    size: '110 cm x 130 cm',
    title: '110 cm x 130 cm Plastic Pallet',
    description: 'Large industrial plastic pallet for heavy machinery, bulky storage, and construction material logistics. Ideal for outdoor use in UAE weather.',
    image: 'new plastic pallet normal duty.jpeg',
    load: 'Up to 2000 kg HD static',
    material: 'HDPE / PP Virgin/Recycled Plastic'
  }
];

const advantages = [
  [Feather, 'Lightweight', 'Easier handling and lower transport weight compared with many wood pallets.'],
  [Droplets, 'Moisture Proof', 'Resistant to water, humidity, mold, rotting, and warping.'],
  [HeartPulse, 'Hygienic', 'Easy to wash and sanitize for food and pharmaceutical storage.'],
  [ShieldCheck, 'Safe Handling', 'No nails, splinters, or sharp broken timber edges.'],
  [Recycle, '100% Recyclable', 'Reusable plastic material that can be recycled at end of life.'],
  [CheckCircle2, 'Longer Lifespan', 'Designed for repeated industrial use and strong long-term value.']
];

const industries = [
  ['Food & Beverage', 'Washable pallets for food-grade storage and logistics.'],
  ['Pharmaceutical', 'Clean handling for sensitive and regulated stock.'],
  ['Chemical Industry', 'Chemical-resistant pallets for drums and containers.'],
  ['Logistics & Shipping', 'Lightweight pallets for local and export movement.'],
  ['Warehousing', 'Durable pallets for repeated storage and handling.'],
  ['Supermarkets / FMCG', 'Popular sizes for retail distribution and FMCG supply chains.']
];

const faqs = [
  ['Do you sell new plastic pallets or only used?', 'We sell both new and used plastic pallets, depending on stock, size, and customer requirement.'],
  ['What is the difference between Normal and Heavy Duty?', 'Normal duty pallets are for standard warehouse loads. Heavy-duty pallets are stronger and built for heavier industrial handling.'],
  ['Are plastic pallets suitable for food storage?', 'Yes, plastic pallets are hygienic, washable, and commonly used in food and beverage supply chains.'],
  ['Do plastic pallets need ISPM-15 treatment?', 'No. Plastic pallets do not require ISPM-15 heat treatment for export.'],
  ['What is bulk order minimum?', 'There is no strict minimum. Bulk discounts are available for larger orders.']
];

function imageUrl(file) {
  return getImageUrl(file);
}

function quoteUrl(size) {
  return createWhatsAppUrl(`Hello, I need a quote for ${size} plastic pallet.`);
}

function displaySizeLabel(item) {
  return item.quoteLabel.includes('x') ? item.quoteLabel.toUpperCase().replace('X', ' X ') : item.label;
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

function PlasticSizeSection({ item, index }) {
  const isAlt = index % 2 === 1;

  return (
    <section className={`${isAlt ? 'bg-[#f7efe2]' : 'bg-[#fff8ed]'} scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8`} id={item.id}>
      <div className={`mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center ${isAlt ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <img
          className="h-80 w-full object-cover sm:h-96 shadow-[0_18px_38px_rgba(63,36,23,0.08)]"
          src={imageUrl(item.image)}
          alt={item.title}
          width="1000"
          height="680"
          loading="lazy"
          decoding="async"
        />
        <div>
          <span className="border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">
            Normal & Heavy Duty - New & Used
          </span>
          <h2 className="mt-4 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">
            {item.title} {item.note && <small className="text-base font-black text-[#8b4f24]">({item.note})</small>}
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-600">{item.description}</p>
          <div className="mt-6 overflow-hidden border-t border-[#ead2b5]">
            {[
              ['Dimensions', item.size],
              ['Availability', 'New & Used'],
              ['Type', 'Normal & Heavy Duty'],
              ['Load Capacity', item.load],
              ['Material', item.material]
            ].map(([label, value]) => (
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

export default function PlasticPallets() {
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
            <span className="text-white">Plastic Pallets</span>
          </nav>
          <div className="flex flex-1 items-center pt-6 lg:pt-2">
            <div className="w-full max-w-xl">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f3c16a] sm:text-xs">Plastic Pallets</span>
              <h1 className="brand-arabic-style mt-3 max-w-xl text-4xl leading-[0.98] sm:text-5xl lg:text-6xl">Durable & Hygienic Plastic Pallets</h1>
              <h2 className="mt-3 text-lg font-semibold text-[#fff2dd] sm:text-xl lg:text-2xl">For Modern Logistics Across UAE</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                Plastic pallets are lightweight, weather-resistant, hygienic, and suitable for industrial use across warehouses, food storage, pharmaceuticals, chemicals, logistics, and export handling.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {introFeatures.map((feature) => (
                  <li className="flex items-start gap-2 text-sm font-bold text-slate-100" key={feature}>
                    <CheckCircle2 className="mt-0.5 shrink-0 text-[#f3c16a]" size={18} /> {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-6 py-3 text-sm font-bold text-[#5b351f] shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:bg-[#fff2dd] sm:min-h-0" href={quoteUrl('plastic pallets')} target="_blank" rel="noreferrer">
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
            src={imageUrl('plastic pallets.jpeg')}
            alt="Plastic pallets stack"
            width="1200"
            height="800"
            decoding="async"
          />
          <div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-indigo-700">Plastic Pallets</span>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">Durable & Hygienic Plastic Pallets for Modern Logistics</h2>
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              Plastic pallets are lightweight, weather-resistant, hygienic, and suitable for industrial use across warehouses, food storage, pharmaceuticals, chemicals, logistics, and export handling.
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
              href={quoteUrl('plastic pallets')}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="size-5" /> Get Best Price
            </a>
          </div>
        </div>
      </section>

<section className="bg-[#f7efe2] px-4 py-14 sm:px-6 lg:px-8" id="plastic-sizes">
  <div className="mx-auto max-w-7xl">
    <SectionHeading eyebrow="Select Size" title="Available Sizes" />
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      {plasticSizes.map((item, index) => (
        <a
          className={`inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 text-base font-semibold transition-all duration-300 ${
            activeSize === item.id 
              ? 'border-[#5b351f] bg-[#5b351f] text-white shadow-lg' 
              : 'border-[#ead2b5] bg-white text-[#02024f] hover:border-[#8b4f24] hover:bg-[#fff8ed] hover:text-[#8b4f24]'
          }`}
          href={`#${item.id}`}
          onClick={() => setActiveSize(item.id)}
          key={item.id}
        >
          {displaySizeLabel(item)}
        </a>
      ))}
    </div>
  </div>
</section>

      {plasticSizes.map((item, index) => <PlasticSizeSection item={item} index={index} key={item.id} />)}

      <section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Quick Reference" title="All Plastic Pallet Sizes at a Glance" />
          <div className="mt-10 overflow-x-auto border border-[#ead2b5] bg-white shadow-[0_18px_38px_rgba(63,36,23,0.08)]">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[#2a170f] text-white">
                <tr>
                  {['Size', 'New', 'Used', 'Normal', 'Heavy Duty', 'Load Capacity'].map((head) => <th className="px-4 py-3 font-black" key={head}>{head}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {plasticSizes.map((item) => (
                  <tr className={item.note ? 'bg-[#fff8ed]/60' : ''} key={item.id}>
                    <td className="px-4 py-3 font-black text-[#2a170f]">{item.label}</td>
                    <td className="px-4 py-3 text-emerald-600">Yes</td>
                    <td className="px-4 py-3 text-emerald-600">Yes</td>
                    <td className="px-4 py-3 text-emerald-600">Yes</td>
                    <td className="px-4 py-3 text-emerald-600">Yes</td>
                    <td className="px-4 py-3">{item.load.replace(' HD static', '')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

<section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-7xl">
    <SectionHeading eyebrow="Why Plastic" title="Why Choose Plastic Pallets?" />
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {advantages.map(([Icon, title, text]) => (
        <article className="border border-[#ead2b5] bg-white p-6 text-center shadow-[0_18px_38px_rgba(63,36,23,0.08)]" key={title}>
          <Icon className="mx-auto text-[#8b4f24]" size={32} />
          <h3 className="mt-4 font-serif text-2xl font-normal text-[#2a170f]">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
        </article>
      ))}
    </div>
  </div>
</section>

<section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-7xl">
    <SectionHeading eyebrow="Comparison" title="Plastic Pallets vs Wooden Pallets" />
    <div className="mt-10 overflow-x-auto border border-[#ead2b5] bg-white shadow-[0_18px_38px_rgba(63,36,23,0.08)]">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-[#5b351f] text-white">
          <tr>
            {['Feature', 'Plastic Pallets', 'Wooden Pallets'].map((head) => <th className="px-4 py-3 font-black" key={head}>{head}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {[
            ['Weight', 'Lighter and easier to handle', 'Heavier in most industrial uses'],
            ['Lifespan', 'Longer repeated service life', 'Shorter repeated service life'],
            ['Moisture Resistance', 'Moisture proof', 'Can absorb moisture or warp'],
            ['Hygiene', 'Easy to wash and sanitize', 'Porous material'],
            ['Splinters', 'No splinters', 'Splinters possible'],
            ['Insects', 'No insect treatment needed', 'May require treatment'],
            ['Cost', 'Higher upfront, lower long-term', 'Lower upfront cost'],
            ['Recyclable', '100% recyclable', 'Limited reuse/recycling']
          ].map(([feature, plastic, wood]) => (
            <tr key={feature}>
              <td className="px-4 py-3 font-black text-[#2a170f]">{feature}</td>
              <td className="px-4 py-3">{plastic}</td>
              <td className="px-4 py-3">{wood}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-7xl">
    <SectionHeading eyebrow="Industries" title="Industries Using Plastic Pallets" />
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {industries.map(([title, text]) => (
        <article className="border border-[#ead2b5] bg-white p-6 text-center shadow-[0_18px_38px_rgba(63,36,23,0.08)]" key={title}>
          <PackageCheck className="mx-auto text-[#8b4f24]" size={32} />
          <h3 className="mt-4 font-serif text-2xl font-normal text-[#2a170f]">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
        </article>
      ))}
    </div>
  </div>
</section>

<section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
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

<ProductInquirySection productType="Plastic Pallets" />

      <section className="bg-[#2a170f] px-4 py-14 text-center text-white sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl font-normal">Order Plastic Pallets Today</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#fff2dd]">5 sizes. New & Used. Normal & Heavy Duty. Free delivery across UAE.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-7 py-4 text-sm font-extrabold text-[#5b351f] transition hover:-translate-y-1 hover:bg-[#fff2dd]" href={quoteUrl('plastic pallets')} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="size-5" /> WhatsApp Us
          </a>
          <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/15" href="tel:+971588441600">
            <CallIcon className="size-5" /> Call Now
          </a>
          <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/15" href="/contact" data-spa-link="true">
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}
