"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  Code2,
  Mail,
  MapPin,
  Megaphone,
  PhoneCall,
  Star,
  TrendingUp,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import { Reveal } from "./Reveal";
import { Spring3DCard } from "./Spring3DCard";

const TEAM_DIVISIONS = [
  {
    index: "01",
    name: "Social Media Growth Team",
    description:
      "Dedicated platform specialists scaling YouTube watch time and monetization, TikTok reach, Instagram authority, and Facebook communities.",
    tags: ["YouTube", "TikTok", "Instagram", "Facebook"],
    Icon: TrendingUp,
  },
  {
    index: "02",
    name: "Paid Media & Promotion Team",
    description:
      "Performance strategists running Meta Ads and targeted brand promotion campaigns engineered for visibility, leads, and measurable ROI.",
    tags: ["Meta Ads", "Brand Promotion", "Targeting"],
    Icon: Megaphone,
  },
  {
    index: "03",
    name: "Web & Career Studio Team",
    description:
      "Experienced web developers and professional CV writers crafting responsive business websites, portfolios, and ATS-ready executive resumes.",
    tags: ["Web Development", "Executive CVs", "Cover Letters"],
    Icon: Code2,
  },
];

export function OwnerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const portraitScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.07, 1.0, 1.04]);

  return (
    <section className="section theme-light" id="owner" ref={sectionRef}>
      <div className="container">
        <Reveal className="section-header" direction="left">
          <div className="eyebrow">
            <span className="eyebrow-bar" />
            Leadership &amp; Teams
          </div>
          <h2 className="section-title">
            Direct <span className="serif-italic">Founder Accountability.</span>
          </h2>
          <p className="section-desc">
            No anonymous account managers — every campaign, website, and career asset is executed
            by our specialist teams under direct founder oversight.
          </p>
        </Reveal>

        {/* Top Editorial Magazine Spread */}
        <div className="founder-editorial-grid">
          {/* Left Sculpted 3D Portrait Frame */}
          <Reveal direction="left">
            <Spring3DCard className="founder-photo-card" maxTilt={9} glare={false}>
              <div className="founder-photo-clip">
                <motion.img
                  src="/images/owner.jpg"
                  alt={SITE_CONFIG.ownerName}
                  loading="lazy"
                  style={{ scale: portraitScale }}
                />
                <div className="founder-photo-scrim" aria-hidden="true" />
              </div>

              {/* Floating 3D Frosted Glass Identity Plaque */}
              <div className="founder-id-plaque">
                <div className="founder-plaque-top">
                  <span className="founder-plaque-role">{SITE_CONFIG.ownerRole}</span>
                  <span className="founder-plaque-rating mono">
                    <Star size={11} fill="#eab308" color="#eab308" />
                    5.0
                  </span>
                </div>
                <h3>{SITE_CONFIG.ownerName}</h3>
                <div className="founder-plaque-meta">
                  <span>
                    <MapPin size={13} color="#ff4d1c" />
                    {SITE_CONFIG.location}
                  </span>
                  <span className="founder-plaque-verified">
                    <BadgeCheck size={13} color="#ff4d1c" />
                    Verified Founder
                  </span>
                </div>
              </div>
            </Spring3DCard>
          </Reveal>

          {/* Right Open Editorial Story & Proof */}
          <Reveal delay={0.08} direction="right" className="founder-story">
            <blockquote className="founder-editorial-quote serif-italic">
              &ldquo;My goal is simple — help every creator and business grow with honesty,
              transparency, and results they can trust.&rdquo;
            </blockquote>

            <div className="founder-story-copy">
              <p>
                Based in {SITE_CONFIG.location}, <strong>{SITE_CONFIG.brandName}</strong> operates
                as a dedicated full-stack digital studio backed by specialized in-house teams across
                every service we offer.
              </p>
              <p>
                Every project is handled by dedicated specialists under my personal leadership,
                combining agency-grade execution with 24/7 direct founder accountability.
              </p>
            </div>

            {/* Clean Hairline Metrics */}
            <div className="founder-metrics-row">
              <div className="founder-metric">
                <strong>
                  24<span className="founder-metric-accent">/7</span>
                </strong>
                <span>Direct Founder Line</span>
              </div>
              <div className="founder-metric">
                <strong>
                  100<span className="founder-metric-accent">%</span>
                </strong>
                <span>Zero-Password Policy</span>
              </div>
              <div className="founder-metric">
                <strong>
                  0<span className="founder-metric-accent">3</span>
                </strong>
                <span>In-House Specialist Teams</span>
              </div>
            </div>

            {/* Clean Elevated Direct Contact Tiles */}
            <div className="founder-contact-row">
              <a className="founder-contact-card" href={SITE_CONFIG.phoneHref}>
                <span className="founder-contact-icon">
                  <PhoneCall size={16} />
                </span>
                <div className="founder-contact-text">
                  <small>Phone / WhatsApp</small>
                  <strong className="mono">{SITE_CONFIG.phoneDisplay}</strong>
                </div>
                <ArrowUpRight size={15} className="founder-contact-arrow" />
              </a>

              <a className="founder-contact-card" href={`mailto:${SITE_CONFIG.email}`}>
                <span className="founder-contact-icon">
                  <Mail size={16} />
                </span>
                <div className="founder-contact-text">
                  <small>Direct Email</small>
                  <strong>{SITE_CONFIG.email}</strong>
                </div>
                <ArrowUpRight size={15} className="founder-contact-arrow" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Bottom Architectural Team Divisions Strip */}
        <Reveal delay={0.12} className="teams-block">
          <div className="teams-header">
            <span className="teams-label mono">In-House Agency Divisions</span>
            <span className="teams-divider" aria-hidden="true" />
            <span className="teams-count mono">03 Specialist Teams</span>
          </div>

          <div className="teams-grid">
            {TEAM_DIVISIONS.map((team, idx) => {
              const Icon = team.Icon;
              return (
                <Reveal key={team.index} delay={idx * 0.06}>
                  <Spring3DCard
                    stageClassName="team-3d-stage"
                    className="team-division-card"
                    maxTilt={10}
                  >
                    <div className="team-card-top">
                      <span className="team-card-icon">
                        <Icon size={18} />
                      </span>
                      <span className="team-card-index mono">{team.index}</span>
                    </div>

                    <h3>{team.name}</h3>
                    <p>{team.description}</p>

                    <div className="team-card-tags">
                      {team.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </Spring3DCard>
                </Reveal>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
