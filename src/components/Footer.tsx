"use client";

import { Mail, MapPin, PhoneCall } from "lucide-react";
import {
  SERVICE_DEFINITIONS,
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatWhatsAppMessage,
} from "@/data/siteConfig";
import { FacebookLogo, WhatsAppLogo } from "./BrandIcons";

interface FooterProps {
  onPickService: (platformName: string) => void;
}

export function Footer({ onPickService }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        {/* Top Editorial Footer Header */}
        <div className="footer-top-bar">
          <div className="footer-brand-block">
            <a className="brand" href="#home">
              <img
                src="/images/logo.png"
                alt="Ahsan Growth Agency logo"
                className="brand-logo-mark brand-logo-lg"
              />
              <span className="brand-text">
                <strong>Ahsan Growth</strong> Agency
              </span>
            </a>
            <p className="footer-desc">
              Independent digital marketing &amp; creative growth studio in Lahore, Pakistan.
              Scaling YouTube, TikTok, Instagram, Facebook, custom websites, and executive career
              documents with 24/7 direct support.
            </p>
            <div className="footer-status-row">
              <span className="footer-status-chip">
                <MapPin size={13} color="#ff4d1c" />
                {SITE_CONFIG.location}
              </span>
            </div>
          </div>

          {/* Clean Minimal Social Icons (Green WhatsApp & Blue Facebook) */}
          <div className="footer-social-icons">
            <a
              className="footer-brand-circle wa"
              href={buildWhatsAppUrl(formatWhatsAppMessage("hello"))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp 24/7"
            >
              <WhatsAppLogo size={24} />
            </a>

            <a
              className="footer-brand-circle fb"
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Official Facebook Page"
            >
              <FacebookLogo size={48} />
            </a>
          </div>
        </div>

        {/* 4-Column Structured Footer Links */}
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {SERVICE_DEFINITIONS.map((svc) => (
                <li key={svc.key}>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => onPickService(svc.name)}
                  >
                    {svc.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><a href="#services">All Capabilities</a></li>
              <li><a href="#showcase">Campaign Results</a></li>
              <li><a href="#owner">Meet the Founder</a></li>
              <li><a href="#reviews">Client Reviews</a></li>
              <li><a href="#orderform">Order Builder</a></li>
              <li><a href="#payment">Payment Methods</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Trust &amp; Help</h4>
            <ul>
              <li><a href="#faq">Frequently Asked Questions</a></li>
              <li><a href="#terms">Terms &amp; Transparency</a></li>
              <li><a href="#contact">24/7 Support Desk</a></li>
              <li><a href="#payment">Verified QR Accounts</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Direct Contact</h4>
            <ul>
              <li>
                <a href={SITE_CONFIG.phoneHref}>
                  <PhoneCall size={14} />
                  <span className="mono">{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`}>
                  <Mail size={14} />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  className="footer-link-wa"
                  href={buildWhatsAppUrl(formatWhatsAppMessage("order"))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppLogo size={15} />
                  <span>Start Order on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  className="footer-link-fb"
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FacebookLogo size={15} />
                  <span>Follow on Facebook</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="footer-bottom">
          <span>&copy; 2026 {SITE_CONFIG.brandName}. All rights reserved.</span>
          <div className="footer-bottom-right">
            <span>Managed by {SITE_CONFIG.ownerName}</span>
            <span>&middot;</span>
            <span>Available 24/7</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
