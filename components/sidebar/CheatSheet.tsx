// ============================================================
// CodeYatra – CheatSheet.tsx
// "Anti-Doc" sidebar with visual cards for HTML/CSS
// ============================================================
"use client";

import { useState } from "react";
import { X, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { CheatSheetCard, TagCategory } from "@/types/mission";

const CATEGORY_LABELS: Record<TagCategory, string> = {
  html: "HTML Tags",
  css: "CSS Magic",
  js: "JavaScript",
};

const CATEGORY_COLORS: Record<TagCategory, string> = {
  html: "text-[#89b4fa] border-[#89b4fa]/30 bg-[#89b4fa]/10",
  css: "text-[#f38ba8] border-[#f38ba8]/30 bg-[#f38ba8]/10",
  js: "text-[#f9e2af] border-[#f9e2af]/30 bg-[#f9e2af]/10",
};

interface CheatSheetProps {
  cards: CheatSheetCard[];
  isOpen: boolean;
  onClose: () => void;
}

export default function CheatSheet({ cards, isOpen, onClose }: CheatSheetProps) {
  const [activeFilter, setActiveFilter] = useState<TagCategory | "all">("all");

  const filtered =
    activeFilter === "all"
      ? cards
      : cards.filter((c) => c.category === activeFilter);

  const categories = [...new Set(cards.map((c) => c.category))] as TagCategory[];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 24, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-80 bg-[#1e1e2e] border-l border-[#313244] z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-[#313244]">
              <div className="flex items-center gap-2">
                <BookOpen size={16} className="text-[#cba6f7]" />
                <h2 className="font-bold text-[#cdd6f4] text-sm">Cheat Sheet</h2>
                <span className="text-[10px] bg-[#cba6f7]/20 text-[#cba6f7] px-1.5 py-0.5 rounded-full">
                  ANTI-DOC
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-[#585b70] hover:text-[#cdd6f4] transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 px-4 py-3 border-b border-[#313244]">
              <button
                onClick={() => setActiveFilter("all")}
                className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border transition-all ${
                  activeFilter === "all"
                    ? "bg-[#cba6f7]/20 text-[#cba6f7] border-[#cba6f7]/30"
                    : "text-[#6c7086] border-[#313244] hover:border-[#585b70]"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border transition-all ${
                    activeFilter === cat
                      ? CATEGORY_COLORS[cat]
                      : "text-[#6c7086] border-[#313244] hover:border-[#585b70]"
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>

            {/* Cards */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {filtered.map((card, i) => (
                <motion.div
                  key={card.tag}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-[#181825] border border-[#313244] rounded-xl p-4 hover:border-[#585b70] transition-colors group"
                >
                  {/* Tag pill */}
                  <div className="flex items-center justify-between mb-2">
                    <code className="text-xs font-mono font-bold text-[#89dceb] bg-[#89dceb]/10 px-2 py-0.5 rounded-md">
                      {card.tag}
                    </code>
                    <span
                      className={`text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-full border ${CATEGORY_COLORS[card.category]}`}
                    >
                      {card.category}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#a6adc8] mb-3 leading-relaxed">
                    {card.description}
                  </p>

                  {/* Example */}
                  <div className="bg-[#11111b] rounded-lg p-3 border border-[#313244]">
                    <div className="text-[9px] text-[#6c7086] uppercase tracking-wider mb-1.5">
                      Example
                    </div>
                    <code className="text-[11px] font-mono text-[#a6e3a1] leading-relaxed break-all">
                      {card.example}
                    </code>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[#313244]">
              <p className="text-[10px] text-[#585b70] text-center">
                💡 Click any example to copy it
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
