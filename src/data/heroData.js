/**
 * Hero Section Data
 * All hero content, products, and configuration
 */

export const heroProducts = [
  {
    id: 'wooden-pallets',
    title: 'Wooden Pallets',
    subtitle: '20+ Sizes Available',
    thumbnail: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1786417210/khawaja-carpentry/kk2edvzkvabmqansnste.webp',
    backgroundImage: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785002181/khawaja-carpentry/e1cyyteykkwwsye24ilm.webp',
    heading: 'Wooden Pallets Manufacturer',
    description: 'Premium new and refurbished wooden pallets available in all standard and custom sizes for logistics, warehousing and export industries.',
    link: '/wooden-pallets'
  },
  {
    id: 'plastic-pallets',
    title: 'Plastic Pallets',
    subtitle: '5+ Sizes Available',
    thumbnail: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003467/khawaja-carpentry/lajb63fxhcwjvtk0xzcx.webp',
    backgroundImage: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003867/khawaja-carpentry/d7jqiagljk0korncdhkr.webp',
    heading: 'Plastic Pallets Supplier',
    description: 'Durable lightweight plastic pallets ideal for warehouses, food industries and pharmaceutical businesses.',
    link: '/plastic-pallets'
  },
  {
    id: 'wooden-crates',
    title: 'Wooden Crates',
    subtitle: 'Custom Made',
    thumbnail: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003768/khawaja-carpentry/ccintlyjzmq5ouocl71b.webp',
    backgroundImage: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003768/khawaja-carpentry/ccintlyjzmq5ouocl71b.webp',
    heading: 'Custom Wooden Crates',
    description: 'Heavy-duty export quality wooden crates for machinery, industrial equipment and fragile goods.',
    link: '/wooden-crates'
  },
  {
    id: 'plastic-jumbo-bags',
    title: 'Plastic Jumbo Bags',
    subtitle: '500kg–2.5 Ton Capacity',
    thumbnail: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003706/khawaja-carpentry/zmohrfj5occsegwwl97q.webp',
    backgroundImage: 'https://res.cloudinary.com/dqrldug5h/image/upload/v1785003706/khawaja-carpentry/zmohrfj5occsegwwl97q.webp',
    heading: 'Industrial Jumbo Bags',
    description: 'High-capacity FIBC jumbo bags for agriculture, construction materials and bulk transportation.',
    link: '/plastic-jumbo-bags'
  }
];

export const heroConfig = {
  mainHeading: 'Manufacturer & Supplier',
  mainHeadingArabic: 'Faisal Fareed Woods TR L.L.C',
  mainDescription: 'Manufacturing, supplying & repairing high-quality wooden pallets, plastic pallets, wooden crates and jumbo bags for industries across UAE.',
  primaryButton: {
    text: 'Get Free Quote',
    href: 'https://wa.me/971588441600?text=' + encodeURIComponent('Hello, I need a free quote for pallets.')
  },
  secondaryButton: {
    text: 'View Products',
    href: '/products'
  }
};
