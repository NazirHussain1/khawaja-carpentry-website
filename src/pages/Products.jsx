import { ArrowRight, Award, CheckCircle2, Clock, PackageCheck, Phone, Ruler, ShieldCheck, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CallIcon } from '../components/common/ContactIcons.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import { fetchManagedProducts } from '../utils/productsApi.js';

const whatsappUrl = `https://wa.me/971542046121?text=${encodeURIComponent('Hello, I need a quote for pallets and packaging in UAE.')}`;

const fallbackCategories = [
  {
    title: 'Wooden Pallets',
    description: '20+ sizes. New, refurbished and used. Normal and heavy duty. ISPM-15.',
    href: '/wooden-pallets',
    button: 'View All Sizes',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_800,h_600,c_fill,f_auto,q_auto/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp'
  },
  {
    title: 'Wooden Crates',
    description: 'Brand new. Standard sizes plus custom. Export compliant.',
    href: '/wooden-crates',
    button: 'View All Sizes',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_800,h_600,c_fill,f_auto,q_auto/khawaja-carpentry/emja7hszpeitqkazbndq.webp'
  },
  {
    title: 'Plastic Pallets',
    description: '5 sizes. New and used. Normal and heavy duty. Hygienic.',
    href: '/plastic-pallets',
    button: 'View All Sizes',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_800,h_600,c_fill,f_auto,q_auto/khawaja-carpentry/m4gejoh6ibzeyxbbrlau.webp'
  },
  {
    title: 'Plastic Jumbo Bags',
    description: '500 kg to 2.5 TON. FIBC bulk bags for all industries.',
    href: '/plastic-jumbo-bags',
    button: 'View All Sizes',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_800,h_600,c_fill,f_auto,q_auto/khawaja-carpentry/zmohrfj5occsegwwl97q.webp'
  }
];

const highlights = [
  {
    eyebrow: 'Wooden Pallets',
    title: '20+ Sizes in Stock',
    description: 'From compact 80x80 to oversized 130x130. Euro White and Euro Black pallets. New, refurbished, and used. Heavy duty and normal. ISPM-15 heat treated.',
    href: '/wooden-pallets',
    cta: 'Explore All Wooden Pallets',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_1200,h_800,c_fill,f_auto,q_auto/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp',
    badges: ['80x80', '80x120', '100x100', '100x120', '114x114', 'Euro', '+ 14 more']
  },
  {
    eyebrow: 'Plastic Pallets',
    title: '5 Sizes - Hygienic and Durable',
    description: 'Lightweight, moisture-proof, and chemical-resistant. Normal and heavy duty. New and used. Ideal for food, pharmaceutical, and logistics.',
    href: '/plastic-pallets',
    cta: 'Explore All Plastic Pallets',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_1200,h_800,c_fill,f_auto,q_auto/khawaja-carpentry/m4gejoh6ibzeyxbbrlau.webp',
    badges: ['80x120', '100x100', '100x120', '114x114', '110x130']
  },
  {
    eyebrow: 'Wooden Crates',
    title: 'Brand New - Any Size',
    description: 'Heavy-duty wooden crates for export, shipping, machinery protection, and warehouse storage. Standard sizes plus custom manufacturing. ISPM-15 compliant.',
    href: '/wooden-crates',
    cta: 'Explore All Crates',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_1200,h_800,c_fill,f_auto,q_auto/khawaja-carpentry/a57buvlmujgv90f1k32q.webp',
    badges: ['100x100', '100x120', '80x200', '200x400', 'Custom']
  },
  {
    eyebrow: 'Jumbo Bags',
    title: '500 kg to 2.5 TON',
    description: 'Industrial FIBC bulk bags for construction, agriculture, chemicals, and mining. UV resistant, moisture barriers available, food-grade options.',
    href: '/plastic-jumbo-bags',
    cta: 'Explore All Jumbo Bags',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_1200,h_800,c_fill,f_auto,q_auto/khawaja-carpentry/zmohrfj5occsegwwl97q.webp',
    badges: ['500 kg', '1 TON', '1.5 TON', '2 TON', '2.5 TON']
  }
];

const stats = [
  ['20', '+', 'Wooden Pallet Sizes'],
  ['5', '', 'Plastic Pallet Sizes'],
  ['6', '', 'Crate Options'],
  ['5', '', 'Jumbo Bag Capacities']
];

