// ============================================================
// CodeYatra – MissionPanel.tsx
// Shows story, objectives, and real-time validation feedback
// ============================================================
"use client";

import { CheckCircle2, Circle, Lightbulb, Clock, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Mission, ValidationResult } from "@/types/mission";

const DIFFICULTY_CONFIG = {
  rookie: { label: "Rookie", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
  warrior: { label: "Warrior", color: "text-amber-400 bg-amber-400/10 border-amber-400/20" },
  legend: { label: "Legend", color: "text-rose-400 bg-rose-400/10 border-rose-400/20" },
};

interface MissionPanelProps {
  mission: Mission;
  validationResult: ValidationResult | null;
  attemptCount: number;
}

export default function MissionPanel({
  mission,
  validationResult,
  attemptCount,
}: MissionPanelProps) {
  const diff = DIFFICULTY_CONFIG[mission.difficulty];

  return (
    <div className="flex flex-col h-full bg-[#11111b] text-[#cdd6f4] overflow-y-auto">
      {/* ── Mission Header ── */}
      <div className="p-5 border-b border-[#313244] bg-gradient-to-b from-[#1e1e2e] to-[#11111b]">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="text-3xl">{mission.storyEmoji}</div>
          <div className="flex gap-2 items-center">
            <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${diff.color}`}>
              {diff.label}
            </span>
            <span className="text-[10px] text-[#6c7086] flex items-center gap-1">
              <Clock size={10} />
              {mission.estimatedTime}m
            </span>
          </div>
        </div>

        <h2 className="text-base font-bold text-[#cdd6f4] leading-tight mb-1">
          {mission.title}
        </h2>
        <p className="text-xs text-[#a6adc8]">{mission.subtitle}</p>
      </div>

      {/* ── Story ── */}
      <div className="p-5 border-b border-[#313244]">
        <h3 className="text-[10px] uppercase tracking-widest text-[#6c7086] font-semibold mb-3">
          The Story
        </h3>
        <p className="text-xs text-[#bac2de] leading-relaxed whitespace-pre-line">
          {mission.story}
        </p>
        <div className="mt-3 text-[10px] text-[#6c7086] italic">
          📍 {mission.context}
        </div>
      </div>

      {/* ── Objectives / Validation ── */}
      <div className="p-5 border-b border-[#313244]">
        <h3 className="text-[10px] uppercase tracking-widest text-[#6c7086] font-semibold mb-3">
          Objectives
        </h3>
        <div className="flex flex-col gap-2">
          {mission.objectives.map((obj, i) => {
            const rule = mission.validationRules[i];
            const passed = validationResult?.passedRules.includes(rule?.id ?? "");
            const failed = validationResult?.failedRules.includes(rule?.id ?? "");

            return (
              <motion.div
                key={i}
                className={`flex items-start gap-2.5 text-xs rounded-lg p-2.5 transition-all duration-300 ${
                  passed
                    ? "bg-[#a6e3a1]/10 border border-[#a6e3a1]/20"
                    : failed
                    ? "bg-[#f38ba8]/5 border border-[#f38ba8]/10"
                    : "bg-[#313244]/40 border border-transparent"
                }`}
                animate={passed ? { scale: [1, 1.02, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <span className="mt-0.5 flex-shrink-0">
                  {passed ? (
                    <CheckCircle2 size={14} className="text-[#a6e3a1]" />
                  ) : (
                    <Circle size={14} className={failed ? "text-[#f38ba8]" : "text-[#585b70]"} />
                  )}
                </span>
                <span className={passed ? "text-[#a6e3a1]" : failed ? "text-[#cdd6f4]" : "text-[#a6adc8]"}>
                  {obj}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── Hints (after 2 attempts) ── */}
      <AnimatePresence>
        {validationResult?.hints && validationResult.hints.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="px-5 pb-5 border-b border-[#313244]"
          >
            <div className="pt-4">
              <h3 className="text-[10px] uppercase tracking-widest text-[#fab387] font-semibold mb-3 flex items-center gap-1.5">
                <Lightbulb size={11} />
                Hints
              </h3>
              <div className="flex flex-col gap-2">
                {validationResult.hints.map((hint, i) => (
                  <div
                    key={i}
                    className="text-xs text-[#fab387] bg-[#fab387]/10 border border-[#fab387]/20 rounded-lg p-2.5 font-mono"
                  >
                    {hint}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Rewards Preview ── */}
      <div className="p-5 mt-auto">
        <h3 className="text-[10px] uppercase tracking-widest text-[#6c7086] font-semibold mb-3">
          Rewards
        </h3>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-[#f9e2af]/10 border border-[#f9e2af]/20 rounded-lg px-3 py-2">
            <Zap size={12} className="text-[#f9e2af]" />
            <span className="text-xs font-bold text-[#f9e2af]">
              +{mission.successRewards.xp} XP
            </span>
          </div>
          {mission.successRewards.badge && (
            <div className="flex items-center gap-1.5 bg-[#cba6f7]/10 border border-[#cba6f7]/20 rounded-lg px-3 py-2">
              <span className="text-sm">{mission.successRewards.badgeIcon}</span>
              <span className="text-xs text-[#cba6f7] font-medium">
                {mission.successRewards.badge}
              </span>
            </div>
          )}
        </div>
        {attemptCount > 0 && (
          <p className="text-[10px] text-[#585b70] mt-3">
            Attempts: {attemptCount}
          </p>
        )}
      </div>
    </div>
  );
}
