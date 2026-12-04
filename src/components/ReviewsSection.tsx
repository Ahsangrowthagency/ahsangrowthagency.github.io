"use client";

import { ArrowUpRight, Star } from "lucide-react";
import { SEED_REVIEWS, SITE_CONFIG } from "@/data/siteConfig";
import { FacebookLogo } from "./BrandIcons";
import { GlassCard } from "./GlassCard";
import { Reveal } from "./Reveal";

export function ReviewsSection() {
  const reviews = SEED_REVIEWS;

  const averageRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.s, 0) / reviews.length).toFixed(1)
    : "5.0";

  return (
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

        <div className="reviews-grid">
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
  );
}
