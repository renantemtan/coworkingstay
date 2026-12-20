'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronsUpDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqGroup {
  name: string;
  faqs: FaqItem[];
}

interface FaqAccordionProps {
  groups: FaqGroup[];
}

function FormattedText({ text }: { text: string }) {
  const parts = text.split(/(\*\*.*?\*\*|\*[^*\n]+\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-bold text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={i} className="italic">
              {part.slice(1, -1)}
            </em>
          );
        }
        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          const [, label, href] = linkMatch;
          const isInternal = href.startsWith('/');
          if (isInternal) {
            return (
              <Link
                key={i}
                href={href}
                className="font-semibold text-[#0C4A96] underline underline-offset-2 hover:text-[#03B1F7] transition-colors"
              >
                {label}
              </Link>
            );
          }
          return (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0C4A96] underline underline-offset-2 hover:text-[#03B1F7] transition-colors"
            >
              {label}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}

export function FaqAccordion({ groups }: FaqAccordionProps) {
  const allKeys = groups.flatMap((group, gIdx) =>
    group.faqs.map((_, fIdx) => `item-${gIdx}-${fIdx}`)
  );

  // Track which items are expanded. All answers remain mounted in SSR HTML for SEO.
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const openCount = Object.values(openItems).filter(Boolean).length;
  const allOpen = allKeys.length > 0 && openCount === allKeys.length;

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenItems({});
    } else {
      const next: Record<string, boolean> = {};
      for (const key of allKeys) {
        next[key] = true;
      }
      setOpenItems(next);
    }
  };

  return (
    <div className="space-y-12">
      {/* Expand / Collapse All control */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          <ChevronsUpDown className="h-3.5 w-3.5" />
          {allOpen ? 'Collapse All' : 'Expand All'}
        </button>
      </div>

      {groups.map((group, groupIndex) => (
        <div key={groupIndex} className="space-y-6">
          <h2 className="font-sora text-2xl font-semibold text-[#03B1F7] border-b pb-4">
            {group.name}
          </h2>
          <div>
            {group.faqs.map((faq, faqIndex) => {
              const itemKey = `item-${groupIndex}-${faqIndex}`;
              const isOpen = Boolean(openItems[itemKey]);
              const triggerId = `faq-trigger-${itemKey}`;
              const panelId = `faq-panel-${itemKey}`;

              return (
                <div key={itemKey} className="border-b">
                  <h3 className="flex">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(itemKey)}
                      className="flex flex-1 items-center justify-between gap-4 py-4 text-left text-lg font-medium text-foreground transition-colors hover:text-primary"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-primary' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  {/* Always mounted in SSR HTML so search crawlers index 100% of answers */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-4 pt-0 text-base text-muted-foreground whitespace-pre-line leading-relaxed">
                        <FormattedText text={faq.answer} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
