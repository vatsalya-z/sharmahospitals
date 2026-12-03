"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuPlus as Plus, LuMinus as Minus } from "react-icons/lu";
import type { FAQItem } from "@/types";
import { SectionHeading } from "@/components/common/SectionHeading";
import { getFaqJsonLd } from "@/lib/seo";

interface FAQAccordionProps {
  faqs: FAQItem[];
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  sectionId?: string;
  bgClassName?: string;
  includeSchema?: boolean;
}

export function FAQAccordion({
  faqs,
  title = "Frequently Asked Questions",
  subtitle = "Find clear answers to common questions from expecting mothers, parents, and families.",
  eyebrow = "Helpful Information",
  sectionId = "faq",
  bgClassName = "bg-[#F7FAFD]",
  includeSchema = true,
}: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const faqSchema = includeSchema ? getFaqJsonLd(faqs) : null;

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className={`py-14 sm:py-16 lg:py-20 ${bgClassName}`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id={`${sectionId}-heading`}
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
        />

        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-[#E3EDF5] bg-white shadow-xs transition-colors"
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#12304A] transition-colors hover:bg-[#F7FAFD] sm:px-6 sm:py-5 sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8F4FD] text-[#0A6EBD]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={
                        prefersReducedMotion ? false : { height: 0, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#E3EDF5] px-5 py-4 text-sm leading-relaxed text-[#536273] sm:px-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </section>
  );
}
