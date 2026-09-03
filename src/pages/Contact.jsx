import { ArrowRight, Boxes, Building2, CheckCircle2, ChevronDown, Clock, Factory, Mail, MapPin, MessageCircle, PackageCheck, Phone, Send, Truck, Users } from 'lucide-react';
import { useState } from 'react';
import { CallIcon } from '../components/common/ContactIcons.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import contactInfo from '../data/contactInfo.js';
import { submitInquiry } from '../utils/inquiries.js';
import { createMailUrl, createTelUrl, createWhatsAppUrl } from '../utils/whatsapp.js';

const productOptions = [
  ['Wooden Pallets', 'Wooden Pallets'],
  ['Plastic Pallets', 'Plastic Pallets'],
  ['Wooden Crates', 'Wooden Crates'],
  ['Plastic Jumbo Bags', 'Plastic Jumbo Bags'],
  ['Custom Orders', 'Custom Requirement']
];

const contactCards = [
  [Phone, 'Call Us', contactInfo.phone, createTelUrl(contactInfo.phone), 'Speak directly with our sales team'],
  [Mail, 'Email Us', contactInfo.email, createMailUrl(contactInfo.email), 'Send drawings, sizes, or bulk requirements'],
  [MessageCircle, 'WhatsApp', 'Direct WhatsApp Contact', createWhatsAppUrl('Hello, I need pricing for pallets, crates, plastic pallets, or jumbo bags.'), 'Quick quotations and order support'],
  [MapPin, 'Location', contactInfo.address, contactInfo.mapsUrl, 'Factory / Warehouse Address']
];

const whyContact = [
  [Send, 'Fast Response', 'Quick replies for pricing, sizes, and delivery questions.'],
  [Factory, 'Custom Manufacturing', 'Custom pallets, crates, and packaging built to requirements.'],
  [Boxes, 'Bulk Orders', 'Support for recurring and high-volume industrial supply.'],
  [Truck, 'Nationwide Delivery', 'Delivery coordination for major industrial locations.'],
  [PackageCheck, 'Competitive Pricing', 'Practical pricing for wholesale and business buyers.'],
  [Users, 'Experienced Team', 'Guidance from a team familiar with industrial packaging.']
];

const serviceAreas = [
  'Dubai', 
  'Sharjah', 
  'Abu Dhabi', 
  'Ajman', 
  'Ras Al Khaimah', 
  'Fujairah', 
  'Umm Al Quwain'
];

const faqs = [
  ['How quickly do you respond?', 'We usually respond quickly during business hours. For urgent quotes, WhatsApp or call is the fastest option.'],
  ['Can I request custom pallet sizes?', 'Yes, custom wooden pallets, crates, and packaging solutions can be made according to your dimensions and load requirements.'],
  ['Do you handle bulk orders?', 'Yes, bulk orders are supported for warehouses, factories, exporters, logistics companies, and construction suppliers.'],
  ['Do you deliver nationwide?', 'Delivery can be arranged for major service areas depending on product type, quantity, and order schedule.'],
  ['Can I contact through WhatsApp?', 'Yes, WhatsApp is available for quick quotations, order details, product photos, and follow-up support.']
];

const fieldClass = 'mt-2 w-full rounded-none border border-[#ead2b5] bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8b4f24]';
const labelClass = 'text-sm font-bold text-slate-700';

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">{eyebrow}</span>}
      <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-base leading-8 text-slate-600">{subtitle}</p>}
    </div>
  );
}

function ContactCard({ icon: Icon, title, value, href, caption }) {
  const isExternal = href.startsWith('http');
  return (
    <a
      className="group border border-[#ead2b5] bg-white p-6 shadow-[0_18px_38px_rgba(63,36,23,0.08)] transition duration-300 hover:border-[#d18a2f] hover:shadow-[0_22px_44px_rgba(63,36,23,0.14)]"
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
    >
      <div className="grid size-14 place-items-center rounded-full bg-[#fff8ed] text-[#8b4f24] transition group-hover:bg-[#f3c16a]/30">
        <Icon size={27} />
      </div>
      <h3 className="mt-5 font-serif text-2xl font-normal text-[#2a170f]">{title}</h3>
      <p className="mt-2 break-words text-sm font-bold leading-6 text-slate-700">{value}</p>
      <p className="mt-2 text-xs font-black uppercase tracking-wide text-[#8b4f24]">{caption}</p>
    </a>
  );
}

