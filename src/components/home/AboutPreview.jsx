import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { 
  HOME_POINTS, 
  HOME_STATS, 
  HOME_VIDEOS, 
  QUOTE_WHATSAPP_URL 
} from '../../data/home.js';
import { PrimaryButton, SecondaryButton } from '../ui/index.js';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';

export default function AboutPreview() {
  return (
    <section className="bg-[#f7efe2] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">How We Support Your Supply Chain</span>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#2a170f] sm:text-4xl">
            Practical pallet and packaging support from request to delivery.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Share your product type, size, quantity, load weight, and delivery area. Our team helps you choose the right
            wooden pallet, plastic pallet, crate, or jumbo bag, then prepares the order for warehouse handling, export
            packing, factory dispatch, or bulk material movement.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {HOME_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2 text-sm font-semibold text-slate-700">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#8b4f24]" size={18} />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_STATS.map(({ value, label }) => (
              <div key={label} className="border border-[#ead2b5] bg-white p-4 text-center shadow-sm">
                <strong className="block text-2xl font-black text-[#2a170f]">{value}</strong>
                <span className="mt-1 block text-xs font-bold uppercase tracking-wide text-slate-500">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <SecondaryButton href="/about" data-spa-link="true">
              Learn More <ArrowRight size={17} />
            </SecondaryButton>
            <PrimaryButton href={QUOTE_WHATSAPP_URL} target="_blank" rel="noreferrer">
              <WhatsAppIcon className="size-5" /> Get Quote
            </PrimaryButton>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {HOME_VIDEOS.map(({ title, src }, index) => (
            <article 
              key={src} 
              className={`group relative min-h-56 overflow-hidden bg-[#2a170f] shadow-[0_18px_38px_rgba(63,36,23,0.14)] ${index === 0 ? 'sm:col-span-2 min-h-72' : ''}`}
            >
              <video
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                src={src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a170f]/90 via-[#2a170f]/25 to-transparent" />
              <div className={`relative flex flex-col justify-end p-5 text-white ${index === 0 ? 'min-h-72' : 'min-h-56'}`}>
                <span className="text-xs font-black uppercase tracking-[0.18em] text-[#f3c16a]">{title}</span>
                <span className="mt-3 h-px w-20 bg-[#f3c16a]" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}