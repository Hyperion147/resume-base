// ============================================================
// CodeYatra – MissionPage.tsx  (Client Component)
// Root layout connecting Editor ↔ Preview ↔ Mission Panel
// ============================================================
"use client";

import { useState, useCallback } from "react";
import { motion } from "motion/react";
import { BookOpen, Zap, ChevronLeft, Menu } from "lucide-react";

import EditorContainer from "@/components/editor/EditorContainer";
import PreviewPane from "@/components/editor/PreviewPane";
import MissionPanel from "@/components/mission/MissionPanel";
import CheatSheet from "@/components/sidebar/CheatSheet";
import SuccessModal from "@/components/gamification/SuccessModal";

import { useEditor } from "@/hooks/useEditor";
import { getMissionById } from "@/lib/missions/missionData";
import type { Mission } from "@/types/mission";

interface MissionPageProps {
  initialMission: Mission;
}

export default function MissionPage({ initialMission }: MissionPageProps) {
  const [mission, setMission] = useState<Mission>(initialMission);
  const [totalXP, setTotalXP] = useState(0);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);
  const [missionPanelOpen, setMissionPanelOpen] = useState(true);

  const {
    code,
    previewSrc,
    validationResult,
    showSuccess,
    progress,
    attemptCount,
    handleCodeChange,
    dismissSuccess,
    resetCode,
  } = useEditor(mission);

  const handleNextMission = useCallback(
    (nextId: string) => {
      const next = getMissionById(nextId);
      if (next) {
        setTotalXP((prev) => prev + mission.successRewards.xp);
        setMission(next);
        dismissSuccess();
      }
    },
    [mission, dismissSuccess]
  );

  const handleDismiss = useCallback(() => {
    // Add XP when dismissing too (mission was completed)
    if (showSuccess) {
      setTotalXP((prev) => prev + mission.successRewards.xp);
    }
    dismissSuccess();
  }, [showSuccess, mission, dismissSuccess]);

  return (
    <div className="h-screen flex flex-col bg-[#11111b] overflow-hidden">
      {/* ══════════════════════════════════════════════
          TOP NAV BAR
      ══════════════════════════════════════════════ */}
      <header className="flex items-center justify-between px-4 py-2.5 bg-[#181825] border-b border-[#313244] flex-shrink-0">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#cba6f7] to-[#89b4fa] flex items-center justify-center text-sm">
              🚀
            </div>
            <span className="font-black text-sm text-[#cdd6f4] tracking-tight">
              Code<span className="text-[#cba6f7]">Yatra</span>
            </span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-[#313244]" />
          <span className="hidden sm:block text-xs text-[#6c7086] truncate max-w-[200px]">
            {mission.title}
          </span>
        </div>

        {/* Centre – XP display */}
        <div className="flex items-center gap-1.5 bg-[#f9e2af]/10 border border-[#f9e2af]/20 rounded-full px-3 py-1">
          <Zap size={11} className="text-[#f9e2af]" />
          <span className="text-xs font-bold text-[#f9e2af]">
            {totalXP} XP
          </span>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCheatSheetOpen(true)}
            className="flex items-center gap-1.5 text-xs text-[#a6adc8] hover:text-[#cba6f7] bg-[#313244] hover:bg-[#45475a] px-3 py-1.5 rounded-lg transition-all"
          >
            <BookOpen size={12} />
            <span className="hidden sm:inline">Cheat Sheet</span>
          </button>
          <button
            onClick={() => setMissionPanelOpen((v) => !v)}
            className="text-[#a6adc8] hover:text-[#cdd6f4] bg-[#313244] hover:bg-[#45475a] p-1.5 rounded-lg transition-all sm:hidden"
          >
            <Menu size={14} />
          </button>
        </div>
      </header>

      {/* ══════════════════════════════════════════════
          MAIN SPLIT PANE LAYOUT
      ══════════════════════════════════════════════ */}
      <main className="flex-1 flex overflow-hidden">
        {/* ── LEFT: Mission Panel ── */}
        <motion.aside
          animate={{ width: missionPanelOpen ? "260px" : "0px" }}
          transition={{ type: "spring", damping: 24, stiffness: 200 }}
          className="flex-shrink-0 overflow-hidden border-r border-[#313244]"
          style={{ minWidth: 0 }}
        >
          <div className="w-[260px] h-full">
            <MissionPanel
              mission={mission}
              validationResult={validationResult}
              attemptCount={attemptCount}
            />
          </div>
        </motion.aside>

        {/* ── CENTRE: Editor ── */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0 border-r border-[#313244]">
          {/* Tab bar */}
          <div className="flex items-center gap-0 bg-[#181825] border-b border-[#313244] px-2 pt-1.5 flex-shrink-0">
            <div className="flex items-center gap-2 bg-[#1e1e2e] border border-[#313244] border-b-[#1e1e2e] rounded-t-lg px-3 py-1.5 -mb-px relative z-10">
              <div className="w-2 h-2 rounded-full bg-[#89b4fa]" />
              <span className="text-xs text-[#cdd6f4] font-medium">
                index.html
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            <EditorContainer
              code={code}
              onCodeChange={handleCodeChange}
              onReset={resetCode}
              progress={progress}
            />
          </div>
        </div>

        {/* ── RIGHT: Preview ── */}
        <div className="w-[45%] flex-shrink-0 flex flex-col overflow-hidden">
          <PreviewPane srcDoc={previewSrc} />
        </div>
      </main>

      {/* ══════════════════════════════════════════════
          OVERLAYS
      ══════════════════════════════════════════════ */}

      {/* Cheat Sheet Drawer */}
      <CheatSheet
        cards={mission.cheatSheetTags}
        isOpen={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
      />

      {/* Success Modal */}
      <SuccessModal
        mission={mission}
        isOpen={showSuccess}
        onDismiss={handleDismiss}
        onNextMission={handleNextMission}
        totalXP={totalXP + mission.successRewards.xp}
      />
    </div>
  );
}
