import { BadgeCheck, Quote, Star } from 'lucide-react';
import { QUOTE_WHATSAPP_URL } from '../../data/home.js';
import { PrimaryButton, WhatsAppIcon } from '../ui/index.js';

const testimonials = [
  {
    name: 'Ahmed Logistics LLC',
    review: 'Excellent quality wooden pallets and very fast delivery service in Dubai. Highly recommended supplier.'
  },
  {
    name: 'Al Noor Warehouse',
    review: 'Professional company with affordable pricing and custom pallet sizes exactly as required.'
  },
  {
    name: 'Global Shipping UAE',
    review: 'Reliable pallet supplier for export shipments and warehouse operations. Great customer support.'
  },
  {
    name: 'Industrial Packing Solutions',
    review: 'We regularly order wooden crates and pallets in bulk. Always delivered on time with good quality.'
  }
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#fff8ed] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">
            Verified Client Reviews
          </span>
          <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">Client Testimonials</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Trusted by warehouses, factories, exporters, and logistics companies across UAE.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((item) => (
            <article className="group border border-[#ead2b5] bg-white p-7 shadow-[0_18px_38px_rgba(63,36,23,0.08)] transition duration-300 hover:border-[#d18a2f] hover:shadow-[0_22px_44px_rgba(63,36,23,0.14)]" key={item.name}>
              <div className="flex items-start justify-between gap-4">
                <div className="grid size-12 place-items-center rounded-full bg-[#fff8ed] text-[#8b4f24] shadow-lg shadow-[#2a170f]/20">
                  <Quote size={23} />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fff8ed] px-3 py-1 text-xs font-bold text-[#8b4f24]">
                  <BadgeCheck size={13} />
                  Verified
                </span>
              </div>

              <div className="mt-5 flex gap-1 text-[#f3c16a]" aria-label="5 star rating">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star className="transition duration-300 group-hover:scale-110" fill="currentColor" size={18} strokeWidth={0} key={star} />
                ))}
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-600">"{item.review}"</p>
              <h3 className="mt-6 font-serif text-2xl font-normal text-[#2a170f]">{item.name}</h3>
            </article>
          ))}
        </div>

        <div className="mt-12 bg-[#2a170f] px-6 py-8 text-center text-white shadow-[0_18px_38px_rgba(63,36,23,0.2)]">
          <h3 className="font-serif text-3xl font-normal">Looking for a trusted pallet supplier in UAE?</h3>
          <div className="mt-5 flex justify-center">
            <PrimaryButton href={QUOTE_WHATSAPP_URL} target="_blank" rel="noreferrer">
              <WhatsAppIcon className="size-5" /> Get Free Quote
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}