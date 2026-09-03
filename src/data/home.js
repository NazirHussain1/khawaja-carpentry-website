import { CheckCircle2, PackageCheck, ShieldCheck, MapPin } from 'lucide-react';
import { COMPANY, INDUSTRIES, SERVICE_AREAS } from '../config/site.js';

export const HOME_STATS = [
  { value: '15+', label: 'Years Experience' },
  { value: '500+', label: 'Happy Clients' },
  { value: '100K+', label: 'Pallets Supplied' },
  { value: '7', label: 'Emirates Covered' }
];

export const HOME_POINTS = [
  'Premium quality wooden pallets',
  'Custom pallet sizes available',
  'Bulk supply for factories and warehouses',
  'Fast delivery across UAE',
  'Affordable wholesale pricing',
  'Reliable service since 2009'
];

export const HOME_VIDEOS = [
  { title: 'Warehouse Operations', src: '/2711298-uhd_3840_2160_24fps.mp4', poster: null },
  { title: 'Bulk Packaging', src: '/192778-893446884_medium.mp4', poster: null },
  { title: 'Supply Workflow', src: '/166808-835670743_medium.mp4', poster: null }
];

export const HOME_PRODUCTS = [
  {
    title: 'Wooden Pallets',
    description: 'New & refurbished wooden pallets available in standard, Euro, and custom sizes for warehouses, manufacturing, logistics, and export industries.',
    href: '/wooden-pallets',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_900,h_600,c_fill,f_auto,q_auto/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp',
    badge: 'Best Seller'
  },
  {
    title: 'Wooden Crates',
    description: 'Heavy-duty custom wooden crates designed for safe transportation of machinery, industrial equipment, fragile products, and export shipments.',
    href: '/wooden-crates',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_900,h_600,c_fill,f_auto,q_auto/khawaja-carpentry/emja7hszpeitqkazbndq.webp',
    badge: 'Custom Made'
  },
  {
    title: 'Plastic Pallets',
    description: 'Durable and lightweight plastic pallets suitable for food processing, pharmaceuticals, warehouses, and hygienic storage applications.',
    href: '/plastic-pallets',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_900,h_600,c_fill,f_auto,q_auto/khawaja-carpentry/m4gejoh6ibzeyxbbrlau.webp',
    badge: 'Durable'
  },
  {
    title: 'Plastic Jumbo Bags',
    description: 'High-capacity FIBC jumbo bags ideal for bulk storage, transportation, agriculture, construction materials, and industrial packaging.',
    href: '/plastic-jumbo-bags',
    image: 'https://res.cloudinary.com/dqrldug5h/image/upload/w_900,h_600,c_fill,f_auto,q_auto/khawaja-carpentry/zmohrfj5occsegwwl97q.webp',
    badge: 'Bulk Available'
  }
];

export const ABOUT_STATS = [
  ['15+', 15, '+', 'Years Experience'],
  ['500+', 500, '+', 'Clients Served'],
  ['50,000+', 50000, '+', 'Products Delivered'],
  ['7', 7, '', 'Regions Served'],
  ['100%', 100, '%', 'Customer Support'],
  ['24/7', 24, '/7', 'Quote Assistance']
];

export const ABOUT_INTRO_CHECKLIST = [
  'New Wooden Pallets',
  'Refurbished Pallets',
  'Plastic Pallets',
  'Wooden Crates',
  'Jumbo Bags',
  'Custom Manufacturing'
];

