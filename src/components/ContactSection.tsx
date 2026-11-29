"use client";

import { ArrowUpRight, Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatWhatsAppMessage,
} from "@/data/siteConfig";
import { FacebookLogo, WhatsAppLogo } from "./BrandIcons";
import { GlassCard } from "./GlassCard";
import { Reveal } from "./Reveal";

export function ContactSection() {
  return (
    <section className="section theme-dark" id="contact">
      <div className="container">
        <Reveal className="section-header" direction="left">
          <div className="eyebrow">
            <span className="eyebrow-bar" />
            Direct Access
          </div>
          <h2 className="section-title">
            Available{" "}
            <span className="serif-italic">24/7 Every Day.</span>
          </h2>
          <p className="section-desc">
            Reach out via WhatsApp, phone, Facebook, or email anytime. Our team responds rapidly
            with clear pricing and timelines.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="contact-grid">
            <a
              href={buildWhatsAppUrl(formatWhatsAppMessage("hello"))}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "block" }}
            >
              <GlassCard variant="dark" tilt className="contact-card">
                <div className="contact-card-left">
                  <div className="contact-icon accent">
                    <WhatsAppLogo size={21} />
                  </div>
                  <div>
                    <small>WhatsApp (Fastest)</small>
                    <strong className="mono">{SITE_CONFIG.phoneDisplay}</strong>
                  </div>
                </div>
                <ArrowUpRight size={17} className="contact-arrow" />
              </GlassCard>
            </a>

            <a href={SITE_CONFIG.phoneHref} style={{ display: "block" }}>
              <GlassCard variant="dark" tilt className="contact-card">
                <div className="contact-card-left">
                  <div className="contact-icon">
                    <PhoneCall size={20} />
                  </div>
                  <div>
                    <small>Direct Phone</small>
                    <strong className="mono">{SITE_CONFIG.phoneDisplay}</strong>
                  </div>
                </div>
                <ArrowUpRight size={17} className="contact-arrow" />
              </GlassCard>
            </a>

            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "block" }}
            >
              <GlassCard variant="dark" tilt className="contact-card">
                <div className="contact-card-left">
                  <div className="contact-icon">
                    <FacebookLogo size={23} />
                  </div>
                  <div>
                    <small>Facebook</small>
                    <strong>Official Facebook Page</strong>
                  </div>
                </div>
                <ArrowUpRight size={17} className="contact-arrow" />
              </GlassCard>
            </a>

            <a href={`mailto:${SITE_CONFIG.email}`} style={{ display: "block" }}>
              <GlassCard variant="dark" tilt className="contact-card">
                <div className="contact-card-left">
                  <div className="contact-icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <small>Email</small>
                    <strong>{SITE_CONFIG.email}</strong>
                  </div>
                </div>
                <ArrowUpRight size={17} className="contact-arrow" />
              </GlassCard>
            </a>

            <GlassCard variant="dark" className="contact-card">
              <div className="contact-card-left">
                <div className="contact-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <small>Headquarters</small>
                  <strong>{SITE_CONFIG.location}</strong>
                </div>
              </div>
            </GlassCard>

            <GlassCard variant="dark" className="contact-card">
              <div className="contact-card-left">
                <div className="contact-icon accent">
                  <Clock size={20} />
                </div>
                <div>
                  <small>Support Hours</small>
                  <strong>24/7, All Days</strong>
                </div>
              </div>
            </GlassCard>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="cta-band">
            <div>
              <h3>Ready to Accelerate Your Brand?</h3>
              <p>
                Message us on WhatsApp now to receive an instant quote and turnaround estimate.
              </p>
            </div>
            <div className="cta-band-actions">
              <a
                className="btn btn-wa-hover"
                href={buildWhatsAppUrl(formatWhatsAppMessage("order"))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppLogo size={17} />
                Chat on WhatsApp
                <ArrowUpRight size={16} />
              </a>
              <a
                className="btn btn-fb-hover"
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookLogo size={18} />
                Visit Facebook
              </a>
              <a className="btn btn-ink" href={SITE_CONFIG.phoneHref}>
                <PhoneCall size={15} />
                Call Now
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
