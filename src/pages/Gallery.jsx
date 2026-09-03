import { Award, CheckCircle2, ChevronLeft, ChevronRight, Factory, Package, Plus, Search, Star, TrendingUp, Users, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CallIcon } from '../components/common/ContactIcons.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import contactInfo from '../data/contactInfo.js';

const filters = ['All', 'Wooden Pallets', 'Wooden Crates', 'Plastic Pallets', 'Jumbo Bags', 'Workshop & Projects'];

const galleryItems = [
  { title: 'Standard Wooden Pallets', category: 'Wooden Pallets', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp', description: 'High-quality standard wooden pallets for industrial use' },
  { title: 'Wooden Pallet 110x130', category: 'Wooden Pallets', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590618/khawaja-carpentry/iff96ytyfhmksuskt1kl.webp', description: 'Custom size wooden pallets manufactured to specifications' },
  { title: 'Heavy Duty Wooden Crate', category: 'Wooden Crates', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590639/khawaja-carpentry/a57buvlmujgv90f1k32q.webp', description: 'Heavy-duty wooden crates for safe transportation' },
  { title: 'Wooden Boxes Custom Size', category: 'Wooden Crates', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590633/khawaja-carpentry/emja7hszpeitqkazbndq.webp', description: 'Custom-sized wooden boxes for export and storage' },
  { title: 'Wooden Box 100x100 cm', category: 'Wooden Crates', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590625/khawaja-carpentry/kjh8lnzkbwucivdfport.webp', description: 'Square wooden boxes for industrial packaging' },
  { title: 'White Euro Pallets', category: 'Wooden Pallets', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590672/khawaja-carpentry/dbegytbei3vvaflnkfny.webp', description: 'Premium white Euro pallets for export' },
  { title: 'Refurbished Wooden Pallets', category: 'Wooden Pallets', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003710/khawaja-carpentry/kk2edvzkvabmqansnste.webp', description: 'Eco-friendly refurbished pallets' },
  { title: 'New Wooden Pallet 100x120', category: 'Wooden Pallets', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785002181/khawaja-carpentry/e1cyyteykkwwsye24ilm.webp', description: 'Brand new 100x120 wooden pallets' },
  { title: 'Plastic Pallets Stock', category: 'Plastic Pallets', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590503/khawaja-carpentry/m4gejoh6ibzeyxbbrlau.webp', description: 'Durable plastic pallets in stock' },
  { title: 'Plastic Heavy Duty 100x120', category: 'Plastic Pallets', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590653/khawaja-carpentry/edizp0jtgrjsuzfkoh34.webp', description: 'Heavy-duty plastic pallets for logistics' },
  { title: 'Normal Duty Plastic Pallet', category: 'Plastic Pallets', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590618/khawaja-carpentry/d7jqiagljk0korncdhkr.webp', description: 'Standard plastic pallets for warehouses' },
  { title: 'Plastic Jumbo Bags', category: 'Jumbo Bags', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003706/khawaja-carpentry/zmohrfj5occsegwwl97q.webp', description: 'Industrial jumbo bags for bulk materials' },
  { title: 'Workshop Manufacturing', category: 'Workshop & Projects', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp', description: 'State-of-the-art manufacturing facility' },
  { title: 'Quality Control Process', category: 'Workshop & Projects', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590639/khawaja-carpentry/a57buvlmujgv90f1k32q.webp', description: 'Rigorous quality control procedures' },
  { title: 'Warehouse Operations', category: 'Workshop & Projects', image: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590503/khawaja-carpentry/m4gejoh6ibzeyxbbrlau.webp', description: 'Efficient warehouse management' }
];

const stats = [
  { icon: TrendingUp, value: '15+', label: 'Years Experience', color: 'from-[#5b351f] to-[#8b4f24]' },
  { icon: Package, value: '50K+', label: 'Products Delivered', color: 'from-[#8b4f24] to-[#d18a2f]' },
  { icon: Users, value: '500+', label: 'Happy Clients', color: 'from-[#d18a2f] to-[#f3c16a]' },
  { icon: Award, value: '100%', label: 'Quality Assured', color: 'from-[#f3c16a] to-[#fff2dd]' }
];

const whatsappUrl = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent('Hello, I need quality industrial packaging solutions.')}`;

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">{eyebrow}</span>}
      <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-base leading-8 text-slate-600">{subtitle}</p>}
    </div>
  );
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);
  const [touchStart, setTouchStart] = useState(null);
  const filteredItems = useMemo(
    () => activeFilter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === activeFilter),
    [activeFilter]
  );
  const activeItem = activeIndex === null ? null : filteredItems[activeIndex];

  useEffect(() => {
    function handleKeyDown(event) {
      if (activeIndex === null) return;
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  function showPrevious() {
    setActiveIndex((index) => (index === 0 ? filteredItems.length - 1 : index - 1));
  }

  function showNext() {
    setActiveIndex((index) => (index === filteredItems.length - 1 ? 0 : index + 1));
  }

  function handleTouchEnd(event) {
    if (touchStart === null) return;
    const delta = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 60) {
      if (delta > 0) showPrevious();
      else showNext();
    }
    setTouchStart(null);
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
            <span className="text-white">Gallery</span>
          </nav>
          <div className="flex flex-1 items-center pt-6 lg:pt-2">
            <div className="w-full max-w-xl">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f3c16a] sm:text-xs">Gallery — Our Work</span>
              <h1 className="brand-arabic-style mt-3 max-w-xl text-4xl leading-[0.98] sm:text-5xl lg:text-6xl">Faisal Fareed Woods TR L.L.C</h1>
              <h2 className="mt-3 text-lg font-semibold text-[#fff2dd] sm:text-xl lg:text-2xl">Explore Our Products & Projects</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                Explore our wooden pallets, wooden crates, plastic pallets, jumbo bags, warehouse stock, export packing, and industrial supply operations across UAE.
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
          <SectionHeading eyebrow="Filter" title="Browse Our Gallery" subtitle="Filter by product category to explore our work." />
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {filters.map((filter) => (
              <button
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition duration-300 ${activeFilter === filter ? 'bg-[#5b351f] text-white shadow-lg shadow-[#2a170f]/20' : 'bg-white text-[#2a170f] border border-[#ead2b5] hover:bg-[#fff8ed] hover:text-[#5b351f]'}`}
                type="button"
                onClick={() => {
                  setActiveFilter(filter);
                  setActiveIndex(null);
                }}
                key={filter}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <button
                className="group relative min-h-72 overflow-hidden rounded-none bg-[#2a170f] text-left shadow-[0_18px_38px_rgba(63,36,23,0.16)] transition duration-300 hover:shadow-[0_22px_44px_rgba(63,36,23,0.22)]"
                type="button"
                onClick={() => setActiveIndex(index)}
                key={`${item.title}-${item.image}`}
              >
                <img className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110" src={item.image} alt={item.title} width="1200" height="800" loading="lazy" decoding="async" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#2a170f]/95 via-[#2a170f]/30 to-transparent" />
                <span className="absolute inset-0 grid place-items-center bg-[#2a170f]/0 opacity-0 transition duration-300 group-hover:bg-[#2a170f]/50 group-hover:opacity-100">
                  <span className="grid size-14 translate-y-2 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Search size={24} />
                  </span>
                </span>
                <span className="absolute bottom-5 left-5 right-5 translate-y-2 opacity-90 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#5b351f]/90 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                    <Plus size={13} />
                    {item.category}
                  </span>
                  <strong className="block text-xl font-black text-white">{item.title}</strong>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-12 bg-[#2a170f] px-6 py-8 text-center text-white shadow-[0_18px_38px_rgba(63,36,23,0.2)]">
            <h2 className="font-serif text-3xl font-normal">Need Quality Industrial Packaging Solutions?</h2>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <a className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-7 py-4 text-sm font-extrabold text-[#5b351f] transition hover:-translate-y-1 hover:bg-[#fff2dd]" href={whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-5" /> Request Quote
              </a>
              <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/15" href={whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-5" /> WhatsApp Us
              </a>
              <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/15" href="tel:+971588441600">
                <CallIcon className="size-5" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {activeItem && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
          onTouchEnd={handleTouchEnd}
        >
          <button className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20" type="button" onClick={() => setActiveIndex(null)} aria-label="Close gallery image">
            <X size={22} />
          </button>
          <button className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-8" type="button" onClick={showPrevious} aria-label="Previous image">
            <ChevronLeft size={24} />
          </button>
          <div className="w-full max-w-5xl animate-hero-enter overflow-hidden rounded-none bg-white shadow-2xl">
            <img className="max-h-[75vh] w-full object-cover" src={activeItem.image} alt={activeItem.title} width="1200" height="800" decoding="async" />
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <h2 className="text-xl font-black text-[#2a170f]">{activeItem.title}</h2>
                <p className="text-sm font-semibold text-[#8b4f24]">{activeItem.category}</p>
              </div>
              <span className="text-sm font-bold text-slate-500">{activeIndex + 1} / {filteredItems.length}</span>
            </div>
          </div>
          <button className="absolute right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-8" type="button" onClick={showNext} aria-label="Next image">
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </>
  );
}