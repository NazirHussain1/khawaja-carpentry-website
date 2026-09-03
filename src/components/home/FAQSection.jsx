import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { CallIcon } from '../common/ContactIcons.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';

const faqs = [
  {
    question: 'What types of pallets do you supply?',
    answer: 'We supply wooden pallets, plastic pallets, wooden crates, and plastic jumbo bags for warehouses, factories, exporters, logistics, and industrial businesses across UAE.'
  },
  {
    question: 'Do you provide custom pallet sizes?',
    answer: 'Yes, we manufacture custom wooden pallets and wooden crates according to your required dimensions and load capacity.'
  },
  {
    question: 'Which UAE locations do you serve?',
    answer: 'We provide delivery services across Dubai, Sharjah, Abu Dhabi, JAFZA, Jebel Ali, Ras Al Khaimah, Ajman, Fujairah, and all Emirates.'
  },
  {
    question: 'Do you offer bulk pallet supply?',
    answer: 'Yes, we handle bulk and wholesale orders for warehouses, factories, shipping companies, and industrial businesses.'
  },
  {
    question: 'Are your pallets export standard?',
    answer: 'Yes, we provide export-quality wooden pallets and crates suitable for international shipping requirements.'
  },
  {
    question: 'How can I request a quotation?',
    answer: 'You can contact us directly by phone, WhatsApp, email, or through the website quote form for fast pricing assistance.'
  }
];

const whatsappUrl = `https://wa.me/971542046121?text=${encodeURIComponent('Hello, I have questions about pallets and packaging.')}`;

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">{eyebrow}</span>}
      <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-base leading-8 text-slate-600">{subtitle}</p>}
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" subtitle="Common questions about wooden pallets, wooden crates, plastic pallets, jumbo bags, pricing, delivery, and custom orders in UAE." />

        <div className="mt-10 grid gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <article className={`overflow-hidden rounded-none border bg-white shadow-[0_12px_28px_rgba(63,36,23,0.06)] transition duration-300 ${isOpen ? 'border-[#d18a2f]' : 'border-[#ead2b5]'}`} key={faq.question}>
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="font-black text-[#2a170f]">{faq.question}</span>
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full text-white transition duration-300 ${isOpen ? 'bg-[#5b351f]' : 'bg-[#8b4f24]'}`}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <p className="border-t border-[#ead2b5] px-6 pb-6 pt-4 text-sm leading-7 text-slate-600">{faq.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 bg-[#2a170f] px-6 py-8 text-center text-white shadow-[0_18px_38px_rgba(63,36,23,0.2)]">
          <h3 className="font-serif text-3xl font-normal">Still Have Questions?</h3>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-6 py-3 text-sm font-extrabold text-[#5b351f] shadow-xl shadow-[#2a170f]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#fff2dd]"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="size-5" />
              WhatsApp Us
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-extrabold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/15"
              href="tel:+971588441600"
            >
              <CallIcon className="size-5" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}