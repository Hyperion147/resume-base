// ============================================================
// CodeYatra – SuccessModal.tsx
// Framer Motion "mission complete" celebration overlay
// ============================================================
"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ArrowRight, Trophy, Star } from "lucide-react";
import type { Mission } from "@/types/mission";

// Simple confetti particle
function Particle({ delay, x }: { delay: number; x: number }) {
  const colors = ["#f9e2af", "#cba6f7", "#89dceb", "#a6e3a1", "#f38ba8"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  return (
    <motion.div
      className="absolute top-0 w-2 h-2 rounded-full"
      style={{ left: `${x}%`, backgroundColor: color }}
      initial={{ y: 0, opacity: 1, scale: 1 }}
      animate={{
        y: [0, -120, 400],
        opacity: [1, 1, 0],
        scale: [1, 1.5, 0.5],
        x: [0, (Math.random() - 0.5) * 100],
        rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
      }}
      transition={{ duration: 1.8, delay, ease: "easeOut" }}
    />
  );
}

interface SuccessModalProps {
  mission: Mission;
  isOpen: boolean;
  onDismiss: () => void;
  onNextMission: (id: string) => void;
  totalXP: number;
}

export default function SuccessModal({
  mission,
  isOpen,
  onDismiss,
  onNextMission,
  totalXP,
}: SuccessModalProps) {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    delay: i * 0.04,
    x: Math.random() * 100,
  }));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={onDismiss}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            <div className="pointer-events-auto relative w-full max-w-sm mx-4">
              {/* Confetti */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {particles.map((p) => (
                  <Particle key={p.id} delay={p.delay} x={p.x} />
                ))}
              </div>

              {/* Card */}
              <div className="relative bg-gradient-to-b from-[#1e1e2e] to-[#181825] border border-[#313244] rounded-2xl p-8 shadow-2xl overflow-hidden">
                {/* Glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#a6e3a1]/5 to-transparent pointer-events-none" />

                {/* Icon burst */}
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 400 }}
                  className="flex justify-center mb-5"
                >
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#a6e3a1] to-[#94e2d5] flex items-center justify-center text-4xl shadow-lg shadow-[#a6e3a1]/20">
                      {mission.successRewards.badgeIcon || "🏆"}
                    </div>
                    {/* Pulse ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-[#a6e3a1]/40"
                      animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>

                {/* Headline */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="text-center mb-6"
                >
                  <h2 className="text-2xl font-black text-[#a6e3a1] mb-1">
                    Mission Complete!
                  </h2>
                  <p className="text-sm text-[#a6adc8]">{mission.title}</p>
                </motion.div>

                {/* Reward row */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="flex items-center justify-center gap-4 mb-6"
                >
                  {/* XP pill */}
                  <motion.div
                    className="flex items-center gap-2 bg-[#f9e2af]/10 border border-[#f9e2af]/30 rounded-xl px-4 py-3"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                  >
                    <Zap size={16} className="text-[#f9e2af]" />
                    <div>
                      <div className="text-[10px] text-[#a6adc8] font-medium">
                        XP Earned
                      </div>
                      <div className="text-lg font-black text-[#f9e2af]">
                        +{mission.successRewards.xp}
                      </div>
                    </div>
                  </motion.div>

                  {/* Badge */}
                  {mission.successRewards.badge && (
                    <motion.div
                      className="flex items-center gap-2 bg-[#cba6f7]/10 border border-[#cba6f7]/30 rounded-xl px-4 py-3"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ delay: 0.6, duration: 0.4 }}
                    >
                      <Star size={16} className="text-[#cba6f7]" />
                      <div>
                        <div className="text-[10px] text-[#a6adc8] font-medium">
                          Badge
                        </div>
                        <div className="text-xs font-bold text-[#cba6f7]">
                          {mission.successRewards.badge}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>

                {/* Total XP */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center text-xs text-[#585b70] mb-6"
                >
                  Total XP:{" "}
                  <span className="text-[#f9e2af] font-bold">{totalXP}</span>
                </motion.div>

                {/* CTA buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col gap-2"
                >
                  {mission.successRewards.unlocks && (
                    <button
                      onClick={() =>
                        onNextMission(mission.successRewards.unlocks!)
                      }
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#a6e3a1] to-[#94e2d5] text-[#11111b] font-bold py-3 rounded-xl hover:opacity-90 active:scale-95 transition-all"
                    >
                      Next Mission
                      <ArrowRight size={16} />
                    </button>
                  )}
                  <button
                    onClick={onDismiss}
                    className="w-full text-sm text-[#6c7086] hover:text-[#a6adc8] py-2 transition-colors"
                  >
                    Keep editing
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
