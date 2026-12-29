"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { MathText } from "@/components/MathText";
import { createClient } from "@/lib/supabase/client";
import type { ProblemType } from "@/types/math";

interface QuizQuestion {
  target: ProblemType;
  options: ProblemType[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function QuizContent() {
  const searchParams = useSearchParams();
  const initialTopic = searchParams.get("topic") || "all";

  const { topics, problemTypes, canAccessProblemType, user } = useApp();
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pickedSlug, setPickedSlug] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const accessibleProblems = useMemo(
    () => problemTypes.filter((pt) => canAccessProblemType(pt) && pt.quiz_prompt.trim()),
    [problemTypes, canAccessProblemType]
  );

  const buildQuiz = useCallback(
    (topicFilter: string) => {
      const pool =
        topicFilter === "all"
          ? accessibleProblems
          : accessibleProblems.filter((pt) => pt.topic_slug === topicFilter);

      const pickedTargets = shuffle(pool).slice(0, Math.min(10, pool.length));
      const built: QuizQuestion[] = pickedTargets.map((target) => {
        // Prefer distractors from same topic first, then fill from all accessible
        const sameTopic = shuffle(
          accessibleProblems.filter(
            (p) => p.slug !== target.slug && p.topic_slug === target.topic_slug
          )
        );
        const others = shuffle(
          accessibleProblems.filter(
            (p) => p.slug !== target.slug && p.topic_slug !== target.topic_slug
          )
        );
        const distractors = [...sameTopic, ...others].slice(0, 3);
        return {
          target,
          options: shuffle([target, ...distractors]),
        };
      });

      setQuestions(built);
      setCurrentIdx(0);
      setPickedSlug(null);
      setScore(0);
      setFinished(false);
    },
    [accessibleProblems]
  );

  useEffect(() => {
    if (accessibleProblems.length > 0) {
      buildQuiz(selectedTopic);
    }
  }, [selectedTopic, accessibleProblems.length, buildQuiz]);

  const handleSelectOption = (optionSlug: string) => {
    if (pickedSlug !== null) return;
    setPickedSlug(optionSlug);
    const current = questions[currentIdx];
    if (current && optionSlug === current.target.slug) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = async () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setPickedSlug(null);
    } else {
      setFinished(true);
      const supabase = createClient();
      if (supabase && user) {
        await supabase.from("quiz_attempts").insert({
          user_id: user.id,
          topic_slug: selectedTopic === "all" ? null : selectedTopic,
          score,
          total: questions.length,
        });
      }
    }
  };

  const current = questions[currentIdx];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#16325B] to-indigo-900 text-white p-6 sm:p-8 shadow-md space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-amber-300 text-xs font-bold uppercase tracking-wider">
          <Brain className="h-3.5 w-3.5" />
          Active Recall · Phản xạ phòng thi
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">
          Mini-Quiz &ldquo;Nhìn đề đoán Dạng&rdquo;
        </h1>
        <p className="text-sm text-slate-200 max-w-2xl">
          Đọc nhanh một đề bài thực tế và chọn đúng tên Tiểu dạng + hướng lập phương trình/công thức khung. Luyện mỗi ngày 5 phút để không bao giờ bị &ldquo;đứng hình&rdquo; khi đọc đề thi!
        </p>

        {/* Topic Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            onClick={() => setSelectedTopic("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              selectedTopic === "all"
                ? "bg-amber-400 text-slate-950"
                : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            Tất cả 5 Bài ({accessibleProblems.length})
          </button>
          {topics.map((t) => (
            <button
              key={t.slug}
              onClick={() => setSelectedTopic(t.slug)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                selectedTopic === t.slug
                  ? "bg-amber-400 text-slate-950"
                  : "bg-white/10 hover:bg-white/20 text-white"
              }`}
            >
              {t.code}
            </button>
          ))}
        </div>
      </div>

      {/* Finished Screen */}
      {finished ? (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-5 shadow-sm">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Trophy className="h-8 w-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Hoàn thành bộ câu hỏi!
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Bạn nhận diện đúng{" "}
              <strong className="text-emerald-600 dark:text-emerald-400 text-lg">
                {score} / {questions.length}
              </strong>{" "}
              dạng bài ({Math.round((score / Math.max(1, questions.length)) * 100)}%).
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => buildQuiz(selectedTopic)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16325B] hover:bg-[#1e437a] text-white font-semibold text-sm transition"
            >
              <RotateCcw className="h-4 w-4" />
              Làm bộ đề ngẫu nhiên mới
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Quay về Tổng quan
            </Link>
          </div>
        </div>
      ) : current ? (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
          {/* Progress header */}
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>
              Câu {currentIdx + 1} / {questions.length}
            </span>
            <span className="text-emerald-600 dark:text-emerald-400">
              Đúng: {score} câu
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#16325B] dark:bg-amber-400 transition-all"
              style={{
                width: `${((currentIdx + (pickedSlug ? 1 : 0)) / questions.length) * 100}%`,
              }}
            />
          </div>

          {/* Prompt */}
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Đề bài mẫu cần nhận diện
            </div>
            <div className="text-base sm:text-lg font-medium leading-relaxed text-slate-900 dark:text-white">
              <MathText text={current.target.quiz_prompt} />
            </div>
          </div>

          {/* Options */}
          <div className="grid gap-3">
            {current.options.map((opt, i) => {
              const letter = ["A", "B", "C", "D"][i];
              const isCorrect = opt.slug === current.target.slug;
              const isPicked = pickedSlug === opt.slug;
              const topic = topics.find((t) => t.slug === opt.topic_slug);

              let btnStyle =
                "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#16325B] dark:hover:border-amber-400";
              if (pickedSlug !== null) {
                if (isCorrect) {
                  btnStyle =
                    "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100";
                } else if (isPicked && !isCorrect) {
                  btnStyle =
                    "border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100";
                } else {
                  btnStyle =
                    "border-slate-200 dark:border-slate-800 opacity-60";
                }
              }

              return (
                <button
                  key={opt.slug}
                  disabled={pickedSlug !== null}
                  onClick={() => handleSelectOption(opt.slug)}
                  className={`w-full text-left rounded-xl border-2 p-4 transition flex items-start gap-3 ${btnStyle}`}
                >
                  <span className="h-7 w-7 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {letter}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-[#16325B] dark:text-amber-300">
                      {topic?.code} · {opt.code}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                      {opt.title}
                    </div>
                  </div>
                  {pickedSlug !== null && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-1" />
                  )}
                  {pickedSlug !== null && isPicked && !isCorrect && (
                    <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-1" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback & Formula Hint */}
          {pickedSlug !== null && (
            <div className="rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 p-4 space-y-3">
              <div className="text-sm font-bold text-[#16325B] dark:text-sky-300">
                Công thức khung &amp; Hướng giải nhanh:
              </div>
              <div className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-100">
                <MathText text={current.target.quiz_formula_hint} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-sky-200/70 dark:border-sky-900/50">
                <Link
                  href={`/chuyen-de/${current.target.topic_slug}#${current.target.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16325B] dark:text-amber-300 hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Xem chi tiết dạng này
                </Link>
                <button
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#16325B] hover:bg-[#1e437a] text-white text-sm font-semibold transition"
                >
                  {currentIdx + 1 < questions.length ? "Câu tiếp theo" : "Xem kết quả"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
          Chưa có câu hỏi Quiz cho chuyên đề này.
        </div>
      )}
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 py-12 text-center text-sm text-slate-500">
          Đang tải bộ câu hỏi...
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}