export const ABOUT_TIMELINE = [
  ['2009', 'Company Founded', 'Started supplying wooden pallets for local industrial customers.', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp'],
  ['2012', 'Expanded Manufacturing', 'Improved production capacity for custom pallet sizes and repeat orders.', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590618/khawaja-carpentry/iff96ytyfhmksuskt1kl.webp'],
  ['2016', 'Added Plastic Pallets', 'Introduced durable plastic pallet options for hygienic and reusable handling.', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590653/khawaja-carpentry/edizp0jtgrjsuzfkoh34.webp'],
  ['2019', 'Added Wooden Crates', 'Built stronger export crate support for machinery and protected cargo.', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590639/khawaja-carpentry/a57buvlmujgv90f1k32q.webp'],
  ['2022', 'Bulk Supply Expansion', 'Scaled supply for warehouses, logistics firms, factories, and exporters.', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003710/khawaja-carpentry/kk2edvzkvabmqansnste.webp'],
  ['2025', 'Serving Customers Nationwide', 'Supporting customers across Dubai, Sharjah, Abu Dhabi, JAFZA, and all UAE.', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003706/khawaja-carpentry/zmohrfj5occsegwwl97q.webp']
];

export const ABOUT_PRODUCTS = [
  ['Wooden Pallets', 'New, used, refurbished, heat-treated, and custom-size wooden pallets for industrial supply.', '/wooden-pallets', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp'],
  ['Plastic Pallets', 'Washable, durable, normal-duty and heavy-duty plastic pallets for logistics and warehouses.', '/plastic-pallets', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590503/khawaja-carpentry/m4gejoh6ibzeyxbbrlau.webp'],
  ['Wooden Crates', 'Export-quality crates for machinery, industrial cargo, storage, and safe transportation.', '/wooden-crates', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590633/khawaja-carpentry/emja7hszpeitqkazbndq.webp'],
  ['Plastic Jumbo Bags', 'Heavy-duty FIBC jumbo bags for bulk construction, agriculture, minerals, and warehouse use.', '/plastic-jumbo-bags', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003706/khawaja-carpentry/zmohrfj5occsegwwl97q.webp'],
  ['Pallet Repair Services', 'Repair, sorting, reconditioning, and refurbishing services for reusable pallet stock.', '/products', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003710/khawaja-carpentry/kk2edvzkvabmqansnste.webp'],
  ['Custom Packaging Solutions', 'Made-to-order industrial packaging for non-standard sizes, export cargo, and bulk supply.', '/contact', 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590639/khawaja-carpentry/a57buvlmujgv90f1k32q.webp']
];

export const ABOUT_MISSION_VISION = [
  {
    eyebrow: 'Our Mission',
    title: 'Reliable Packaging Support for Daily Industrial Work',
    text: 'Our mission is to provide durable, cost-effective, and practical pallet and packaging solutions for companies that depend on safe material movement every day. We focus on accurate sizing, strong construction, responsive quotations, and reliable supply for warehouses, exporters, manufacturers, logistics companies, and construction businesses across UAE.',
    points: ['Custom pallet and crate sizing', 'Bulk supply with practical lead times', 'Quality checks before dispatch'],
    video: '/192778-893446884_medium.mp4',
    poster: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590697/khawaja-carpentry/gvlxhu5tub1xya5e6nwl.webp'
  },
  {
    eyebrow: 'Our Vision',
    title: 'To Become UAE\'s Most Dependable Industrial Packaging Partner',
    text: 'Our vision is to grow as a trusted long-term supplier for industrial packaging, combining manufacturing experience with modern service standards. We aim to support customers with stronger products, cleaner coordination, wider UAE delivery coverage, and packaging guidance that helps each order move safely from storage to shipment.',
    points: ['Nationwide UAE service coverage', 'Export-ready packaging standards', 'Long-term supply relationships'],
    video: '/166808-835670743_medium.mp4',
    poster: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786590633/khawaja-carpentry/emja7hszpeitqkazbndq.webp'
  }
];

export const ABOUT_INDUSTRIES = INDUSTRIES.map((title, index) => {
  const descriptions = {
    'Logistics & Warehousing': { description: 'Pallets, crates, and bulk packaging for freight, transport, and distribution teams.', detail: 'Built for fast loading, safe movement, and repeat handling.' },
    'Manufacturing': { description: 'Industrial pallet, crate, and jumbo bag supply for factories and production lines.', detail: 'Made for raw materials, finished goods, and frequent internal movement.' },
    'Oil & Gas': { description: 'Heavy-duty packaging support for energy sector materials, equipment, and project logistics.', detail: 'Strong solutions for hazardous, rough-use, and outdoor handling needs.' },
    'Food & Beverage': { description: 'Practical pallet and packaging options for food storage, movement, and distribution.', detail: 'Support for clean handling, stacking, and regular supply cycles.' },
    'Pharmaceutical': { description: 'Plastic pallets and dependable packaging for controlled storage and careful movement.', detail: 'Suitable for organized, hygienic, and traceable handling workflows.' },
    'Construction': { description: 'Heavy-duty packaging support for building materials, site supply, and project logistics.', detail: 'Strong solutions for bulky, rough-use, and outdoor handling needs.' },
    'Agriculture': { description: 'Jumbo bags and pallets for grain, fertilizer, feed, and harvest storage.', detail: 'Moisture-resistant options for seasonal bulk handling.' },
    'Retail Distribution': { description: 'Cost-effective packaging for stockrooms, wholesale movement, and distribution centers.', detail: 'Dependable supply for seasonal stock, bulk orders, and replenishment.' },
    'Import & Export': { description: 'Export-ready wooden pallets and crates for ports, cargo, and international shipments.', detail: 'ISPM-15 heat treatment options available where required.' }
  };
  
  const { description, detail } = descriptions[title] || { description: '', detail: '' };
  
  return {
    title,
    description,
    detail,
    image: `https://images.unsplash.com/photo-${1494412574643 + index * 1000}-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=85`
  };
});

export const ABOUT_QUALITY_ITEMS = [
  'High-grade timber',
  'Strong construction',
  'Export standards',
  'ISPM-15 compliance',
  'Durable materials',
  'Quality inspections'
];

export const ABOUT_SERVICE_AREAS = SERVICE_AREAS;

export const ABOUT_FAQS = [
  ['How many years of experience do you have?', 'We have 15+ years of experience supplying wooden pallets, wooden crates, plastic pallets, jumbo bags, and industrial packaging products.'],
  ['Do you manufacture custom pallets?', 'Yes, custom pallet sizes, load requirements, treatments, and designs can be manufactured according to customer specifications.'],
  ['Can you handle bulk orders?', 'Yes, we support bulk supply for warehouses, manufacturers, logistics companies, exporters, retailers, and construction businesses.'],
  ['Do you provide delivery?', 'Yes, delivery support is available depending on product type, quantity, and service area.'],
  ['Do you manufacture export-quality products?', 'Yes, export-quality pallets and crates can be supplied with ISPM-15 heat treatment where required.']
];

export const QUOTE_WHATSAPP_URL = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent('Hello, I need a quote for pallets, crates, plastic pallets, or jumbo bags.')}`;