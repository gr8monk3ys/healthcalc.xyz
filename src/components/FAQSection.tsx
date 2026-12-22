'use client';

import React, { useState } from 'react';

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
  className?: string;
}

/**
 * Displays a list of FAQs with expandable answers.
 * The FAQPage JSON-LD is emitted once by CalculatorPageLayout, not here.
 */
export default function FAQSection({
  faqs,
  title = 'Frequently Asked Questions',
  className = '',
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(current => (current === index ? null : index));
  };

  // Nothing to show: no heading over an empty list.
  if (faqs.length === 0) return null;

  return (
    <section className={`mt-14 ${className}`}>
      <h2 className="facts-title mb-2">{title}</h2>

      <div className="facts-faq border-t-4 border-ink">
        {faqs.map((faq, index) => (
          <div
            key={`${faq.question}-${typeof faq.answer === 'string' ? faq.answer.slice(0, 24) : 'faq'}`}
            className="border-b border-ink"
          >
            <button
              type="button"
              onClick={() => toggleFAQ(index)}
              className="facts-link w-full items-center text-left font-bold"
              aria-expanded={openIndex === index}
              aria-controls={`faq-answer-${index}`}
            >
              <span>{faq.question}</span>
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                className={`h-5 w-5 shrink-0 transition-transform ${
                  openIndex === index ? 'transform rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* hidden (not just visually collapsed) when closed: out of the tab
                order and the accessibility tree, and never clipped when open. */}
            <div id={`faq-answer-${index}`} hidden={openIndex !== index} className="pt-1 pb-5">
              <p className="max-w-[44rem]">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
