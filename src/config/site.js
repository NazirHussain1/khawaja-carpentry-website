// Shared constants and configuration
export const COMPANY = {
  name: 'Faisal Fareed Woods TR L.L.C',
  nameArabic: 'Faisal Fareed Woods TR L.L.C',
  shortName: 'Faisal Fareed Woods',
  location: 'Sharjah, UAE',
  established: 2009,
  phone: '+971 58 844 1600',
  whatsapp: '971542046121',
  email: 'faislfareed786@gmail.com',
  address: 'Industrial Area 12, Sharjah, UAE',
  mapsUrl: 'https://maps.app.goo.gl/example',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3615.0!2d55.4!3d25.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE5JzQ1LjQiTiA1NcKwMjQnMDAuMCJF!5e0!3m2!1sen!2sae!4v1234567890',
  hours: 'Mon-Sat: 8:00 AM - 7:00 PM | Sun: Closed',
  trn: '100123456789003',
  businessName: 'Faisal Fareed Woods TR L.L.C'
};

export const WHATSAPP_BASE_URL = `https://wa.me/${COMPANY.whatsapp}`;

export function createWhatsAppUrl(message) {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE = 'Hello, I need a quote for pallets, crates, plastic pallets, or jumbo bags.';

export const COLORS = {
  // Warm brown/gold theme (primary)
  dark: '#2a170f',
  medium: '#5b351f',
  bronze: '#8b4f24',
  gold: '#d18a2f',
  paleGold: '#f3c16a',
  warmWhite: '#fff2dd',
  cream: '#fff8ed',
  lightCream: '#f7efe2',
  border: '#ead2b5',
  eyebrowBorder: '#d9bd98',
  
  // Legacy indigo/sky (to be phased out)
  indigo: '#02024f',
  indigoLight: '#173b42',
  sky: '#52837d',
  teal: '#315b5d',
  
  // Status colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6'
};

export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

export const ANIMATION = {
  fast: '150ms',
  normal: '300ms',
  slow: '500ms'
};

export const SHADOWS = {
  sm: '0 2px 8px rgba(63,36,23,0.06)',
  md: '0 12px 28px rgba(63,36,23,0.08)',
  lg: '0 18px 38px rgba(63,36,23,0.08)',
  xl: '0 22px 44px rgba(63,36,23,0.14)',
  dark: '0 18px 38px rgba(0,0,0,0.16)'
};

export const PRODUCT_CATEGORIES = [
  { slug: 'wooden-pallets', name: 'Wooden Pallets', icon: '📦' },
  { slug: 'plastic-pallets', name: 'Plastic Pallets', icon: '📦' },
  { slug: 'wooden-crates', name: 'Wooden Crates', icon: '📦' },
  { slug: 'plastic-jumbo-bags', name: 'Plastic Jumbo Bags', icon: '📦' }
];

export const INDUSTRIES = [
  'Logistics & Warehousing',
  'Manufacturing',
  'Oil & Gas',
  'Food & Beverage',
  'Pharmaceutical',
  'Construction',
  'Agriculture',
  'Retail Distribution',
  'Import & Export'
];

export const SERVICE_AREAS = [
  'Dubai',
  'Sharjah',
  'Ajman',
  'Abu Dhabi',
  'Mussafah',
  'JAFZA',
  'Jabal Ali',
  'Ras Al Khaimah',
  'Fujairah',
  'Umm Al Quwain',
  'Al Ain',
  'Dubai Industrial City',
  'Sharjah Industrial Area'
];

export const STATUS_OPTIONS = [
  { value: 'new', label: 'New', color: 'bg-sky-50 text-sky-700 ring-sky-200' },
  { value: 'contacted', label: 'Contacted', color: 'bg-indigo-50 text-indigo-700 ring-indigo-200' },
  { value: 'quoted', label: 'Quoted', color: 'bg-amber-50 text-amber-700 ring-amber-200' },
  { value: 'won', label: 'Won', color: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  { value: 'lost', label: 'Lost', color: 'bg-slate-100 text-slate-700 ring-slate-200' },
  { value: 'spam', label: 'Spam', color: 'bg-red-50 text-red-700 ring-red-200' }
];

export const STATUS_LABELS = {
  new: 'New',
  contacted: 'Contacted',
  quoted: 'Quoted',
  won: 'Won',
  lost: 'Lost',
  spam: 'Spam'
};

export const STATUS_CLASSES = {
  new: 'bg-sky-50 text-sky-700 ring-sky-200',
  contacted: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  quoted: 'bg-amber-50 text-amber-700 ring-amber-200',
  won: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  lost: 'bg-slate-100 text-slate-700 ring-slate-200',
  spam: 'bg-red-50 text-red-700 ring-red-200'
};

export const PRODUCT_STATUS = [
  { value: 'active', label: 'Active' },
  { value: 'draft', label: 'Draft' }
];

export const API_ENDPOINTS = {
  inquiries: '/api/admin/inquiries',
  products: '/api/admin/products',
  media: '/api/admin/media',
  emailTest: '/api/admin/email-test'
};