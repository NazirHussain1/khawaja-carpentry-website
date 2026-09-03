import { ReactNode } from 'react';
import Header from '../common/Header.jsx';
import Footer from '../common/Footer.jsx';

export function PageLayout({ children, className = '' }) {
  return (
    <div className={`min-h-screen flex flex-col ${className}`}>
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function Section({ 
  children, 
  background = 'bg-[#fff8ed]', 
  padding = 'py-20', 
  className = '',
  container = true
}) {
  const containerClasses = container ? 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8' : '';
  
  return (
    <section className={`${background} ${padding} ${className}`}>
      <div className={containerClasses}>
        {children}
      </div>
    </section>
  );
}

export function SectionAlt({ children, className = '', ...props }) {
  return <Section background="bg-[#f7efe2]" className={className} {...props}>{children}</Section>;
}

export function SectionDark({ children, className = '', ...props }) {
  return <Section background="bg-[#2a170f] text-white" className={className} {...props}>{children}</Section>;
}

export function CTAWrapper({ 
  title, 
  subtitle, 
  primaryCta, 
  secondaryCta, 
  background = 'bg-[#2a170f]',
  className = '' 
}) {
  return (
    <SectionDark className={`py-14 ${className}`}>
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#f3c16a]">Fast UAE Supply</span>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-base leading-7 text-slate-300">{subtitle}</p>}
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          {primaryCta && <WhatsAppButton className="min-h-12 w-full sm:w-auto">{primaryCta}</WhatsAppButton>}
          {secondaryCta && <DarkButton className="border border-white/20 min-h-12 w-full sm:w-auto">{secondaryCta}</DarkButton>}
        </div>
      </div>
    </SectionDark>
  );
}

import { WhatsAppButton, DarkButton } from './Button.jsx';