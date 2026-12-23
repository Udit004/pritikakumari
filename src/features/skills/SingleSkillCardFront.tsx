"use client";

import React from "react";
import {
  Users,
  Monitor,
  FileText,
  ShieldCheck,
  Folder,
  UserCog,
  BarChart,
  MessageSquare,
  RotateCw,
} from "lucide-react";
import { SkillItem } from "./data";

interface SingleSkillCardFrontProps {
  skill: SkillItem;
  index: number;
}

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
  Monitor: <Monitor className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
  FileText: <FileText className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
  ShieldCheck: <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
  Folder: <Folder className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
  UserCog: <UserCog className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
  BarChart: <BarChart className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
  MessageSquare: <MessageSquare className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
};

const levelLabels: Record<number, string> = {
  1: "Beginner",
  2: "Elementary",
  3: "Intermediate",
  4: "Advanced",
  5: "Expert",
};

export function SingleSkillCardFront({
  skill,
  index,
}: SingleSkillCardFrontProps) {
  const maxLevel = 5;

  return (
    <div className="skill-card-face skill-card-front relative w-full h-full bg-white rounded-2xl border border-emerald-200/80 shadow-[0_12px_30px_-10px_rgba(15,23,42,0.12)] transition-shadow duration-300 group-hover:shadow-[0_18px_38px_-10px_rgba(16,185,129,0.24)] flex flex-col justify-between p-3.5 lg:p-4 overflow-hidden select-none">
      {/* ── Top Emerald Signature Accent Bar ── */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300" />

      {/* ── Soft Ambient Radial Glow (no GPU blur filter) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-8 w-36 h-36 rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.14) 0%, transparent 70%)",
        }}
      />

      {/* ── Top Header Row: Icon Capsule, Category & Index/Level ── */}
      <div className="relative z-10 flex items-center justify-between gap-2 pt-0.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-950 text-emerald-400 ring-1 ring-emerald-500/20 shadow-xs shrink-0">
            {iconMap[skill.icon] ?? <Users className="h-4 w-4 text-emerald-400" aria-hidden="true" />}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 truncate">
            {skill.category}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-bold text-slate-500 font-mono">
            0{index + 1}
          </span>
          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/80">
            {levelLabels[skill.level] || "Expert"}
          </span>
        </div>
      </div>

      {/* ── Middle: Skill Name, Mastery & Segmented Proficiency Bar ── */}
      <div className="relative z-10 my-1">
        <div className="flex items-baseline justify-between gap-2 mb-1.5">
          <h3 className="text-sm sm:text-[15px] lg:text-base font-bold font-sans text-slate-950 leading-snug tracking-tight truncate">
            {skill.name}
          </h3>
          <span className="shrink-0 text-xs font-extrabold text-emerald-700 tabular-nums font-mono">
            {skill.masteryText}
          </span>
        </div>

        {/* Segmented 5-Point Proficiency Bar */}
        <div
          className="flex items-center gap-1"
          aria-label={`Proficiency ${skill.level} out of ${maxLevel}`}
        >
          {Array.from({ length: maxLevel }).map((_, i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-full transition-colors ${
                i < skill.level
                  ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                  : "bg-slate-200/90"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ── Bottom: Tags Pills & Flip Micro-Hint ── */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-2 border-t border-slate-100">
        <div className="flex flex-wrap gap-1 min-w-0">
          {skill.tags.map((tag, tIdx) => (
            <span
              key={tIdx}
              className="text-[10px] font-medium text-slate-700 bg-slate-100/80 border border-slate-200/80 px-2 py-0.5 rounded-md truncate max-w-[115px]"
            >
              {tag}
            </span>
          ))}
        </div>

        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-all duration-300 group-hover:bg-emerald-50 group-hover:text-emerald-700 group-hover:rotate-90"
          title="Flip card"
        >
          <RotateCw className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}
