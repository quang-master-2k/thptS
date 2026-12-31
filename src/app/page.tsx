"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  FileText,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import {
  computeEstimatedScore,
  EXAM_STRATEGY_PHASES,
  FINAL_10MIN_CHECKLIST,
} from "@/data";
import { MathText } from "@/components/MathText";

const QUICK_SEARCH_TAGS = [
  "xuôi dòng",
  "lối đi",
  "lãi suất kép",
  "làm chung",
  "Viète",
  "hạ bậc",
  "kẹp khoảng",
  "tứ giác nội tiếp",
  "hình trụ",
  "doanh thu",
  "chọn điểm rơi",
];

const TOPIC_ACCENTS: Record<string, string> = {
  "bai-1": "from-teal-600 to-emerald-700",
  "bai-2": "from-sky-600 to-blue-700",
  "bai-3": "from-[#16325B] to-indigo-800",
  "bai-4": "from-violet-600 to-purple-800",
  "bai-5": "from-amber-600 to-rose-700",
};

export default function HomePage() {
  const { topics, problemTypes, progressMap, settings } = useApp();
  const [query, setQuery] = useState("");

  const scoreInfo = useMemo(
    () => computeEstimatedScore(topics, problemTypes, progressMap),
    [topics, problemTypes, progressMap]
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return problemTypes
      .filter((pt) => {
        const haystack = [
          pt.code,
          pt.title,
          pt.group_name,
          pt.recognition_signs,
          ...pt.keywords,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 8);
  }, [query, problemTypes]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Hero + Score Meter */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F2443] via-[#16325B] to-[#1E3A6D] text-white p-6 sm:p-10 shadow-xl">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl pointer-events-none" />

        <div className="relative grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              Cấu trúc GDPT 2018 · Sở GD&amp;ĐT Hà Nội
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight">
              Tổng hợp chi tiết trọn bộ{" "}
              <span className="text-amber-300">5 Bài Toán vào 10 Hà Nội</span>
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
              {settings.site_tagline}. Hệ thống hóa đủ{" "}
              <strong className="text-white">{problemTypes.length} tiểu dạng</strong>{" "}
              kèm dấu hiệu nhận biết, mở lời giải từng bước chuẩn biểu điểm, cảnh báo bẫy mất điểm và luyện phản xạ đoán dạng.
            </p>

            {/* Quick CTA buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/chuyen-de/bai-3"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-md transition"
              >
                <BookOpen className="h-4 w-4" />
                Học ngay Bài III (15 dạng · 2,5đ)
              </Link>
              <Link
                href="/quiz"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition"
              >
                <Brain className="h-4 w-4 text-amber-300" />
                Quiz nhìn đề đoán dạng
              </Link>
              <Link
                href="/cheat-sheet"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition"
              >
                <FileText className="h-4 w-4 text-sky-300" />
                Tờ công thức in PDF
              </Link>
            </div>
          </div>

          {/* Interactive 0 -> 10 Point Progress Dashboard */}
          <div className="lg:col-span-5 rounded-2xl bg-slate-950/40 border border-white/15 p-5 backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
                <Target className="h-4 w-4" />
                Thang tiến độ điểm thi (0 → 10)
              </div>
              <span className="text-xs text-slate-300">
                {scoreInfo.masteredCount}/{scoreInfo.totalCount} dạng đã vững
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white">
                {scoreInfo.totalScore.toFixed(2)}
              </span>
              <span className="text-sm text-slate-300 font-medium">/ 10,00 điểm ước tính</span>
            </div>

            {/* Progress bar */}
            <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400 transition-all duration-500"
                style={{ width: `${Math.min(100, scoreInfo.totalScore * 10)}%` }}
              />
            </div>

            {/* Per-topic mini breakdown */}
            <div className="grid grid-cols-5 gap-2 pt-1">
              {topics.map((t) => {
                const st = scoreInfo.perTopic[t.slug] ?? {
                  earned: 0,
                  max: t.score_weight,
                  mastered: 0,
                  total: 0,
                };
                return (
                  <Link
                    key={t.slug}
                    href={`/chuyen-de/${t.slug}`}
                    className="rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 p-2 text-center transition"
                  >
                    <div className="text-[11px] font-bold text-amber-300">{t.code}</div>
                    <div className="text-xs font-extrabold text-white mt-0.5">
                      {st.earned.toFixed(1)}/{st.max.toFixed(1)}
                    </div>
                    <div className="text-[10px] text-slate-300">
                      {st.mastered}/{st.total} dạng
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Instant Search by Problem Clues */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Search className="h-5 w-5 text-[#16325B] dark:text-amber-400" />
              Tra cứu nhanh theo dấu hiệu đề bài
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Gõ từ khóa xuất hiện trong đề để nhảy thẳng tới đúng Dạng bài, Công thức &amp; Bẫy mất điểm.
            </p>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ví dụ: xuôi dòng, lối đi, lãi suất kép, kẹp khoảng, trị tuyệt đối, tứ giác nội tiếp, cắt 4 góc..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm focus:outline-none focus:ring-2 focus:ring-[#16325B] dark:focus:ring-amber-400"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {QUICK_SEARCH_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="text-xs px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#16325B] hover:text-[#16325B] dark:hover:border-amber-400 dark:hover:text-amber-300 transition"
            >
              {tag}
            </button>
          ))}
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-xs px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 font-medium"
            >
              Xóa tìm kiếm
            </button>
          )}
        </div>

        {query.trim() && (
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            {searchResults.length === 0 ? (
              <p className="text-sm text-slate-500">
                Không tìm thấy dạng nào khớp với &ldquo;{query}&rdquo;. Hãy thử từ khóa ngắn hơn (vd: &ldquo;Viète&rdquo;, &ldquo;hình nón&rdquo;).
              </p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {searchResults.map((pt) => {
                  const topic = topics.find((t) => t.slug === pt.topic_slug);
                  return (
                    <Link
                      key={pt.slug}
                      href={`/chuyen-de/${pt.topic_slug}#${pt.slug}`}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#16325B] dark:hover:border-amber-400 p-3.5 bg-slate-50/70 dark:bg-slate-800/50 transition group"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs mb-1">
                        <span className="font-bold text-[#16325B] dark:text-amber-300">
                          {topic?.code} · {pt.code}
                        </span>
                        <span className="text-slate-500">{pt.sub_score}</span>
                      </div>
                      <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-[#16325B] dark:group-hover:text-amber-300">
                        {pt.title}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1">
                        <MathText text={pt.recognition_signs} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 5 Topics Grid */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Cấu trúc trọn bộ 5 Bài thi vào 10 Hà Nội
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Tổng điểm 10,00 · Chọn từng chuyên đề để xem lý thuyết cốt lõi, phân dạng chi tiết và checklist tiến độ.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {topics.map((topic) => {
            const items = problemTypes.filter((p) => p.topic_slug === topic.slug);
            const stat = scoreInfo.perTopic[topic.slug] ?? {
              earned: 0,
              max: topic.score_weight,
              mastered: 0,
              total: items.length,
            };
            const pct = stat.total > 0 ? Math.round((stat.mastered / stat.total) * 100) : 0;
            const gradient = TOPIC_ACCENTS[topic.slug] ?? "from-[#16325B] to-slate-800";

            return (
              <Link
                key={topic.slug}
                href={`/chuyen-de/${topic.slug}`}
                className="group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${gradient} px-5 py-4 text-white`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-white/20">
                      {topic.code} {topic.time_allocation ? `· ${topic.time_allocation}` : ""}
                    </span>
                    <span className="text-sm font-extrabold text-amber-300">
                      {topic.score_weight.toFixed(2).replace(".", ",")} điểm
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mt-2 leading-snug">{topic.title}</h3>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {topic.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {items.slice(0, 3).map((pt) => (
                        <span
                          key={pt.slug}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {pt.code}
                        </span>
                      ))}
                      {items.length > 3 && (
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-semibold">
                          +{items.length - 3} dạng nữa
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        Đã vững {stat.mastered}/{stat.total} dạng
                      </span>
                      <span className="font-bold text-slate-700 dark:text-slate-200">{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between pt-1 text-sm font-semibold text-[#16325B] dark:text-amber-300">
                      <span>Xem chi tiết {items.length} tiểu dạng</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}

          {/* Bonus Action Card */}
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Ôn tập chủ động &amp; Luyện phản xạ
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Đọc lý thuyết xong hãy thử ngay Mini-Quiz &ldquo;Nhìn đề đoán Dạng&rdquo; trong 10 giây và tải Tờ công thức bỏ túi in A4 để ôn cấp tốc trước kỳ thi.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16325B] hover:bg-[#1e437a] text-white text-sm font-semibold transition"
              >
                <Brain className="h-4 w-4 text-amber-300" />
                Làm Mini-Quiz đoán dạng
              </Link>
              <Link
                href="/cheat-sheet"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-50 transition"
              >
                <FileText className="h-4 w-4 text-sky-600" />
                Mở Tờ công thức bỏ túi (PDF)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 120-Minute Exam Strategy & 10-Min Final Checklist */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Chiến lược phân bổ 120 phút chinh phục 8,5 – 9,5+ điểm
            </h2>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#16325B]/10 text-[#16325B] dark:bg-amber-400/15 dark:text-amber-300">
              Mục tiêu Top 1–2 Hà Nội
            </span>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {EXAM_STRATEGY_PHASES.map((phase) => (
              <div
                key={phase.phase}
                className={`rounded-xl border p-4 space-y-2.5 ${phase.colorClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-slate-800 dark:text-slate-100">
                    {phase.phase}
                  </span>
                  <span
                    className={`text-xs font-extrabold px-2 py-0.5 rounded-md shrink-0 ${phase.badgeClass}`}
                  >
                    {phase.target}
                  </span>
                </div>
                <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {phase.items.map((it, idx) => (
                    <li key={idx}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 p-5 sm:p-6 shadow-sm space-y-3.5">
          <h2 className="text-lg font-extrabold text-rose-900 dark:text-rose-300">
            Checklist 10 phút cuối phòng thi (Chống mất 0,25đ)
          </h2>
          <div className="space-y-2.5">
            {FINAL_10MIN_CHECKLIST.map((item) => (
              <div
                key={item.code}
                className="rounded-xl bg-white dark:bg-slate-900 border border-rose-200/70 dark:border-rose-900/50 p-3 text-xs sm:text-[13px] leading-relaxed"
              >
                <span className="font-extrabold text-[#16325B] dark:text-amber-300 mr-1.5">
                  {item.code}:
                </span>
                <MathText text={item.check} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
