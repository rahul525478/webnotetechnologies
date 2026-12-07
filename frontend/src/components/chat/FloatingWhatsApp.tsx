"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { COMPANY_CONTACT } from "@/data/company";

export interface FloatingWhatsAppProps {
  phoneNumber?: string;
  accountName?: string;
  avatar?: string;
  statusMessage?: string;
  chatMessage?: string;
  placeholder?: string;
  messageDelay?: number;
  allowClickAway?: boolean;
  allowEsc?: boolean;
  notification?: boolean;
  notificationDelay?: number;
}

const QUICK_PROMPTS = [
  "Website / App Quote",
  "AI Automation Demo",
  "SEO & Growth Plan",
];

function sanitizePhoneNumber(raw: string): string {
  return raw.replace(/[^\d]/g, "");
}

function getFormattedTime(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * WhatsApp floating chat widget modeled on awran5/react-floating-whatsapp,
 * styled for responsive desktop and mobile viewports across all pages.
 */
export function FloatingWhatsApp({
  phoneNumber = COMPANY_CONTACT.indiaPhone1,
  accountName = COMPANY_CONTACT.companyName,
  avatar = "/webnotelogo.png",
  statusMessage = "Typically replies within 15 mins",
  chatMessage = "Hello! 👋 Welcome to WebNote Technologies.\nHow can we help accelerate your next digital project?",
  placeholder = "Type a message...",
  messageDelay = 1.2,
  allowClickAway = true,
  allowEsc = true,
  notification = true,
  notificationDelay = 8,
}: FloatingWhatsAppProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [showTyping, setShowTyping] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [timeStamp, setTimeStamp] = useState("Just now");

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTimeStamp(getFormattedTime());
  }, []);

  useEffect(() => {
    if (!notification || isOpen) return;
    const timer = window.setTimeout(() => {
      setHasUnread(true);
    }, notificationDelay * 1000);
    return () => window.clearTimeout(timer);
  }, [notification, notificationDelay, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setHasUnread(false);
    if (!showGreeting) {
      setShowTyping(true);
      const timer = window.setTimeout(() => {
        setShowTyping(false);
        setShowGreeting(true);
        setTimeStamp(getFormattedTime());
      }, messageDelay * 1000);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messageDelay, showGreeting]);

  useEffect(() => {
    if (isOpen) {
      const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => window.clearTimeout(focusTimer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!allowClickAway || !isOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [allowClickAway, isOpen]);

  useEffect(() => {
    if (!allowEsc || !isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [allowEsc, isOpen]);

  const openWhatsAppChat = (textToSend: string) => {
    const cleanPhone = sanitizePhoneNumber(phoneNumber);
    const finalText = textToSend.trim() || "Hi WebNote Technologies, I would like to discuss a project.";
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(finalText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    openWhatsAppChat(message);
    setMessage("");
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end pointer-events-none select-none"
    >
      {/* WhatsApp Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={`WhatsApp chat with ${accountName}`}
          className="pointer-events-auto mb-3 w-[calc(100vw-2rem)] max-w-[360px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(7,94,84,0.28)] border border-black/10 bg-[#efeae2] transition-all duration-200 animate-in fade-in slide-in-from-bottom-3"
        >
          {/* WhatsApp Header */}
          <div className="bg-[#008069] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-10 h-10 rounded-full bg-white p-1 shrink-0 flex items-center justify-center overflow-hidden shadow-xs">
                <Image
                  src={avatar}
                  alt={accountName}
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] ring-2 ring-[#008069]"
                />
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm leading-tight truncate">
                  {accountName}
                </div>
                <div className="text-[11px] text-emerald-100/90 truncate mt-0.5">
                  {statusMessage}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp chat"
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* WhatsApp Chat Body */}
          <div
            className="px-4 py-4 min-h-[210px] max-h-[280px] overflow-y-auto flex flex-col justify-between gap-3"
            style={{
              backgroundColor: "#efeae2",
              backgroundImage:
                "radial-gradient(rgba(11, 20, 26, 0.06) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          >
            <div className="space-y-3">
              <div className="mx-auto w-fit px-2.5 py-0.5 rounded-md bg-white/80 text-[10px] font-medium text-[#54656f] shadow-2xs uppercase tracking-wider">
                Today
              </div>

              {showTyping && !showGreeting && (
                <div className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2.5 rounded-xl rounded-tl-xs shadow-xs max-w-[85%]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#667781] animate-bounce [animation-delay:-0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#667781] animate-bounce [animation-delay:-0.1s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#667781] animate-bounce" />
                </div>
              )}

              {showGreeting && (
                <div className="bg-white text-[#111b21] px-3.5 py-2.5 rounded-xl rounded-tl-xs shadow-xs max-w-[90%] text-[13px] leading-relaxed">
                  <div className="text-[11px] font-bold text-[#008069] mb-1">
                    {accountName}
                  </div>
                  <p className="whitespace-pre-line">{chatMessage}</p>
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#667781]">
                    <span>{timeStamp}</span>
                    <svg className="w-3.5 h-3.5 text-[#53bdeb]" viewBox="0 0 16 15" fill="currentColor">
                      <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.064-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z" />
                    </svg>
                  </div>
                </div>
              )}
            </div>

            {/* Quick action chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => openWhatsAppChat(`Hi WebNote Technologies, I'm interested in: ${prompt}`)}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/95 hover:bg-[#d9fdd3] text-[#008069] border border-[#008069]/15 shadow-2xs transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* WhatsApp Input Footer */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#f0f2f5] px-3 py-2.5 flex items-center gap-2 border-t border-black/5"
          >
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={placeholder}
              className="flex-1 min-w-0 bg-white text-[#111b21] placeholder:text-[#667781] text-sm px-3.5 py-2 rounded-full border border-black/10 focus:outline-none focus:border-[#008069]"
            />
            <button
              type="submit"
              aria-label="Send message on WhatsApp"
              className="w-9 h-9 rounded-full bg-[#008069] hover:bg-[#016c59] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-xs"
            >
              <svg className="w-4 h-4 translate-x-[1px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating WhatsApp Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
        aria-expanded={isOpen}
        className="pointer-events-auto relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_8px_24px_rgba(37,211,102,0.42)] hover:shadow-[0_12px_30px_rgba(37,211,102,0.55)] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
      >
        {hasUnread && !isOpen && (
          <span
            aria-label="New message available"
            className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white"
          >
            1
          </span>
        )}
        {isOpen ? (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-7 h-7" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.667L2.667 29.333l6.835-1.792A13.28 13.28 0 0 0 16.002 29.333C23.362 29.333 29.333 23.36 29.333 16S23.362 2.667 16.002 2.667zm7.767 18.88c-.325.915-1.908 1.752-2.633 1.855-.672.096-1.525.136-2.46-.162-.568-.18-1.298-.42-2.23-.822-3.925-1.695-6.49-5.647-6.685-5.907-.195-.26-1.595-2.122-1.595-4.048 0-1.926 1.01-2.872 1.368-3.263.358-.39.782-.488 1.042-.488.26 0 .52.002.748.013.24.012.562-.092.88.672.325.78 1.106 2.7 1.204 2.895.098.195.163.423.033.683-.13.26-.195.423-.39.65-.195.228-.41.508-.585.683-.195.195-.398.406-.17.796.227.39 1.01 1.666 2.168 2.698 1.49 1.328 2.746 1.74 3.136 1.935.39.195.618.163.845-.098.228-.26.976-1.138 1.236-1.528.26-.39.52-.325.878-.195.358.13 2.277 1.074 2.667 1.27.39.195.65.292.748.455.098.163.098.943-.227 1.858z" />
          </svg>
        )}
      </button>
    </div>
  );
}
