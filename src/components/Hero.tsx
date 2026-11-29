"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, PhoneCall, Star } from "lucide-react";
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatWhatsAppMessage,
} from "@/data/siteConfig";
import { WhatsAppLogo } from "./BrandIcons";
import { HeroBackdropReel } from "./HeroBackdropReel";
import { Marketing3DHero } from "./Marketing3DHero";
import { AnimatedCounter } from "./AnimatedCounter";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  return (
    <section className="hero-section" id="home" ref={heroRef}>
      <HeroBackdropReel parallaxY={bgY} />
      <div className="container hero-layout">
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow" style={{ marginBottom: 20 }}>
            <span className="eyebrow-bar" />
            Digital Growth Agency &middot; Lahore, Pakistan
          </div>

          <h1 className="hero-title">
            Scale Your Brand{" "}
            <span className="serif-italic">Beyond Noise.</span>
          </h1>

          <p className="hero-lead">
            Ahsan Growth Agency helps creators, entrepreneurs, and businesses grow across
            YouTube, TikTok, Instagram, and Facebook — alongside custom websites and career
            documents, backed by direct 24/7 WhatsApp support.
          </p>

          <div className="hero-actions">
            <a className="btn btn-accent" href="#orderform">
              Start an Order
              <ArrowRight size={16} />
            </a>

            <a
              className="btn btn-wa-hover"
              href={buildWhatsAppUrl(formatWhatsAppMessage("rates"))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppLogo size={17} />
              Ask Rates on WhatsApp
            </a>

            <a className="btn btn-outline-dark" href={SITE_CONFIG.phoneHref}>
              <PhoneCall size={15} />
              Call Directly
            </a>
          </div>

          <div className="hero-stats-row">
            <div>
              <div className="hero-stat-num">24/7</div>
              <div className="hero-stat-label">Direct WhatsApp</div>
            </div>
            <div>
              <div className="hero-stat-num">
                0<AnimatedCounter target={6} durationMs={800} />
              </div>
              <div className="hero-stat-label">Core Verticals</div>
            </div>
            <div>
              <div className="hero-stat-num">
                <AnimatedCounter target={5} decimals={1} durationMs={900} />
                <Star size={18} fill="#eab308" color="#eab308" />
              </div>
              <div className="hero-stat-label">Verified Clients</div>
            </div>
          </div>
        </motion.div>

        {/* Interactive 3D Layered Marketing Analytics Dashboard */}
        <motion.div
          style={{ y: stageY }}
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <Marketing3DHero />
        </motion.div>
      </div>
    </section>
  );
}
