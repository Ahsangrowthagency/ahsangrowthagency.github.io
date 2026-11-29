"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, Lock, ShieldCheck } from "lucide-react";
import {
  FORM_LABELS,
  ORDER_STEPS,
  PLATFORM_NAMES,
  PLATFORM_NAME_TO_KEY,
  SERVICES,
  buildWhatsAppUrl,
} from "@/data/siteConfig";
import { WhatsAppLogo } from "./BrandIcons";
import { GlassCard } from "./GlassCard";
import { Reveal } from "./Reveal";

interface OrderFormProps {
  selectedPlatform: string;
  selectedService: string;
  onPlatformChange: (platform: string) => void;
  onServiceChange: (service: string) => void;
}

export function OrderForm({
  selectedPlatform,
  selectedService,
  onPlatformChange,
  onServiceChange,
}: OrderFormProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const platformKey = PLATFORM_NAME_TO_KEY[selectedPlatform];
  const serviceOptions = platformKey ? SERVICES[platformKey] : [];

  const [qtyLabel, qtyPh, linkLabel, linkPh] = (platformKey && FORM_LABELS[platformKey]) || [
    "Target Quantity",
    "e.g., 1,000 or 4,000 Watch Hours",
    "Channel / Account Link or Username",
    "https://... or @username",
  ];

  useEffect(() => {
    if (error && selectedPlatform && selectedService && link.trim()) {
      setError("");
    }
  }, [error, selectedPlatform, selectedService, link]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlatform || !selectedService || !link.trim()) {
      setError("Please select a platform, choose a service, and provide your link or details.");
      return;
    }

    setError("");
    const msg =
      "Hello Ahsan Growth Agency, I would like to place an order:\n\n" +
      `Name: ${name.trim() || "Not provided"}\n` +
      `Platform: ${selectedPlatform}\n` +
      `Service: ${selectedService}\n` +
      `Quantity / Scope: ${quantity.trim() || "To be discussed"}\n` +
      `Link / Details: ${link.trim()}\n` +
      `Notes: ${note.trim() || "None"}\n\n` +
      "Please share the pricing so I can complete payment and send the receipt screenshot.";

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section theme-light" id="orderform">
      <div className="container">
        <Reveal className="section-header" direction="left">
          <div className="eyebrow">
            <span className="eyebrow-bar" />
            Order Builder
          </div>
          <h2 className="section-title">
            Start Your Order in{" "}
            <span className="serif-italic">Under a Minute.</span>
          </h2>
          <p className="section-desc">
            Fill out your project brief below and your formatted order summary opens straight
            inside WhatsApp for instant pricing and launch.
          </p>
        </Reveal>

        <div className="order-layout">
          <Reveal delay={0.05} direction="left">
            <div className="steps-timeline">
              {ORDER_STEPS.map((item) => (
                <GlassCard key={item.step} variant="light" className="step-card">
                  <div className="step-num">{item.step}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </GlassCard>
              ))}
            </div>

            <div className="security-callout">
              <ShieldCheck size={22} />
              <div>
                <strong>100% Zero-Password Guarantee</strong>
                <p>
                  Never share your account password with anyone. We only require your public link
                  or username to deliver every growth service safely.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} direction="right">
            <GlassCard variant="light" className="form-card form-card-light">
              <form onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="fn">Your Name</label>
                  <input
                    id="fn"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="fp">Platform / Category *</label>
                    <select
                      id="fp"
                      value={selectedPlatform}
                      onChange={(e) => {
                        onPlatformChange(e.target.value);
                        onServiceChange("");
                      }}
                    >
                      <option value="">Select platform</option>
                      {Object.values(PLATFORM_NAMES).map((pName) => (
                        <option key={pName} value={pName}>
                          {pName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="fs">Service *</label>
                    <select
                      id="fs"
                      value={selectedService}
                      onChange={(e) => onServiceChange(e.target.value)}
                    >
                      <option value="">
                        {platformKey ? "Select a service" : "Choose a platform first"}
                      </option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="fq">{qtyLabel}</label>
                  <input
                    id="fq"
                    placeholder={qtyPh}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="fl">{linkLabel} *</label>
                  <input
                    id="fl"
                    placeholder={linkPh}
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="fnote">Additional Notes (Optional)</label>
                  <textarea
                    id="fnote"
                    rows={3}
                    placeholder="Share any timeline preferences, reference links, or special instructions"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="form-error"
                      role="alert"
                    >
                      <AlertCircle size={16} />
                      <span>{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button type="submit" className="btn btn-wa-hover btn-full">
                  <WhatsAppLogo size={17} />
                  Send Order on WhatsApp
                  <ArrowUpRight size={16} />
                </button>

                <div className="form-footnote">
                  <Lock size={13} />
                  <span>Private &amp; direct — opens pre-filled in your WhatsApp chat.</span>
                </div>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
