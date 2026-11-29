"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Code2, FileText } from "lucide-react";
import {
  PlatformKey,
  SERVICE_DEFINITIONS,
  ServiceCategory,
} from "@/data/siteConfig";
import {
  FacebookLogo,
  InstagramLogo,
  TikTokLogo,
  YouTubeLogo,
} from "./BrandIcons";
import { GlassCard } from "./GlassCard";
import { Reveal } from "./Reveal";

interface ServicesSectionProps {
  onPickService: (platformName: string, serviceName?: string) => void;
}

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "social", label: "Social Media" },
  { id: "digital", label: "Web & Career" },
];

const PLATFORM_META: Record<PlatformKey, { icon: React.ReactNode; accent: string }> = {
  yt: { icon: <YouTubeLogo size={26} />, accent: "#dc2626" },
  tt: { icon: <TikTokLogo size={26} />, accent: "#111113" },
  ig2: { icon: <InstagramLogo size={26} />, accent: "#d62976" },
  fb: { icon: <FacebookLogo size={26} />, accent: "#1877f2" },
  web: { icon: <Code2 size={24} color="#111113" strokeWidth={2.2} />, accent: "#111113" },
  cvs: { icon: <FileText size={24} color="#ff4d1c" strokeWidth={2.2} />, accent: "#ff4d1c" },
};

export function ServicesSection({ onPickService }: ServicesSectionProps) {
  const [filter, setFilter] = useState<ServiceCategory>("all");

  const visibleServices =
    filter === "all"
      ? SERVICE_DEFINITIONS
      : SERVICE_DEFINITIONS.filter((s) => s.category === filter);

  return (
    <section className="section theme-light" id="services">
      <div className="container">
        <div className="services-topbar">
          <Reveal className="section-header" direction="left">
            <div className="eyebrow">
              <span className="eyebrow-bar" />
              Capabilities
            </div>
            <h2 className="section-title">
              Six Verticals Built For{" "}
              <span className="serif-italic">Measurable Scale.</span>
            </h2>
            <p className="section-desc">
              Select any deliverable to auto-fill your custom order brief instantly, or reach out
              directly on WhatsApp for tailored agency packages.
            </p>
          </Reveal>

          <div className="filter-tabs-light" role="tablist" aria-label="Filter services">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={filter === opt.id}
                className={`filter-tab-light${filter === opt.id ? " active" : ""}`}
                onClick={() => setFilter(opt.id)}
              >
                {filter === opt.id && (
                  <motion.span
                    layoutId="activeServiceFilter"
                    className="filter-tab-pill-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="services-grid">
          <AnimatePresence mode="popLayout">
            {visibleServices.map((card, index) => {
              const meta = PLATFORM_META[card.key];
              return (
                <motion.div
                  key={card.key}
                  layout
                  initial={{ opacity: 0, y: 26, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.48,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ display: "flex" }}
                >
                  <GlassCard variant="light" tilt className="service-card">
                    <div
                      className="service-accent-line"
                      style={{ background: meta.accent }}
                      aria-hidden="true"
                    />

                    <div className="service-card-top">
                      <span className="service-index">
                        0{index + 1} &middot;{" "}
                        {card.category === "social" ? "Social Growth" : "Digital Studio"}
                      </span>
                      <span className="service-count-light">{card.items.length} services</span>
                    </div>

                    <div className="service-card-body">
                      <div className="service-card-brand">
                        <div className="service-icon-light">{meta.icon}</div>
                        <div>
                          <h3 className="service-card-title">{card.name}</h3>
                        </div>
                      </div>

                      <p className="service-card-tagline">{card.tagline}</p>

                      <ul className="service-list-light">
                        {card.items.map((service) => (
                          <li key={service}>
                            <span className="service-item-label">
                              <Check size={13} className="service-item-check" />
                              {service}
                            </span>
                            <button
                              type="button"
                              className="service-pick-light"
                              onClick={() => onPickService(card.name, service)}
                            >
                              Select
                              <ArrowRight size={11} />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="service-card-footer">
                      <button
                        type="button"
                        className="btn btn-ink btn-full service-cta-btn"
                        onClick={() => onPickService(card.name)}
                      >
                        {card.ctaLabel}
                        <ArrowRight size={15} className="cta-arrow-shift" />
                      </button>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
