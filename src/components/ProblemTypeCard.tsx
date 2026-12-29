"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Crown,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Lock,
  PenLine,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { ProblemType, ProgressStatus } from "@/types/math";
import { DIFFICULTY_META } from "@/data";
import { MathText } from "./MathText";
import { useApp } from "./AppProvider";

interface ProblemTypeCardProps {
  item: ProblemType;
  defaultExpanded?: boolean;
}

export function ProblemTypeCard({ item }: ProblemTypeCardProps) {
  const {
    progressMap,
    setProgressStatus,
    setProgressNote,
    canAccessProblemType,
    settings,
  } = useApp();

  const unlocked = canAccessProblemType(item);
  const progress = progressMap[item.slug];
  const status: ProgressStatus = progress?.status ?? "not_started";

  // Step-by-step reveal state (starts at 0 so students try solving first!)
  const [revealedCount, setRevealedCount] = useState<number>(0);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});
  const [showNote, setShowNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(progress?.note ?? "");

  const diffMeta = DIFFICULTY_META[item.difficulty];
  const totalSteps = item.example.steps.length;

  const handleRevealNext = () => {
    setRevealedCount((prev) => Math.min(totalSteps, prev + 1));
  };

  const handleRevealAll = () => {
    setRevealedCount(totalSteps);
  };

  const handleHideAll = () => {
    setRevealedCount(0);
  };

  const statusButtons: {
    value: ProgressStatus;
    label: string;
    activeClass: string;
  }[] = [
    {
      value: "not_started",
      label: "Chưa học",
      activeClass: "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100",
    },
    {
      value: "reviewing",
      label: "Cần ôn lại",
      activeClass: "bg-amber-400 text-slate-950 font-semibold",
    },
    {
      value: "mastered",
      label: "Đã vững",
      activeClass: "bg-emerald-600 text-white font-semibold",
    },
  ];

  return (
    <article
      id={item.slug}
      className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden transition hover:shadow-md"
    >
      {/* Card Header - Academic Navy bar inspired by original Word document */}
      <div className="bg-[#16325B] text-white px-5 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5 flex-1 min-w-[240px]">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-amber-400 text-slate-950 font-extrabold tracking-wide">
                {item.code}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/15 text-slate-100 font-semibold">
                {item.sub_score}
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-medium ${diffMeta.colorClass}`}
              >
                {diffMeta.label}
              </span>
              {item.is_vip && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[11px] font-semibold">
                  <Crown className="h-3 w-3" />
                  {settings.free_mode_enabled ? "VIP · Đang mở miễn phí" : "Nội dung VIP"}
                </span>
              )}
              {item.exam_years.length > 0 && (
                <span className="text-[11px] text-slate-300">
                  Thi HN: {item.exam_years.join(", ")}
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold leading-snug text-white">
              {item.title}
            </h3>
          </div>

          {/* Mastery Checklist Selector */}
          <div className="flex items-center gap-1 bg-slate-950/35 p-1 rounded-xl border border-white/10">
            {statusButtons.map((btn) => (
              <button
                key={btn.value}
                onClick={() => setProgressStatus(item.slug, btn.value)}
                className={`px-2.5 py-1 rounded-lg text-xs transition ${
                  status === btn.value
                    ? btn.activeClass
                    : "text-slate-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {btn.value === "mastered" && status === "mastered" && "✓ "}
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Body or VIP Lock */}
      {!unlocked ? (
        <div className="p-8 text-center space-y-4 bg-slate-50/70 dark:bg-slate-900">
          <div className="mx-auto h-12 w-12 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Lock className="h-6 w-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Dạng bài nâng cao dành cho thành viên VIP
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Đăng nhập bằng tài khoản VIP để mở khóa trọn bộ phương pháp giải, ví dụ chuẩn biểu điểm và bài tập tự luyện của dạng này.
            </p>
          </div>
          <Link
            href="/auth"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#16325B] text-white text-sm font-semibold hover:bg-[#1e437a] transition"
          >
            <Crown className="h-4 w-4 text-amber-400" />
            Đăng nhập / Nâng cấp tài khoản
          </Link>
        </div>
      ) : (
        <div className="p-5 sm:p-6 space-y-6">
          {/* 1. Dấu hiệu nhận biết */}
          <section className="space-y-2">
            <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#16325B] dark:text-sky-300">
              <Sparkles className="h-4 w-4 text-amber-500" />
              1. Dấu hiệu nhận biết đề bài
            </h4>
            <div className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-200/70 dark:border-slate-700/70">
              <MathText text={item.recognition_signs} />
              {item.keywords.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 2. Phương pháp & bước giải */}
          <section className="space-y-2">
            <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#16325B] dark:text-sky-300">
              <BookMarked className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              2. Phương pháp & các bước giải chuẩn biểu điểm
            </h4>
            <ul className="space-y-2 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
              {item.method_steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 bg-sky-50/40 dark:bg-sky-950/20 rounded-xl px-3.5 py-2.5 border border-sky-100 dark:border-sky-900/40"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16325B] text-white text-[11px] font-bold">
                    {idx + 1}
                  </span>
                  <div className="flex-1">
                    <MathText text={step} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Bẫy mất điểm cần tránh */}
          {item.traps.length > 0 && (
            <section className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 p-4 space-y-2">
              <h4 className="flex items-center gap-2 text-sm font-bold text-rose-800 dark:text-rose-300">
                <AlertTriangle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                Cảnh báo bẫy mất điểm khi chấm thi Hà Nội
              </h4>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-rose-900/90 dark:text-rose-200/90 leading-relaxed">
                {item.traps.map((trap, idx) => (
                  <li key={idx}>
                    <MathText text={trap} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 4. Ví dụ minh họa & Mở lời giải từng bước theo biểu điểm */}
          <section className="rounded-xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/30 dark:bg-amber-950/15 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#16325B] dark:text-amber-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                3. Ví dụ minh họa & Lời giải mở từng bước
              </h4>
              <div className="flex flex-wrap items-center gap-1.5">
                {revealedCount < totalSteps && (
                  <button
                    onClick={handleRevealNext}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16325B] hover:bg-[#1e437a] text-white text-xs font-semibold shadow-sm transition"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Mở bước {revealedCount + 1}/{totalSteps}
                  </button>
                )}
                {revealedCount < totalSteps ? (
                  <button
                    onClick={handleRevealAll}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium hover:bg-slate-50 transition"
                  >
                    Mở hết
                  </button>
                ) : (
                  <button
                    onClick={handleHideAll}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium hover:bg-slate-50 transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Ẩn để tự giải lại
                  </button>
                )}
              </div>
            </div>

            {/* Prompt */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">
              <span className="font-bold text-[#16325B] dark:text-amber-300 mr-1.5">
                Đề bài:
              </span>
              <MathText text={item.example.prompt} />
            </div>

            {/* Step-by-step progressive reveal */}
            {revealedCount === 0 ? (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 px-4 py-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-500 shrink-0" />
                  Hãy tự nháp Bước 1 (chọn ẩn / điều kiện / định hướng) trước khi bấm mở lời giải theo biểu điểm!
                </span>
              </div>
            ) : (
              <div className="space-y-3">
                {item.example.steps.slice(0, revealedCount).map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white dark:bg-slate-900 border-l-4 border-l-emerald-500 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                        {step.label}
                      </span>
                      {step.points && (
                        <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                          {step.points}
                        </span>
                      )}
                    </div>
                    <div className="text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-200">
                      <MathText text={step.content} />
                    </div>
                  </div>
                ))}

                {revealedCount === totalSteps && item.example.conclusion && (
                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                    <span className="mr-1.5">✅ Kết luận chuẩn:</span>
                    <MathText text={item.example.conclusion} />
                  </div>
                )}
              </div>
            )}
          </section>

          {/* 5. Bài tập tự luyện có gợi ý ẩn */}
          {item.practice_exercises.length > 0 && (
            <section className="space-y-3">
              <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#16325B] dark:text-sky-300">
                <HelpCircle className="h-4 w-4 text-indigo-500" />
                4. Bài tập tự luyện nhanh ({item.practice_exercises.length})
              </h4>
              <div className="space-y-3">
                {item.practice_exercises.map((ex, idx) => {
                  const hintVisible = !!openHints[ex.id];
                  const ansVisible = !!openAnswers[ex.id];
                  return (
                    <div
                      key={ex.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-3"
                    >
                      <div className="text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">
                        <span className="font-bold text-indigo-700 dark:text-indigo-300 mr-1.5">
                          Bài luyện {idx + 1}:
                        </span>
                        <MathText text={ex.prompt} />
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() =>
                            setOpenHints((prev) => ({
                              ...prev,
                              [ex.id]: !prev[ex.id],
                            }))
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-xs font-semibold hover:bg-amber-100 transition"
                        >
                          <Lightbulb className="h-3.5 w-3.5" />
                          {hintVisible ? "Ẩn gợi ý" : "Xem gợi ý"}
                        </button>
                        <button
                          onClick={() =>
                            setOpenAnswers((prev) => ({
                              ...prev,
                              [ex.id]: !prev[ex.id],
                            }))
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-100 transition"
                        >
                          {ansVisible ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                          {ansVisible ? "Ẩn đáp án" : "Xem đáp án"}
                        </button>
                      </div>
                      {hintVisible && (
                        <div className="rounded-lg bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 px-3.5 py-2.5 text-sm text-amber-950 dark:text-amber-200">
                          <span className="font-semibold mr-1">Gợi ý:</span>
                          <MathText text={ex.hint} />
                        </div>
                      )}
                      {ansVisible && (
                        <div className="rounded-lg bg-emerald-50/90 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 px-3.5 py-2.5 text-sm text-emerald-950 dark:text-emerald-200">
                          <span className="font-semibold mr-1">Đáp án:</span>
                          <MathText text={ex.answer} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Personal note accordion */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => {
                setNoteDraft(progress?.note ?? "");
                setShowNote(!showNote);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#16325B] dark:text-slate-400 dark:hover:text-amber-300 transition"
            >
              <PenLine className="h-3.5 w-3.5" />
              {progress?.note ? "Xem / Sửa ghi chú cá nhân" : "Thêm ghi chú lỗi hay sai của riêng tôi"}
              {showNote ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
            {showNote && (
              <div className="mt-2.5 space-y-2">
                <textarea
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  rows={2}
                  placeholder="Ví dụ: Hay quên đổi phút sang giờ hoặc quên đối chiếu Δ > 0..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#16325B]"
                />
                <button
                  onClick={() => {
                    setProgressNote(item.slug, noteDraft);
                    setShowNote(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#16325B] text-white text-xs font-semibold hover:bg-[#1e437a]"
                >
                  Lưu ghi chú
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
