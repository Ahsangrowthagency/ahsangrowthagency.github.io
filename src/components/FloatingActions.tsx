"use client";

import { MessageSquare, PhoneCall } from "lucide-react";
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatWhatsAppMessage,
} from "@/data/siteConfig";
import { WhatsAppLogo } from "./BrandIcons";

interface FloatingActionsProps {
  onOpenChat: () => void;
}

export function FloatingActions({ onOpenChat }: FloatingActionsProps) {
  return (
    <div className="fab-dock" aria-label="Quick contact actions">
      <button
        type="button"
        className="fab-btn primary"
        aria-label="Open Live Assistant"
        title="Live Assistant"
        onClick={onOpenChat}
      >
        <MessageSquare size={19} />
        <span>Assistant</span>
      </button>

      <a
        className="fab-btn"
        href={SITE_CONFIG.phoneHref}
        aria-label="Call Now"
        title="Call Now"
      >
        <PhoneCall size={19} />
        <span>Call</span>
      </a>

      <a
        className="fab-btn wa-hover"
        href={buildWhatsAppUrl(formatWhatsAppMessage("hello"))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
      >
        <WhatsAppLogo size={20} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
