"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown, FileCheck2, ShieldCheck } from "lucide-react";
import { FAQ_ITEMS, TERMS_POINTS, TRUST_POINTS } from "@/data/siteConfig";
import { GlassCard } from "./GlassCard";
import { Reveal } from "./Reveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section theme-stone" id="faq">
      <div className="container">
        <Reveal className="section-header" direction="left">
          <div className="eyebrow">
            <span className="eyebrow-bar" />
            Clarity &amp; Trust
          </div>
          <h2 className="section-title">
            Frequently Asked{" "}
            <span className="serif-italic">Questions.</span>
          </h2>
          <p className="section-desc">
            Transparent answers on ordering, delivery timelines, account security, and direct
            support before getting started.
          </p>
        </Reveal>

        <div className="faq-layout">
          <Reveal delay={0.05} direction="left" className="trust-stack">
            <GlassCard variant="light" className="info-panel info-panel-light">
              <h3>
                <ShieldCheck size={20} color="#ff4d1c" />
                Your Peace of Mind
              </h3>
              <ul className="check-list">
                {TRUST_POINTS.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard variant="light" className="info-panel info-panel-light" id="terms">
              <h3>
                <FileCheck2 size={20} color="#111113" />
                Terms &amp; Transparency
              </h3>
              <ul className="terms-list">
                {TERMS_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.1} direction="right">
            <div className="accordion-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div className={`accordion-item${isOpen ? " open" : ""}`} key={item.question}>
                    <button
                      type="button"
                      className="accordion-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown size={18} className="accordion-chevron" />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: "hidden" }}
                        >
                          <div className="accordion-body">{item.answer}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
