import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchManagedProducts } from '../../utils/productsApi.js';
import { HOME_PRODUCTS, QUOTE_WHATSAPP_URL } from '../../data/home.js';
import { PrimaryButton, FeatureCard } from '../ui/index.js';

export default function ProductsPreview() {
  const [managedProducts, setManagedProducts] = useState([]);

  const products = managedProducts.length > 0
    ? managedProducts.slice(0, 4).map((product, idx) => ({
        title: product.title,
        description: product.summary || product.description,
        href: product.href || `/products/${product.slug}`,
        image: product.imageUrl,
        badge: ['Best Seller', 'Custom Made', 'Durable', 'Bulk Available'][idx % 4],
      }))
    : HOME_PRODUCTS;

  useEffect(() => {
    let isMounted = true;
    fetchManagedProducts()
      .then((items) => {
        if (isMounted) setManagedProducts(items.filter((item) => item.featured !== false));
      })
      .catch(() => {});
    return () => { isMounted = false; };
  }, []);

  return (
    <section className="bg-transparent px-4 py-[100px] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex border-b border-[#d9bd98] px-1 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#8b4f24]">
            Our Products
          </span>
          <h2 className="mt-4 font-serif text-4xl font-normal leading-tight text-[#2a170f] sm:text-5xl">
            Premium Pallet Solutions
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Explore our wide range of wooden pallets, plastic pallets, wooden crates, and jumbo bags designed to meet your logistics and supply chain needs.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:gap-10 xl:grid-cols-4">
          {products.map((product, index) => (
            <FeatureCard 
              key={product.href} 
              title={product.title}
              description={product.description}
            >
              <div className="relative h-[280px] overflow-hidden bg-[#dfe7e2] mb-4">
                <img
                  className="h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.08]"
                  src={product.image}
                  alt={product.title}
                  width="900"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/35 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <a
                    className="translate-y-4 rounded-sm bg-white px-7 py-3 text-sm font-bold text-[#2a170f] shadow-xl opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[#edf4f0]"
                    href={product.href}
                    data-spa-link="true"
                  >
                    View Details
                  </a>
                </div>
                <div className="absolute left-4 top-4 transition-transform duration-300 group-hover:scale-105">
                  <span className="inline-flex bg-white/95 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-[#8b4f24] shadow-sm">
                    {product.badge}
                  </span>
                </div>
              </div>
              <p className="line-clamp-3 text-sm leading-7 text-slate-600">
                {product.description}
              </p>
            </FeatureCard>
          ))}
        </div>

        <div className="mt-16 text-center">
          <PrimaryButton href="/products" data-spa-link="true">
            View All Products <ArrowRight size={20} />
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}