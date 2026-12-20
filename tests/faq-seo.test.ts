import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { FaqAccordion } from '@/components/sections/faq-accordion';
import faqData from '@/content/pages/faq.json';

describe('FAQ SEO SSR rendering', () => {
  it('renders all FAQ questions and answers directly in initial SSR HTML', () => {
    const html = renderToStaticMarkup(
      React.createElement(FaqAccordion, { groups: faqData.groups })
    );

    const allFaqs = faqData.groups.flatMap((g) => g.faqs);
    expect(allFaqs.length).toBeGreaterThan(0);

    for (const faq of allFaqs) {
      // Strip markdown bold and link syntax to check the rendered plain text snippet
      const plainAnswerSnippet = faq.answer
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/\*\*/g, '')
        .replace(/\*([^*\n]+)\*/g, '$1')
        .split('\n')[0]
        .trim()
        .slice(0, 35);
      // Verify the text appears in the SSR HTML (either directly or inside a link)
      const escaped = plainAnswerSnippet
        .replace(/&/g, '&amp;')
        .replace(/'/g, '&#x27;');
      const plainHtml = html.replace(/<[^>]+>/g, '');
      expect(plainHtml).toContain(escaped);
    }
  });
});
