import { forwardRef } from 'react';

export const Button = forwardRef(({
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  children,
  className = '',
  disabled,
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-extrabold transition hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed focus:outline-none focus:ring-4';
  
  const variants = {
    primary: 'rounded-full bg-[#5b351f] text-white shadow-xl shadow-[#2a170f]/20 hover:bg-[#2a170f] focus:ring-[#5b351f]/40',
    secondary: 'rounded-full border border-[#ead2b5] bg-white text-[#2a170f] hover:bg-[#fff8ed] hover:border-[#8b4f24] focus:ring-[#8b4f24]/40',
    outline: 'rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/15 focus:ring-white/40',
    whatsapp: 'rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-950/20 hover:bg-[#1ebe5d] focus:ring-emerald-500/40',
    cream: 'rounded-full bg-[#fff8ed] text-[#5b351f] shadow-2xl shadow-black/20 hover:bg-[#fff2dd] focus:ring-[#5b351f]/40',
    dark: 'rounded-full bg-[#2a170f] text-white shadow-xl shadow-black/20 hover:bg-[#1a0f0a] focus:ring-[#2a170f]/40'
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs min-h-[36px]',
    md: 'px-6 py-3 text-sm min-h-[44px]',
    lg: 'px-7 py-4 text-sm min-h-[48px]',
    xl: 'px-9 py-4 text-base min-h-[52px]'
  };

  const Component = href ? 'a' : 'button';
  const extraProps = href ? { href, target, rel: target === '_blank' ? 'noreferrer' : rel } : { type: 'button', disabled };

  return (
    <Component
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...extraProps}
      {...props}
    >
      {children}
    </Component>
  );
});

Button.displayName = 'Button';

export const PrimaryButton = ({ children, ...props }) => <Button variant="primary" {...props}>{children}</Button>;
export const SecondaryButton = ({ children, ...props }) => <Button variant="secondary" {...props}>{children}</Button>;
export const OutlineButton = ({ children, ...props }) => <Button variant="outline" {...props}>{children}</Button>;
export const WhatsAppButton = ({ children, ...props }) => <Button variant="whatsapp" {...props}>{children}</Button>;
export const CreamButton = ({ children, ...props }) => <Button variant="cream" {...props}>{children}</Button>;
export const DarkButton = ({ children, ...props }) => <Button variant="dark" {...props}>{children}</Button>;