function buildContactInquiry(form) {
  const formData = new FormData(form);
  const company = String(formData.get('companyName') || '').trim();
  const message = String(formData.get('message') || '').trim();

  return {
    name: formData.get('name') || '',
    phone: formData.get('phone') || '',
    email: formData.get('email') || '',
    productType: formData.get('productType') || 'Custom Orders',
    quantity: formData.get('quantity') || '',
    city: formData.get('city') || '',
    message: [company ? `Company: ${company}` : '', message].filter(Boolean).join('\n\n'),
    website: formData.get('website') || '',
    source: 'contact-page'
  };
}

export default function Contact() {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [quoteForm, setQuoteForm] = useState({ productType: 'Wooden Pallets', size: '', quantity: '', location: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus({ type: 'error', message: 'Please complete all required fields before submitting.' });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const result = await submitInquiry(buildContactInquiry(form));
      setStatus({ type: 'success', message: result.message || 'Inquiry submitted successfully. Our team will contact you shortly.' });
      form.reset();
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  function handleQuickQuote(event) {
    event.preventDefault();
    const message = [
      'Hello, I need a fast quote.',
      `Product Type: ${quoteForm.productType}`,
      `Size: ${quoteForm.size || 'Not specified'}`,
      `Quantity: ${quoteForm.quantity || 'Not specified'}`,
      `Location: ${quoteForm.location || 'Not specified'}`
    ].join('\n');
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-150px)] overflow-hidden bg-[#2a170f] text-white lg:h-[calc(100vh-128px)] lg:min-h-[540px]">
        <img className="absolute inset-0 -z-20 h-full w-full object-cover" src="https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp" alt="" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(42,23,15,0.92),rgba(91,53,31,0.72)_50%,rgba(42,23,15,0.62))]" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[calc(100svh-150px)] max-w-7xl flex-col justify-center px-4 py-7 sm:px-6 lg:h-full lg:min-h-0 lg:px-8 lg:py-6">
          <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#fff2dd]" aria-label="Breadcrumb">
            <a className="transition hover:text-white" href="/" data-spa-link="true">Home</a>
            <span>/</span>
            <span className="text-white">Contact Us</span>
          </nav>
          <div className="flex flex-1 items-center pt-6 lg:pt-2">
            <div className="w-full max-w-xl">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f3c16a] sm:text-xs">Contact Us — Get in Touch</span>
              <h1 className="brand-arabic-style mt-3 max-w-xl text-4xl leading-[0.98] sm:text-5xl lg:text-6xl">Faisal Fareed Woods TR L.L.C</h1>
              <h2 className="mt-3 text-lg font-semibold text-[#fff2dd] sm:text-xl lg:text-2xl">Industrial Packaging Supplier in Sharjah UAE</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                Need pallets, crates, plastic pallets, or jumbo bags? Contact our team for pricing, bulk orders, and custom manufacturing solutions.
              </p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-6 py-3 text-sm font-bold text-[#5b351f] shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:bg-[#fff2dd] sm:min-h-0" href="#contact-form">
                  Get Quote <ArrowRight size={18} />
                </a>
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/45 bg-black/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/10 sm:min-h-0" href={createWhatsAppUrl('Hello, I need pricing for pallets, crates, plastic pallets, or jumbo bags.')} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="size-5" /> WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Contact Information" title="Talk to Our Industrial Packaging Team" subtitle="Choose the fastest contact method for pricing, technical requirements, bulk supply, or delivery support." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {contactCards.map(([Icon, title, value, href, caption]) => <ContactCard icon={Icon} title={title} value={value} href={href} caption={caption} key={title} />)}
          </div>
        </div>
      </section>

      <section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8" id="contact-form">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <form className="border border-[#ead2b5] bg-white p-6 shadow-[0_18px_38px_rgba(63,36,23,0.08)] lg:p-8" onSubmit={handleSubmit}>
            <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#8b4f24]">Contact Form</span>
            <h2 className="mt-5 font-serif text-4xl font-normal text-[#2a170f]">Submit Your Inquiry</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">Share your order details and our team will follow up with pricing, availability, and delivery options.</p>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <label className={labelClass}>Full Name<input className={fieldClass} name="name" type="text" required minLength="2" placeholder="Your full name" autoComplete="name" /></label>
              <label className={labelClass}>Company Name<input className={fieldClass} name="companyName" type="text" placeholder="Company / warehouse name" autoComplete="organization" /></label>
              <label className={labelClass}>Phone Number<input className={fieldClass} name="phone" type="tel" inputMode="tel" required pattern="^[+0-9\\s-]{7,}$" placeholder="+971 ..." autoComplete="tel" /></label>
              <label className={labelClass}>Email Address<input className={fieldClass} name="email" type="email" required placeholder="you@example.com" autoComplete="email" /></label>
              <label className={labelClass}>Product Required
                <select className={fieldClass} name="productType" defaultValue="" required>
                  <option value="" disabled>Select product</option>
                  {productOptions.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
                </select>
              </label>
              <label className={labelClass}>Quantity<input className={fieldClass} name="quantity" type="number" inputMode="numeric" min="1" required placeholder="100" /></label>
              <label className={`${labelClass} md:col-span-2`}>Message<textarea className={`${fieldClass} min-h-36 resize-y`} name="message" required minLength="10" placeholder="Tell us size, delivery location, load weight, product condition, or custom manufacturing requirements..." /></label>
              <input className="hidden" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5b351f] px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-[#2a170f]/20 transition hover:-translate-y-1 hover:bg-[#2a170f] disabled:cursor-not-allowed disabled:opacity-70" type="submit" disabled={submitting}>
                <Send size={18} /> {submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
              </button>
              <a className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ead2b5] bg-white px-7 py-4 text-sm font-extrabold text-[#2a170f] shadow-sm transition hover:-translate-y-1 hover:bg-[#fff8ed]" href={createWhatsAppUrl('Hello, I want to send an inquiry for pallets, crates, plastic pallets, or jumbo bags.')} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-5" /> WhatsApp Inquiry
              </a>
            </div>
            {status && (
              <p className={`mt-4 px-4 py-3 text-sm font-semibold ${status.type === 'success' ? 'border border-[#ead2b5] bg-[#fff8ed] text-[#5b351f]' : 'border border-red-200 bg-red-50 text-red-700'}`} role={status.type === 'success' ? 'status' : 'alert'} aria-live="polite">
                {status.message}
              </p>
            )}
          </form>

          <div className="grid gap-6">
            <form className="border border-[#ead2b5] bg-[#f7efe2] p-6 shadow-[0_18px_38px_rgba(63,36,23,0.08)]" onSubmit={handleQuickQuote}>
              <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">Quick Quote</span>
              <h2 className="mt-5 font-serif text-3xl font-normal text-[#2a170f]">Request a Fast Quote</h2>
              <div className="mt-6 grid gap-4">
                <label className={labelClass}>Product Type
                  <select className={fieldClass} value={quoteForm.productType} onChange={(event) => setQuoteForm((form) => ({ ...form, productType: event.target.value }))} required>
                    {productOptions.map(([, label]) => <option key={label}>{label}</option>)}
                  </select>
                </label>
                <label className={labelClass}>Size<input className={fieldClass} value={quoteForm.size} onChange={(event) => setQuoteForm((form) => ({ ...form, size: event.target.value }))} placeholder="Example: 100 x 120 cm" /></label>
                <label className={labelClass}>Quantity<input className={fieldClass} value={quoteForm.quantity} onChange={(event) => setQuoteForm((form) => ({ ...form, quantity: event.target.value }))} type="number" min="1" placeholder="100" /></label>
                <label className={labelClass}>Location<input className={fieldClass} value={quoteForm.location} onChange={(event) => setQuoteForm((form) => ({ ...form, location: event.target.value }))} placeholder="City / delivery area" /></label>
              </div>
              <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5b351f] px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-[#2a170f]/20 transition hover:-translate-y-1 hover:bg-[#2a170f]" type="submit">
                <WhatsAppIcon className="size-5" /> Get Instant Quote
              </button>
            </form>

            <div className="bg-[#2a170f] p-8 text-white shadow-[0_18px_38px_rgba(63,36,23,0.2)]">
              <h2 className="font-serif text-3xl font-normal">Need Immediate Assistance?</h2>
              <p className="mt-3 text-sm leading-7 text-[#fff2dd]">Chat with our team directly on WhatsApp for quick quotations and support.</p>
              <a className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-7 py-4 text-sm font-extrabold text-[#5b351f] transition hover:-translate-y-1 hover:bg-[#fff2dd]" href={createWhatsAppUrl('Hello, I need immediate assistance for industrial packaging.')} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Our Facility" title="Visit Our Facility" subtitle="Use the map for directions or contact us before visiting for stock availability and order planning." />
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
            <div className="grid gap-4">
              {[
                [MapPin, 'Address', contactInfo.address],
                [Clock, 'Business Hours', contactInfo.hours],
                [Truck, 'Directions', 'Open Google Maps for route planning and delivery coordination.']
              ].map(([Icon, title, text]) => (
                <article className="border border-[#ead2b5] bg-white p-6 shadow-[0_12px_28px_rgba(63,36,23,0.06)]" key={title}>
                  <Icon className="text-[#8b4f24]" size={28} />
                  <h3 className="mt-4 font-serif text-2xl font-normal text-[#2a170f]">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
            <iframe className="h-[450px] w-full border border-[#ead2b5] shadow-[0_18px_38px_rgba(63,36,23,0.12)]" title={`${contactInfo.address} map`} src={contactInfo.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Working Hours" title="Business Hours" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="border border-[#ead2b5] bg-white p-8 shadow-[0_12px_28px_rgba(63,36,23,0.06)]">
              <Clock className="text-[#8b4f24]" size={34} />
              <h3 className="mt-5 font-serif text-3xl font-normal text-[#2a170f]">Monday - Saturday</h3>
              <p className="mt-2 text-lg font-bold text-slate-700">8:00 AM - 7:00 PM</p>
            </article>
            <article className="border border-[#ead2b5] bg-white p-8 shadow-[0_12px_28px_rgba(63,36,23,0.06)]">
              <Clock className="text-slate-400" size={34} />
              <h3 className="mt-5 font-serif text-3xl font-normal text-[#2a170f]">Sunday</h3>
              <p className="mt-2 text-lg font-bold text-slate-700">Closed</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Why Contact Us?" title="A Practical Industrial Supplier" subtitle="Fast pricing, custom orders, and bulk supply support for businesses across the UAE." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyContact.map(([Icon, title, text]) => (
              <article className="border border-[#ead2b5] bg-white p-7 shadow-[0_18px_38px_rgba(63,36,23,0.08)] transition hover:border-[#d18a2f]" key={title}>
                <div className="grid size-14 place-items-center rounded-full bg-[#fff8ed] text-[#8b4f24]">
                  <Icon size={27} />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal text-[#2a170f]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Coverage" title="Areas We Serve" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceAreas.map((area) => (
              <article className="flex items-center gap-3 border border-[#ead2b5] bg-white p-5 shadow-[0_12px_28px_rgba(63,36,23,0.06)]" key={area}>
                <Building2 className="shrink-0 text-[#8b4f24]" size={24} />
                <span className="font-black text-[#2a170f]">{area}</span>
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

      <section className="bg-[#2a170f] px-4 py-14 text-center text-white sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl font-normal">Ready to Get a Quote?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#fff2dd]">Contact us today and get the best pricing for pallets, crates, jumbo bags, and industrial packaging solutions.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/15" href={createTelUrl(contactInfo.phone)}>
            <CallIcon className="size-5" /> Call Now
          </a>
          <a className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-7 py-4 text-sm font-extrabold text-[#5b351f] transition hover:-translate-y-1 hover:bg-[#fff2dd]" href={createWhatsAppUrl('Hello, I am ready to get a quote for industrial packaging solutions.')} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="size-5" /> WhatsApp
          </a>
          <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/15" href="#contact-form">
            <CheckCircle2 size={19} /> Get Quote
          </a>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-[70] grid grid-cols-3 gap-2 border-t border-white/10 bg-[#2a170f]/95 p-2 text-white shadow-2xl backdrop-blur sm:hidden">
        <a className="inline-flex min-h-12 items-center justify-center gap-1 rounded-full bg-white/10 text-xs font-black" href={createTelUrl(contactInfo.phone)}>
          <Phone size={15} /> Call
        </a>
        <a className="inline-flex min-h-12 items-center justify-center gap-1 rounded-full bg-[#25D366] text-xs font-black text-white" href={createWhatsAppUrl('Hello, I need a quote.')} target="_blank" rel="noreferrer">
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
        <a className="inline-flex min-h-12 items-center justify-center gap-1 rounded-full bg-[#fff8ed] text-xs font-black text-[#5b351f]" href="#contact-form">
          <Send size={15} /> Quote
        </a>
      </div>
    </>
  );
}
