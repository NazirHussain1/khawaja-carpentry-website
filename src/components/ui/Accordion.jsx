import { useState } from 'react';
import { ChevronDown, Minus, Plus } from 'lucide-react';

export function Accordion({ items, allowMultiple = false, className = '' }) {
  const [openItems, setOpenItems] = useState(() => allowMultiple ? [] : (items[0] ? [items[0].id] : []));

  const toggleItem = (id) => {
    setOpenItems(prev => {
      if (allowMultiple) {
        return prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id];
      }
      return prev.includes(id) ? [] : [id];
    });
  };

  const isOpen = (id) => openItems.includes(id);

  return (
    <div className={`grid gap-4 ${className}`}>
      {items.map((item) => {
        const open = isOpen(item.id);
        return (
          <article 
            key={item.id} 
            className={`overflow-hidden rounded-none border bg-white shadow-[0_12px_28px_rgba(63,36,23,0.06)] transition duration-300 ${open ? 'border-[#d18a2f]' : 'border-[#ead2b5]'}`}
          >
            <button
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={open}
            >
              <span className="font-black text-[#2a170f]">{item.question}</span>
              <span className={`grid size-9 shrink-0 place-items-center rounded-full text-white transition duration-300 ${open ? 'bg-[#5b351f]' : 'bg-[#8b4f24]'}`}>
                {open ? <Minus size={18} /> : <Plus size={18} />}
              </span>
            </button>
            <div className={`grid transition-all duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <p className="border-t border-[#ead2b5] px-6 pb-6 pt-4 text-sm leading-7 text-slate-600">{item.answer}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function AccordionItem({ question, answer, id }) {
  return { id, question, answer };
}