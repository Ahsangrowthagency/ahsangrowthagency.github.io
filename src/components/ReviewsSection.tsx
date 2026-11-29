"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageSquarePlus, Star, X } from "lucide-react";
import {
  REVIEW_SERVICES,
  ReviewItem,
  SEED_REVIEWS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/siteConfig";
import { FacebookLogo } from "./BrandIcons";
import { GlassCard } from "./GlassCard";
import { Reveal } from "./Reveal";

const FIRESTORE_URL = SITE_CONFIG.firebaseProject
  ? `https://firestore.googleapis.com/v1/projects/${SITE_CONFIG.firebaseProject}/databases/(default)/documents/reviews`
  : "";

export function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>(SEED_REVIEWS);
  const [modalOpen, setModalOpen] = useState(false);
  const [stars, setStars] = useState(5);
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [reviewText, setReviewText] = useState("");
  const revsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!FIRESTORE_URL || !SITE_CONFIG.firebaseApiKey) return;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);

    fetch(`${FIRESTORE_URL}?pageSize=300&key=${SITE_CONFIG.firebaseApiKey}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        clearTimeout(timer);
        if (!data || !Array.isArray(data.documents)) return;

        const cloudList: ReviewItem[] = data.documents
          .filter((doc: { name?: string }) => !doc.name?.endsWith("/VeEjqdUbDHIgxux8XjDs"))
          .map(
            (doc: {
              fields?: Record<string, { stringValue?: string; integerValue?: string }>;
            }) => {
              const fields = doc.fields || {};
              const getVal = (k: string) =>
                fields[k] ? fields[k].stringValue ?? fields[k].integerValue ?? "" : "";
              const parsedStars = parseInt(getVal("s"), 10);
              return {
                n: String(getVal("n") || "Client"),
                t: String(getVal("t")).trim(),
                s: parsedStars >= 1 && parsedStars <= 5 ? parsedStars : 5,
                v: String(getVal("v") || ""),
                ts: parseInt(getVal("ts"), 10) || 0,
              };
            }
          )
          .filter((r: ReviewItem) => r.t.length >= 10);

        cloudList.sort((a, b) => (a.ts || 0) - (b.ts || 0));
        setReviews([...SEED_REVIEWS, ...cloudList]);
      })
      .catch(() => {});

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const averageRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.s, 0) / reviews.length).toFixed(1)
    : "5.0";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanText = reviewText.trim().slice(0, 400);
    if (!cleanText) return;

    const cleanName = (name.trim() || "Client").slice(0, 40);
    setModalOpen(false);
    setReviewText("");
    setName("");
    setService("");

    const waFallback = () =>
      window.open(
        buildWhatsAppUrl(
          `Client Review (${stars}/5 stars) from ${cleanName}${service ? ` [${service}]` : ""}: ${cleanText}`
        ),
        "_blank",
        "noopener,noreferrer"
      );

    if (!FIRESTORE_URL || !SITE_CONFIG.firebaseApiKey) {
      waFallback();
      return;
    }

    const ts = Date.now();
    const newReview: ReviewItem = {
      n: cleanName,
      t: cleanText,
      s: stars,
      v: service || undefined,
      ts,
    };

    setReviews((prev) => [...prev, newReview]);

    const fields: Record<string, { stringValue?: string; integerValue?: string }> = {
      n: { stringValue: cleanName },
      t: { stringValue: cleanText },
      s: { integerValue: String(stars) },
      ts: { integerValue: String(ts) },
    };
    if (service) {
      fields.v = { stringValue: service };
    }

    fetch(`${FIRESTORE_URL}?key=${SITE_CONFIG.firebaseApiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to post review");
      })
      .catch(waFallback);

    setTimeout(() => {
      revsRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 120);
  };

  return (
    <>
      <section className="section theme-dark" id="reviews">
        <div className="container">
          <div className="reviews-topbar">
            <Reveal className="section-header" direction="left">
              <div className="eyebrow">
                <span className="eyebrow-bar" />
                Client Proof
              </div>
              <h2 className="section-title">
                Trusted by{" "}
                <span className="serif-italic">Creators &amp; Founders.</span>
              </h2>
              <div className="rating-summary-dark">
                <span className="rating-stars" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={14} fill="#eab308" color="#eab308" />
                  ))}
                </span>
                <strong style={{ color: "#ffffff" }}>{averageRating} / 5.0</strong>
                <span>&middot; {reviews.length} Verified Reviews</span>
              </div>
            </Reveal>

            <div className="reviews-actions">
              <button
                type="button"
                className="btn btn-ivory btn-sm"
                onClick={() => setModalOpen(true)}
              >
                <MessageSquarePlus size={15} />
                Leave a Review
              </button>
              <a
                className="btn btn-fb-hover btn-sm"
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookLogo size={17} />
                Facebook Reviews
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="reviews-grid" ref={revsRef}>
            {reviews.map((r, idx) => (
              <Reveal key={`${r.n}-${r.ts || idx}`} delay={Math.min(idx * 0.045, 0.25)}>
                <GlassCard variant="dark" tilt className="review-card review-card-dark">
                  <span className="review-quote-mark" aria-hidden="true">
                    &ldquo;
                  </span>

                  <div className="review-card-top">
                    <div className="rating-stars" aria-label={`${r.s} out of 5 stars`}>
                      {Array.from({ length: r.s }).map((_, sIdx) => (
                        <Star key={sIdx} size={14} fill="#eab308" color="#eab308" />
                      ))}
                    </div>
                    {r.v && <span className="review-service-pill-dark">{r.v}</span>}
                  </div>

                  <p className="review-quote-dark">{r.t}</p>

                  <div className="review-author-dark">
                    <div className="review-avatar-dark" aria-hidden="true">
                      {r.n.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="review-author-name">{r.n}</div>
                      <div className="review-author-meta">Verified Client</div>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="reviewModalTitle"
            >
              <div className="modal-head">
                <h3 id="reviewModalTitle">Share Your Experience</h3>
                <button
                  type="button"
                  className="icon-close-btn"
                  aria-label="Close modal"
                  onClick={() => setModalOpen(false)}
                >
                  <X size={17} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="star-picker" role="radiogroup" aria-label="Rating">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`star-btn${num <= stars ? " active" : ""}`}
                      aria-label={`${num} stars`}
                      onClick={() => setStars(num)}
                    >
                      <Star
                        size={26}
                        fill={num <= stars ? "#eab308" : "none"}
                        color={num <= stars ? "#eab308" : "currentColor"}
                      />
                    </button>
                  ))}
                </div>

                <div className="field">
                  <label htmlFor="rn">Your Name</label>
                  <input
                    id="rn"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="rsv">Service Used (Optional)</label>
                  <select
                    id="rsv"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option value="">Select a service</option>
                    {REVIEW_SERVICES.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="rt">Your Review *</label>
                  <textarea
                    id="rt"
                    rows={3}
                    minLength={10}
                    placeholder="Tell others about your experience with Ahsan Growth Agency (min. 10 characters)"
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    required
                  />
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={() => setModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-accent">
                    Submit Review
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