const reasons = [
  [Award, '15+ Years Experience', 'Trusted by hundreds of businesses across all 7 UAE emirates.'],
  [Truck, 'Free Delivery UAE-Wide', 'Free delivery to Dubai, Sharjah, Abu Dhabi, Ajman, and all emirates.'],
  [CheckCircle2, 'Best Prices Guaranteed', 'Competitive wholesale pricing with bulk discounts on all products.'],
  [Clock, 'Same-Day Dispatch', 'In-stock items dispatched same day. Custom orders in 48-72 hours.'],
  [ShieldCheck, 'ISPM-15 Certified', 'Heat-treated pallets and crates for international export compliance.'],
  [Ruler, 'Custom Manufacturing', 'Any size and any specification built to exact requirements.']
];

const industries = ['Logistics', 'Freight', 'Retail', 'Manufacturing', 'Construction', 'Oil and Gas', 'Food', 'Pharma', 'Agriculture', 'Mining'];

function imageUrl(file) {
  return productImageUrl(file);
}

function productImageUrl(value) {
  // Check if already a full URL
  if (/^https?:\/\//.test(value || '')) {
    return value;
  }
  // Default fallback
  return 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp';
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

export default function Products() {
  const [managedProducts, setManagedProducts] = useState([]);
  const categoryProducts = managedProducts.length > 0 ? managedProducts.map((product) => ({
    title: product.title,
    description: product.summary,
    href: product.href || `/products/${product.slug}`,
    button: product.buttonLabel || 'View Details',
    image: product.imageUrl
  })) : fallbackCategories;

  useEffect(() => {
    let isMounted = true;
    fetchManagedProducts()
      .then((items) => {
        if (isMounted) setManagedProducts(items);
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-150px)] overflow-hidden bg-[#2a170f] text-white lg:h-[calc(100vh-128px)] lg:min-h-[540px]">
        <img className="absolute inset-0 -z-20 h-full w-full object-cover" src="https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp" alt="" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(42,23,15,0.92),rgba(91,53,31,0.72)_50%,rgba(42,23,15,0.62))]" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[calc(100svh-150px)] max-w-7xl flex-col justify-center px-4 py-7 sm:px-6 lg:h-full lg:min-h-0 lg:px-8 lg:py-6">
          <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#fff2dd]" aria-label="Breadcrumb">
            <a className="transition hover:text-white" href="/" data-spa-link="true">Home</a>
            <span>/</span>
            <span className="text-white">Products</span>
          </nav>
          <div className="flex flex-1 items-center pt-6 lg:pt-2">
            <div className="w-full max-w-xl">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f3c16a] sm:text-xs">Products — Complete Range</span>
              <h1 className="brand-arabic-style mt-3 max-w-xl text-4xl leading-[0.98] sm:text-5xl lg:text-6xl">Faisal Fareed Woods TR L.L.C</h1>
              <h2 className="mt-3 text-lg font-semibold text-[#fff2dd] sm:text-xl lg:text-2xl">Pallets, Crates &amp; Industrial Packaging Supplier</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                Complete range of wooden pallets, wooden crates, plastic pallets, and jumbo bags. All sizes with free delivery across UAE.
              </p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-6 py-3 text-sm font-bold text-[#5b351f] shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:bg-[#fff2dd] sm:min-h-0" href={whatsappUrl} target="_blank" rel="noreferrer">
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

      <section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Our Range" title="What We Offer" subtitle="Four product categories serving every industry across the UAE." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {categoryProducts.map((product) => (
              <article className="group relative min-h-80 overflow-hidden rounded-none bg-[#2a170f] text-white shadow-[0_18px_38px_rgba(63,36,23,0.16)]" key={product.title}>
                <img className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" src={productImageUrl(product.image)} alt={product.title} width="700" height="460" loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a170f]/95 via-[#2a170f]/55 to-[#2a170f]/10 transition duration-500 group-hover:via-[#2a170f]/75" />
                <div className="relative flex min-h-80 flex-col justify-end p-6">
                  <div className="flex items-center gap-2 text-[#f3c16a]">
                    <PackageCheck size={19} />
                    <span className="text-xs font-black uppercase tracking-[0.18em]">Product range</span>
                  </div>
                  <h3 className="mt-3 font-serif text-3xl font-normal">{product.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#fff2dd]">{product.description}</p>
                  <a className="mt-0 max-h-0 overflow-hidden text-sm font-bold text-[#ffe4b7] opacity-0 transition-all duration-500 group-hover:mt-3 group-hover:max-h-12 group-hover:opacity-100" href={product.href} data-spa-link="true">
                    {product.button} <ArrowRight className="ml-1 inline" size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {highlights.map((item, index) => {
        const isAlt = index % 2 === 0;
        return (
          <section className={`${index % 2 === 0 ? 'bg-[#fff8ed]' : 'bg-[#f7efe2]'} px-4 py-20 sm:px-6 lg:px-8`} key={item.title}>
            <div className={`mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center ${!isAlt ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <img className="h-96 w-full object-cover shadow-[0_18px_38px_rgba(63,36,23,0.08)]" src={imageUrl(item.image)} alt={item.title} width="1100" height="720" loading="lazy" decoding="async" />
              <div>
                <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">{item.eyebrow}</span>
                <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">{item.title}</h2>
                <p className="mt-5 text-base leading-8 text-slate-600">{item.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.badges.map((badge) => <span className="border-b border-[#d9bd98] px-1 py-2 text-sm font-bold text-[#8b4f24]" key={badge}>{badge}</span>)}
                </div>
                <a className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#5b351f] px-7 py-3 text-sm font-extrabold text-white shadow-xl shadow-[#2a170f]/20 transition hover:-translate-y-1 hover:bg-[#2a170f]" href={item.href} data-spa-link="true">
                  {item.cta} <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-[#2a170f] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, suffix, label]) => (
            <article className="border border-white/15 bg-white/10 p-7 text-center shadow-xl shadow-black/10 backdrop-blur" key={label}>
              <strong className="block font-serif text-4xl font-normal text-white sm:text-5xl">{value}{suffix}</strong>
              <span className="mt-3 block text-xs font-black uppercase tracking-wide text-[#fff2dd]">{label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Why Us" title="Why Buy from Faisal Fareed Woods TR L.L.C?" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(([Icon, title, text]) => (
              <article className="border border-[#ead2b5] bg-white p-6 text-center shadow-[0_18px_38px_rgba(63,36,23,0.08)] transition hover:border-[#d18a2f]" key={title}>
                <Icon className="mx-auto text-[#8b4f24]" size={34} />
                <h3 className="mt-4 font-serif text-2xl font-normal text-[#2a170f]">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7efe2] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Coverage" title="Industries We Serve" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <article className="flex items-center justify-center gap-3 border border-[#ead2b5] bg-white p-5 shadow-[0_12px_28px_rgba(63,36,23,0.06)]" key={industry}>
                <PackageCheck className="shrink-0 text-[#8b4f24]" size={22} />
                <span className="font-black text-[#2a170f]">{industry}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fff8ed] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">Quick Quote</span>
            <h2 className="mt-5 font-serif text-4xl font-normal text-[#2a170f] sm:text-5xl">Need a Quick Quote?</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">Tell us what you need on WhatsApp and get a quote within minutes.</p>
            <div className="mt-6 grid gap-4">
              {['Message us on WhatsApp with your requirements', 'Receive a detailed quote within minutes', 'Confirm your order', 'Free delivery to your location across UAE'].map((step, index) => (
                <div className="flex items-center gap-3" key={step}>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#5b351f] text-sm font-black text-white">{index + 1}</span>
                  <span className="font-semibold text-slate-700">{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-[#ead2b5] bg-white p-10 text-center shadow-[0_18px_38px_rgba(63,36,23,0.08)]">
            <WhatsAppIcon className="mx-auto size-20 text-[#25D366]" />
            <h3 className="mt-4 font-serif text-3xl font-normal text-[#2a170f]">WhatsApp Us Now</h3>
            <p className="mt-2 font-semibold text-slate-600">+971 54 204 6121</p>
            <a className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#5b351f] px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-[#2a170f]/20 transition hover:-translate-y-1 hover:bg-[#2a170f]" href={whatsappUrl} target="_blank" rel="noreferrer">
              <WhatsAppIcon className="size-5" /> Start Chat
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#2a170f] px-4 py-14 text-center text-white sm:px-6 lg:px-8">
        <PackageCheck className="mx-auto text-[#f3c16a]" size={42} />
        <h2 className="mt-4 font-serif text-4xl font-normal">Browse Our Full Product Range</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#fff2dd]">Wooden pallets, plastic pallets, wooden crates and jumbo bags. All sizes. Best prices in UAE.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fff8ed] px-7 py-4 text-sm font-extrabold text-[#5b351f] transition hover:-translate-y-1 hover:bg-[#fff2dd]" href={whatsappUrl} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="size-5" /> Get Quote
          </a>
          <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/15" href="tel:+971588441600">
            <Phone size={18} /> Call Now
          </a>
        </div>
      </section>
    </>
  );
}
