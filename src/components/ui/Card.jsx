export function Card({ 
  children, 
  className = '', 
  hover = false,
  padding = 'p-6',
  border = true,
  background = 'bg-white'
}) {
  const hoverStyles = hover 
    ? 'transition duration-300 hover:border-[#d18a2f] hover:shadow-[0_22px_44px_rgba(63,36,23,0.14)]' 
    : '';
  const borderStyles = border ? 'border border-[#ead2b5]' : '';
  const shadowStyles = 'shadow-[0_18px_38px_rgba(63,36,23,0.08)]';

  return (
    <article className={`${background} ${borderStyles} ${padding} ${shadowStyles} ${hoverStyles} ${className}`}>
      {children}
    </article>
  );
}

export function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  iconColor = 'text-[#8b4f24]',
  iconSize = 32,
  className = ''
}) {
  return (
    <Card className="text-center" hover>
      {Icon && <Icon className={`mx-auto ${iconColor}`} size={iconSize} />}
      {title && <h3 className="mt-4 font-serif text-2xl font-normal text-[#2a170f]">{title}</h3>}
      {description && <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>}
    </Card>
  );
}

export function StatCard({ value, suffix, label, className = '' }) {
  const formatted = typeof value === 'number' && value >= 1000 ? value.toLocaleString() : value;
  
  return (
    <article className="border border-white/15 bg-white/10 p-7 text-center shadow-xl shadow-black/10 backdrop-blur {className}">
      <strong className="block font-serif text-4xl font-normal text-white sm:text-5xl">{formatted}{suffix || ''}</strong>
      <span className="mt-3 block text-xs font-black uppercase tracking-wide text-[#fff2dd]">{label}</span>
    </article>
  );
}

export function IconCard({ 
  icon: Icon, 
  title, 
  iconColor = 'text-[#8b4f24]', 
  iconSize = 22,
  className = '' 
}) {
  return (
    <Card className="flex items-center gap-3" padding="p-5">
      {Icon && <Icon className={`shrink-0 ${iconColor}`} size={iconSize} />}
      <span className="font-black text-[#2a170f]">{title}</span>
    </Card>
  );
}

export function GridCard({ 
  children, 
  className = '',
  hover = false
}) {
  const hoverStyles = hover ? 'transition duration-500 group-hover:scale-105' : '';
  
  return (
    <article className={`group overflow-hidden rounded-none bg-[#2a170f] text-white shadow-[0_18px_38px_rgba(63,36,23,0.16)] ${hoverStyles} ${className}`}>
      {children}
    </article>
  );
}