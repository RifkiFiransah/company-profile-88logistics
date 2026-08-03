"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircleMore,
  X,
  ChevronRight,
  Truck,
  Warehouse,
  Headset,
  ShieldCheck,
  Users,
  Building2,
  RefreshCcw,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Option {
  text: string;
  nextStep: string;
  icon?: LucideIcon;
}

const chatBotData: Record<string, { text: string; options: Option[] }> = {
  root: {
    text: "Selamat datang di PT Delapan Delapan Logistics. Bagaimana kami dapat membantu operasional logistik Anda hari ini?",
    options: [
      { text: "Tentang 88 Logistics", nextStep: "tentang", icon: Building2 },
      { text: "Layanan Logistik ", nextStep: "layanan", icon: Truck },
      { text: "Komitmen & Keamanan", nextStep: "komitmen", icon: ShieldCheck },
      { text: "SDM & Keunggulan", nextStep: "sdm", icon: Users },
      { text: "Konsultasi Sales", nextStep: "kontak", icon: Headset },
    ],
  },
  tentang: {
    text: "Didirikan tahun 1996, kami tumbuh dari usaha transportasi beras lokal menjadi grup logistik nasional (88 Logistik) yang mengoperasikan 250+ armada dan 5 unit bisnis terintegrasi. Kami berkomitmen memberikan layanan logistik yang aman, tepat waktu, dan efisien untuk mendukung pertumbuhan bisnis Anda.",
    options: [{ text: "Kembali ke Menu Utama", nextStep: "root" }],
  },
  layanan: {
    text: "Kami menawarkan layanan terintegrasi: Project Logistics (perencanaan hingga bongkar muat), Third Party Logistics (transportasi door-to-door), Cold Logistics (penyimpanan & transportasi suhu rendah). Setiap layanan didukung armada modern, sistem manajemen inventori, dan pemantauan GPS untuk memastikan keamanan dan ketepatan pengiriman.",
    options: [{ text: "Kembali ke Menu Utama", nextStep: "root" }],
  },
  lokasi: {
    text: "Kami memiliki fasilitas pergudangan modern di lokasi strategis, dilengkapi sistem manajemen inventori, keamanan 24 jam, dan pemantauan suhu untuk penyimpanan barang sensitif.",
    options: [{ text: "Kembali ke Menu Utama", nextStep: "root" }],
  },
  komitmen: {
    text: "Kami menjamin layanan 24 jam, pengiriman tepat waktu, serta keamanan barang dengan sistem GPS untuk pemantauan online, dan pelatihan pengemudi.",
    options: [{ text: "Kembali ke Menu Utama", nextStep: "root" }],
  },
  sdm: {
    text: "Didukung tenaga ahli profesional, kami menjaga kualitas '4 Tepat' (Waktu, Distribusi, Jumlah, Administrasi), serta mengutamakan keselamatan dan kepuasan pelanggan. Kami berkomitmen untuk terus meningkatkan kompetensi SDM melalui pelatihan dan sertifikasi, memastikan tim kami selalu siap menghadapi tantangan logistik modern.",
    options: [{ text: "Kembali ke Menu Utama", nextStep: "root" }],
  },
  kontak: {
    text: "Silakan hubungi tim kami untuk solusi logistik Anda melalui WhatsApp di (+62) 823-4127-6658 atau email ke delapandelapanlogistics@gmail.com. Kami siap membantu Anda dengan layanan konsultasi dan penawaran terbaik.",
    options: [{ text: "Kembali ke Menu Utama", nextStep: "root" }],
  },
};

function TypingIndicator() {
  return (
    <div className="flex gap-1 p-1">
      <motion.div
        className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1 }}
      />
      <motion.div
        className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
      />
      <motion.div
        className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
      />
    </div>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 15);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayedText}</span>;
}

export function FAQButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState("root");
  const [chatHistory, setChatHistory] = useState([{ text: chatBotData.root.text, isUser: false }]);
  const [isTyping, setIsTyping] = useState(false);

  const handleOptionClick = (nextStep: string, label: string) => {
    setChatHistory((prev) => [...prev, { text: label, isUser: true }]);
    setIsTyping(true);
    setCurrentStep(nextStep);

    setTimeout(() => {
      const nextData = chatBotData[nextStep as keyof typeof chatBotData];
      setChatHistory((prev) => [...prev, { text: nextData.text, isUser: false }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed md:bottom-14 md:right-14 bottom-5 right-5 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="md:w-96 w-72 overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between bg-primary p-4 text-primary-foreground">
              <h3 className="font-bold">Smart CS 88</h3>
              <button onClick={() => setIsOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto p-4">
              <button
                onClick={() => {
                  setCurrentStep("root");
                  setChatHistory([{ text: chatBotData.root.text, isUser: false }]);
                }}
                className="mb-4 flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"
              >
                <RefreshCcw size={14} /> Reset Percakapan
              </button>
              <div className="flex flex-col gap-3">
                {chatHistory.map((chat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "rounded-lg p-3 text-sm",
                      chat.isUser ? "ml-auto bg-accent text-accent-foreground" : "bg-muted",
                    )}
                  >
                    {!chat.isUser && idx === chatHistory.length - 1 && isTyping ? (
                      <TypingIndicator />
                    ) : (
                      <TypewriterText text={chat.text} />
                    )}
                  </motion.div>
                ))}
              </div>
              {!isTyping && (
                <div className="mt-4 flex flex-col gap-2">
                  {chatBotData[currentStep as keyof typeof chatBotData].options.map((opt, idx) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionClick(opt.nextStep, opt.text)}
                        className="flex items-center justify-between rounded-md bg-secondary p-2 text-xs transition-colors hover:bg-secondary/80"
                      >
                        <span className="flex items-center gap-2">
                          {Icon && <Icon size={16} />} {opt.text}
                        </span>
                        <ChevronRight size={14} />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          scale: [1, 1.08, 1],
          boxShadow: [
            "0 8px 20px oklch(0.42 0.17 263 / 0.4)",
            "0 14px 30px oklch(0.42 0.17 263 / 0.55)",
            "0 8px 20px oklch(0.42 0.17 263 / 0.4)",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex md:h-16 md:w-16 h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
      >
        <MessageCircleMore size={34} />
      </motion.button>
    </div>
  );
}
