"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Info, Maximize2, ShieldCheck, X } from "lucide-react";
import {
  PAYMENT_ACCOUNTS,
  PaymentAccount,
  buildWhatsAppUrl,
  formatWhatsAppMessage,
} from "@/data/siteConfig";
import { WhatsAppLogo } from "./BrandIcons";
import { GlassCard } from "./GlassCard";
import { Reveal } from "./Reveal";

export function PaymentSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeQr, setActiveQr] = useState<PaymentAccount | null>(null);

  const handleCopy = (id: string, value: string) => {
    const done = () => {
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    };

    const fallback = () => {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore
      }
      textarea.remove();
      done();
    };

    try {
      navigator.clipboard.writeText(value).then(done, fallback);
    } catch {
      fallback();
    }
  };

  return (
    <>
      <section className="section theme-dark" id="payment">
        <div className="container">
          <Reveal className="section-header" direction="left">
            <div className="eyebrow">
              <span className="eyebrow-bar" />
              Verified Payments
            </div>
            <h2 className="section-title">
              Simple, Direct{" "}
              <span className="serif-italic">Payment Methods.</span>
            </h2>
            <p className="section-desc">
              All official payments go exclusively to our verified accounts under Syed Muhammad
              Ahsan. Copy an account number or tap any QR code to enlarge for quick scanning.
            </p>
          </Reveal>

          <div className="payment-grid">
            {PAYMENT_ACCOUNTS.map((acc, idx) => {
              const isCopied = copiedId === acc.id;
              return (
                <Reveal key={acc.id} delay={idx * 0.07}>
                  <GlassCard variant="dark" tilt className="payment-card payment-card-dark">
                    {/* Sleek Dark Fintech Virtual Card Header */}
                    <div className="pay-virtual-card">
                      <div className="pay-vc-top">
                        <div className="pay-vc-brand">
                          <img
                            src={acc.logo}
                            alt={acc.logoAlt}
                            width={38}
                            height={38}
                            loading="lazy"
                          />
                          <div>
                            <h3>{acc.name}</h3>
                            <span>{acc.numberLabel}</span>
                          </div>
                        </div>
                        <span className="pay-vc-verified" title="Verified account">
                          <ShieldCheck size={14} />
                        </span>
                      </div>

                      <div className="pay-vc-number mono">{acc.number}</div>

                      <div className="pay-vc-bottom">
                        <div>
                          <small>Account Title</small>
                          <strong>{acc.accountTitle}</strong>
                        </div>
                        <button
                          type="button"
                          className={`pay-vc-copy${isCopied ? " copied" : ""}`}
                          onClick={() => handleCopy(acc.id, acc.number)}
                        >
                          {isCopied ? <Check size={13} /> : <Copy size={13} />}
                          {isCopied ? "Copied" : "Copy"}
                        </button>
                      </div>
                    </div>

                    {/* Elevated QR Podium */}
                    <div className="pay-qr-area">
                      <div className="qr-scanner-box">
                        <span className="qr-corner tl" aria-hidden="true" />
                        <span className="qr-corner tr" aria-hidden="true" />
                        <span className="qr-corner bl" aria-hidden="true" />
                        <span className="qr-corner br" aria-hidden="true" />
                        <button
                          type="button"
                          className="qr-trigger"
                          onClick={() => setActiveQr(acc)}
                          aria-label={`Enlarge ${acc.name} QR code`}
                        >
                          <img src={acc.qr} alt={acc.qrAlt} loading="lazy" />
                        </button>
                      </div>

                      <div className="qr-zoom-hint">
                        <Maximize2 size={12} />
                        Tap QR to Enlarge
                      </div>
                      <p className="qr-caption">{acc.qrHint}</p>
                    </div>
                  </GlassCard>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.14}>
            <div className="payment-banners">
              <div className="unavailable-banner-dark">
                <span className="unavailable-badge-dark">Unavailable</span>
                <div>
                  <strong style={{ display: "block", color: "#f5f4f0", fontSize: "14.5px" }}>
                    JazzCash Not Accepted
                  </strong>
                  <span style={{ fontSize: "13px", color: "#9e9da6" }}>
                    JazzCash transfers are currently unavailable. Please use Easypaisa, SadaPay, or
                    Standard Chartered Bank.
                  </span>
                </div>
              </div>

              <div className="receipt-banner-dark">
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <Info size={19} color="#ff4d1c" style={{ flex: "none", marginTop: "3px" }} />
                  <div>
                    <strong>Important: Share Your Receipt Screenshot</strong>
                    <p>
                      Orders begin immediately once your payment screenshot is received on
                      WhatsApp.
                    </p>
                  </div>
                </div>
                <a
                  className="btn btn-wa-hover btn-sm"
                  href={buildWhatsAppUrl(formatWhatsAppMessage("screenshot"))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppLogo size={16} />
                  Send Receipt
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* QR Code Lightbox */}
      <AnimatePresence>
        {activeQr && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveQr(null);
            }}
          >
            <motion.div
              className="modal-card"
              style={{ textAlign: "center", maxWidth: "380px" }}
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 14 }}
              transition={{ duration: 0.22 }}
              role="dialog"
              aria-modal="true"
              aria-label={`${activeQr.name} QR Code`}
            >
              <div className="modal-head">
                <h3>{activeQr.name} QR</h3>
                <button
                  type="button"
                  className="icon-close-btn"
                  aria-label="Close QR viewer"
                  onClick={() => setActiveQr(null)}
                >
                  <X size={17} />
                </button>
              </div>
              <div
                style={{
                  background: "#fff",
                  padding: "16px",
                  borderRadius: "18px",
                  marginBottom: "14px",
                }}
              >
                <img
                  src={activeQr.qr}
                  alt={activeQr.qrAlt}
                  style={{ width: "100%", height: "auto", maxHeight: "280px", objectFit: "contain" }}
                />
              </div>
              <div className="mono" style={{ fontSize: "18px", fontWeight: 700, color: "#f5f4f0" }}>
                {activeQr.number}
              </div>
              <p style={{ fontSize: "13px", color: "#9e9da6", marginTop: "6px" }}>
                {activeQr.accountTitle} &middot; {activeQr.qrHint}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
