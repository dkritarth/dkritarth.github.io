import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
  /** Decorative drawing placed in the header, positioned by the caller. */
  decoration?: React.ReactNode;
  /** Drawing behind the whole section. Sticky drawings stay in view while
   *  the page scrolls. It starts under the site header, so use it on the first section of a page. */
  backdrop?: React.ReactNode;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ id, title, subtitle, className = '', decoration, backdrop, children }) => {
  return (
    <section id={id} className={`relative scroll-mt-28 py-16 md:py-24 px-6 md:px-10 ${className}`}>
      {backdrop && <div className="backdrop-area absolute inset-x-0 -top-[104px] bottom-0 overflow-x-clip">{backdrop}</div>}
      <div className="relative max-w-6xl mx-auto">
        <div className="relative mb-10 md:mb-12 text-left border-b border-ink-200 pb-8">
          {decoration}
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-ink-900 tracking-tight">{title}</h2>
          {subtitle && <p className="mt-3 text-ink-700 max-w-3xl text-base leading-relaxed">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
};
