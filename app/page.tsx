"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Code2, Zap, Trophy, BookOpen, ArrowRight, Sparkles } from "lucide-react";
import { MISSIONS } from "@/lib/missions/missionData";

export default function Home() {
  const totalMissions = MISSIONS.length;
  const totalXP = MISSIONS.reduce((sum, m) => sum + m.successRewards.xp, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#11111b] via-[#1e1e2e] to-[#11111b] text-[#cdd6f4]">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#cba6f7] to-[#89b4fa] flex items-center justify-center text-3xl shadow-lg shadow-[#cba6f7]/20">
              🚀
            </div>
            <h1 className="text-5xl font-black tracking-tight">
              Code<span className="text-[#cba6f7]">Yatra</span>
            </h1>
          </div>

          <p className="text-xl text-[#a6adc8] max-w-2xl mx-auto mb-4">
            Learn HTML & CSS through India-inspired coding missions
          </p>
          <p className="text-sm text-[#6c7086] max-w-xl mx-auto">
            Build cricket scoreboards, chai shop menus, and festival invitations while mastering web development
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <div className="flex items-center gap-2 bg-[#f9e2af]/10 border border-[#f9e2af]/20 rounded-full px-4 py-2">
              <Trophy size={16} className="text-[#f9e2af]" />
              <span className="text-sm font-bold text-[#f9e2af]">{totalMissions} Missions</span>
            </div>
            <div className="flex items-center gap-2 bg-[#a6e3a1]/10 border border-[#a6e3a1]/20 rounded-full px-4 py-2">
              <Zap size={16} className="text-[#a6e3a1]" />
              <span className="text-sm font-bold text-[#a6e3a1]">{totalXP} XP Total</span>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto"
        >
          <div className="bg-[#1e1e2e] border border-[#313244] rounded-xl p-6 hover:border-[#585b70] transition-all">
            <div className="w-12 h-12 rounded-lg bg-[#89b4fa]/10 flex items-center justify-center mb-4">
              <Code2 size={24} className="text-[#89b4fa]" />
            </div>
            <h3 className="text-lg font-bold mb-2">Live Code Editor</h3>
            <p className="text-sm text-[#a6adc8]">
              Write HTML & CSS with instant preview. See your changes in real-time.
            </p>
          </div>

          <div className="bg-[#1e1e2e] border border-[#313244] rounded-xl p-6 hover:border-[#585b70] transition-all">
            <div className="w-12 h-12 rounded-lg bg-[#cba6f7]/10 flex items-center justify-center mb-4">
              <Sparkles size={24} className="text-[#cba6f7]" />
            </div>
            <h3 className="text-lg font-bold mb-2">India-Inspired Stories</h3>
            <p className="text-sm text-[#a6adc8]">
              Every mission tells a story from Indian culture, making learning relatable and fun.
            </p>
          </div>

          <div className="bg-[#1e1e2e] border border-[#313244] rounded-xl p-6 hover:border-[#585b70] transition-all">
            <div className="w-12 h-12 rounded-lg bg-[#a6e3a1]/10 flex items-center justify-center mb-4">
              <BookOpen size={24} className="text-[#a6e3a1]" />
            </div>
            <h3 className="text-lg font-bold mb-2">Built-in Cheat Sheet</h3>
            <p className="text-sm text-[#a6adc8]">
              Quick reference for HTML tags and CSS properties. No need to Google!
            </p>
          </div>
        </motion.div>

        {/* Mission Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">Start Your Journey</h2>
          <div className="grid gap-4">
            {MISSIONS.map((mission, index) => {
              const difficultyColors = {
                rookie: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
                warrior: "bg-amber-400/10 text-amber-400 border-amber-400/20",
                legend: "bg-rose-400/10 text-rose-400 border-rose-400/20",
              };

              return (
                <Link key={mission.id} href={`/mission/${mission.id}`}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="bg-[#1e1e2e] border border-[#313244] rounded-xl p-6 hover:border-[#cba6f7] hover:shadow-lg hover:shadow-[#cba6f7]/10 transition-all group cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-3xl">{mission.storyEmoji}</span>
                          <div>
                            <h3 className="text-lg font-bold group-hover:text-[#cba6f7] transition-colors">
                              {mission.title}
                            </h3>
                            <p className="text-sm text-[#a6adc8]">{mission.subtitle}</p>
                          </div>
                        </div>
                        <p className="text-xs text-[#6c7086] mb-3 line-clamp-2">
                          {mission.story}
                        </p>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full border ${difficultyColors[mission.difficulty]}`}>
                            {mission.difficulty}
                          </span>
                          <span className="text-xs text-[#6c7086]">
                            ⏱️ {mission.estimatedTime} min
                          </span>
                          <span className="text-xs text-[#f9e2af]">
                            ⚡ +{mission.successRewards.xp} XP
                          </span>
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-[#cba6f7]/10 flex items-center justify-center group-hover:bg-[#cba6f7]/20 transition-all">
                          <ArrowRight size={20} className="text-[#cba6f7] group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </motion.div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Link href={`/mission/${MISSIONS[0].id}`}>
            <button className="inline-flex items-center gap-2 bg-gradient-to-r from-[#cba6f7] to-[#89b4fa] text-white font-bold px-8 py-4 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-[#cba6f7]/20">
              Start First Mission
              <ArrowRight size={20} />
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
