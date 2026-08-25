import { BadgeDollarSign, Factory, Truck } from 'lucide-react';
import { QUOTE_WHATSAPP_URL } from '../../data/home.js';
import { PrimaryButton, WhatsAppIcon } from '../ui/index.js';

const steps = [
  {
    title: 'Request Quote',
    description: 'Contact us by phone, WhatsApp, or quote form with your pallet or packaging requirements.',
    icon: WhatsAppIcon,
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85'
  },
  {
    title: 'Get Best Pricing',
    description: 'Our team provides competitive pricing and customized solutions based on your quantity and specifications.',
    icon: BadgeDollarSign,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85'
  },
  {
    title: 'Manufacturing & Preparation',
    description: 'We manufacture or prepare wooden pallets, crates, plastic pallets, or jumbo bags according to your order.',
    icon: Factory,
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85'
  },
  {
    title: 'Fast UAE Delivery',
    description: 'Your order is delivered quickly and safely across Dubai, Sharjah, Abu Dhabi, JAFZA, and all UAE.',
    icon: Truck,
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=85'
  }
];

export default function HowWeWork() {
  return (
    <section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">Process</span>
          <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">How Our Process Works</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Simple and fast process for ordering wooden pallets and industrial packaging solutions in UAE.
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-gradient-to-r from-[#d9bd98] via-[#f3c16a] to-[#d9bd98] lg:block" aria-hidden="true" />
          {steps.map(({ title, description, icon: Icon, image }) => (
            <article className="group relative min-h-80 overflow-hidden bg-[#2a170f] text-white" key={title}>
              <img className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" src={image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a170f]/95 via-[#2a170f]/55 to-[#2a170f]/10 transition duration-500 group-hover:via-[#2a170f]/75" />
              <div className="relative flex min-h-80 flex-col justify-end p-6">
                <div className="flex items-center gap-2 text-[#f3c16a]">
                  <Icon size={23} />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#fff2dd]">{description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <PrimaryButton href={QUOTE_WHATSAPP_URL} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="size-5" /> Get Free Quote
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}