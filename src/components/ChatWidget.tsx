"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Send, X } from "lucide-react";
import {
  CHAT_PLATFORM_MAP,
  DEFAULT_QUICK_REPLIES,
  PLATFORM_QUICK,
  getChatbotAnswer,
} from "@/data/chatbotKb";
import {
  PLATFORM_NAMES,
  PlatformKey,
  SERVICES,
  buildWhatsAppUrl,
} from "@/data/siteConfig";
import { WhatsAppLogo } from "./BrandIcons";

interface ChatWidgetProps {
  open: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: number;
  sender: "bot" | "user";
  text: string;
  actionButton?: {
    label: string;
    whatsAppText: string;
  };
}

interface OrderFlowState {
  step: "p" | "s" | "q" | "l" | "n";
  data: {
    k?: PlatformKey;
    p?: string;
    s?: string;
    q?: string;
    l?: string;
    n?: string;
  };
}

export function ChatWidget({ open, onClose }: ChatWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [quickReplies, setQuickReplies] = useState<string[]>(DEFAULT_QUICK_REPLIES);
  const [input, setInput] = useState("");
  const [flow, setFlow] = useState<OrderFlowState | null>(null);
  const msgIdRef = useRef(1);
  const msgsBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          id: msgIdRef.current++,
          sender: "bot",
          text: "Hello! Welcome to Ahsan Growth Agency. I can help you explore services, answer questions, or build your order step by step.",
          actionButton: {
            label: "Chat Directly on WhatsApp",
            whatsAppText: "Hello Ahsan Growth Agency, I'm reaching out from your website live assistant.",
          },
        },
      ]);
    }
  }, [open, messages.length]);

  useEffect(() => {
    if (msgsBoxRef.current) {
      msgsBoxRef.current.scrollTop = msgsBoxRef.current.scrollHeight;
    }
  }, [messages, open]);

  const appendBot = (text: string, actionButton?: ChatMessage["actionButton"]) => {
    setMessages((prev) => [
      ...prev,
      { id: msgIdRef.current++, sender: "bot", text, actionButton },
    ]);
  };

  const handleFlowStep = (query: string, currentFlow: OrderFlowState) => {
    const lower = query.toLowerCase();
    const d = { ...currentFlow.data };

    if (/^(cancel|stop|band|nahi|no)/.test(lower)) {
      setFlow(null);
      appendBot("No problem — order canceled. Let me know if you'd like help with anything else.");
      setQuickReplies(DEFAULT_QUICK_REPLIES);
      return;
    }

    if (currentFlow.step === "p") {
      let matchedKey: PlatformKey | null = null;
      for (const [token, key] of Object.entries(CHAT_PLATFORM_MAP)) {
        if (lower.includes(token)) {
          matchedKey = key;
        }
      }
      if (!matchedKey) {
        appendBot(
          "Please pick one of our services: YouTube, TikTok, Instagram, Facebook, Website Development, or CV & Resume."
        );
        setQuickReplies([...PLATFORM_QUICK, "Cancel"]);
        return;
      }
      d.k = matchedKey;
      d.p = PLATFORM_NAMES[matchedKey];
      setFlow({ step: "s", data: d });
      appendBot(`Great — which ${d.p} service do you need?`);
      setQuickReplies([...SERVICES[matchedKey], "Cancel"]);
      return;
    }

    if (currentFlow.step === "s" && d.k) {
      const matches = SERVICES[d.k].filter(
        (x) => lower.includes(x.toLowerCase()) || x.toLowerCase().includes(lower)
      );
      if (!matches.length) {
        appendBot("Please choose a service from the options below.");
        setQuickReplies([...SERVICES[d.k], "Cancel"]);
        return;
      }
      d.s = matches[0];
      setFlow({ step: "q", data: d });
      appendBot(
        d.k === "web"
          ? "How many pages or key features do you need? (e.g., 5 pages, e-commerce checkout)"
          : d.k === "cvs"
          ? "How many documents do you need? (e.g., 1 CV + 1 Cover Letter)"
          : "What target quantity would you like? (e.g., 1,000)"
      );
      setQuickReplies(["Cancel"]);
      return;
    }

    if (currentFlow.step === "q" && d.k) {
      d.q = query;
      setFlow({ step: "l", data: d });
      appendBot(
        d.k === "web"
          ? "Please share your business name or any reference website link."
          : d.k === "cvs"
          ? "What is your profession or target job title? (e.g., Software Engineer, Accountant)"
          : "Please share your public channel/profile link or @username. Never share your password."
      );
      setQuickReplies(["Cancel"]);
      return;
    }

    if (currentFlow.step === "l") {
      d.l = query;
      setFlow({ step: "n", data: d });
      appendBot("Lastly, what is your name?");
      setQuickReplies(["Cancel"]);
      return;
    }

    if (currentFlow.step === "n") {
      d.n = query;
      setFlow(null);
      setQuickReplies(DEFAULT_QUICK_REPLIES);
      appendBot(
        `Thank you, ${d.n}! Here is your order summary:\n\n` +
          `• Platform: ${d.p}\n` +
          `• Service: ${d.s}\n` +
          `• Quantity / Scope: ${d.q}\n` +
          `• Link / Details: ${d.l}\n\n` +
          "Tap the button below to send this directly to our WhatsApp for instant pricing and launch.",
        {
          label: "Send Order on WhatsApp",
          whatsAppText:
            "Hello Ahsan Growth Agency, I would like to place an order:\n\n" +
            `Name: ${d.n}\n` +
            `Platform: ${d.p}\n` +
            `Service: ${d.s}\n` +
            `Quantity / Scope: ${d.q}\n` +
            `Link / Details: ${d.l}\n\n` +
            "Please share the pricing so I can complete payment and send the receipt screenshot.",
        }
      );
    }
  };

  const sendMessage = (raw: string) => {
    const query = raw.trim();
    if (!query) return;

    setMessages((prev) => [...prev, { id: msgIdRef.current++, sender: "user", text: query }]);

    const activeFlow = flow;
    setTimeout(() => {
      if (activeFlow) {
        handleFlowStep(query, activeFlow);
        return;
      }

      if (/place an order|order (karna|krna|dena|do|now)|start.*order|buy|purchase/i.test(query)) {
        setFlow({ step: "p", data: {} });
        appendBot("Sure! Which platform or service category would you like to order?");
        setQuickReplies([...PLATFORM_QUICK, "Cancel"]);
        return;
      }

      const res = getChatbotAnswer(query);
      appendBot(
        res.reply,
        res.showWhatsApp
          ? {
              label: "Ask Ahsan on WhatsApp",
              whatsAppText:
                res.whatsAppMessage ||
                `Hello Ahsan Growth Agency, I have a question from your website assistant: "${query}"`,
            }
          : undefined
      );
      setQuickReplies(res.quickReplies);
    }, 280);
  };

  const handleSendInput = () => {
    sendMessage(input);
    setInput("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="chat-drawer"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-label="Live Assistant"
        >
          <div className="chat-head">
            <div className="chat-head-title">
              <img
                src="/images/logo.png"
                alt="Ahsan Growth Agency logo"
                className="brand-logo-mark chat-logo-mark"
              />
              <div>
                <strong>Ahsan Growth Agency</strong>
                <small>
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "var(--accent)",
                      display: "inline-block",
                    }}
                  />
                  Online 24/7
                </small>
              </div>
            </div>
            <button
              type="button"
              className="icon-close-btn"
              aria-label="Close assistant"
              onClick={onClose}
            >
              <X size={17} />
            </button>
          </div>

          <div className="chat-messages" ref={msgsBoxRef}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                className="chat-bubble-wrap"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className={`chat-bubble ${m.sender}`}>{m.text}</div>
                {m.actionButton && (
                  <button
                    type="button"
                    className="btn btn-wa-hover btn-sm"
                    style={{ alignSelf: "flex-start" }}
                    onClick={() =>
                      window.open(
                        buildWhatsAppUrl(m.actionButton!.whatsAppText),
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                  >
                    <WhatsAppLogo size={15} />
                    {m.actionButton.label}
                    <ArrowUpRight size={14} />
                  </button>
                )}
              </motion.div>
            ))}
          </div>

          <div className="chat-quick">
            {quickReplies.map((q) => (
              <button key={q} type="button" onClick={() => sendMessage(q)}>
                {q}
              </button>
            ))}
          </div>

          <div className="chat-input-bar">
            <input
              placeholder="Ask about services, rates, or ordering..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSendInput();
              }}
            />
            <button
              type="button"
              className="chat-send-btn"
              aria-label="Send message"
              onClick={handleSendInput}
            >
              <Send size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
