"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FileText,
  Filter,
  Search,
  Brain,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { getProblemTypesByTopic } from "@/data";
import { MathBlock, MathText } from "@/components/MathText";
import { ProblemTypeCard } from "@/components/ProblemTypeCard";

export default function TopicDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const { topics, problemTypes, progressMap } = useApp();

  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const topic = topics.find((t) => t.slug === slug);
  const allItems = useMemo(
    () => (slug ? getProblemTypesByTopic(problemTypes, slug) : []),
    [problemTypes, slug]
  );

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allItems.filter((item) => {
      const st = progressMap[item.slug]?.status ?? "not_started";
      if (statusFilter !== "all" && st !== statusFilter) return false;
      if (!q) return true;
      return [item.code, item.title, item.group_name, item.recognition_signs, ...item.keywords]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [allItems, progressMap, statusFilter, search]);

  // Group filtered items by group_name preserving order
  const groupedItems = useMemo(() => {
    const groups: { name: string; items: typeof filteredItems }[] = [];
    for (const item of filteredItems) {
      let existing = groups.find((g) => g.name === item.group_name);
      if (!existing) {
        existing = { name: item.group_name, items: [] };
        groups.push(existing);
      }
      existing.items.push(item);
    }
    return groups;
  }, [filteredItems]);

  if (!topic) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold">Không tìm thấy chuyên đề</h1>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#16325B] text-white text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay về trang chủ
        </Link>
      </div>
    );
  }

  const masteredCount = allItems.filter(
    (i) => progressMap[i.slug]?.status === "mastered"
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top breadcrumb & topic switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#16325B] dark:text-slate-400 dark:hover:text-amber-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Tất cả 5 Bài
        </Link>
        <div className="flex flex-wrap items-center gap-1.5">
          {topics.map((t) => (
            <Link
              key={t.slug}
              href={`/chuyen-de/${t.slug}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                t.slug === topic.slug
                  ? "bg-[#16325B] text-amber-300 shadow-sm"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#16325B]"
              }`}
            >
              {t.code} ({t.score_weight.toFixed(1)}đ)
            </Link>
          ))}
        </div>
      </div>

      {/* Main 2-column layout with Sticky Sidebar TOC */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Sticky Sidebar TOC (Desktop) */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-28 space-y-4 max-h-[calc(100vh-8rem)] overflow-y-auto pr-1">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#16325B] dark:text-amber-300">
                Mục lục {topic.code}
              </span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {masteredCount}/{allItems.length} vững
              </span>
            </div>

            <a
              href="#ly-thuyet"
              className="block px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-[#16325B]/10"
            >
              Phần I. Lý thuyết &amp; Công thức
            </a>

            <div className="space-y-1">
              {allItems.map((pt) => {
                const st = progressMap[pt.slug]?.status ?? "not_started";
                const dotColor =
                  st === "mastered"
                    ? "bg-emerald-500"
                    : st === "reviewing"
                    ? "bg-amber-400"
                    : "bg-slate-300 dark:bg-slate-600";
                return (
                  <a
                    key={pt.slug}
                    href={`#${pt.slug}`}
                    className="flex items-start gap-2 px-2.5 py-1.5 rounded-lg text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#16325B] dark:hover:text-amber-300 transition"
                  >
                    <span className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${dotColor}`} />
                    <span className="leading-snug">
                      <strong className="text-slate-800 dark:text-slate-100">{pt.code}:</strong>{" "}
                      {pt.title}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-1.5">
              <Link
                href={`/quiz?topic=${topic.slug}`}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#16325B] text-white text-xs font-semibold hover:bg-[#1e437a]"
              >
                <Brain className="h-3.5 w-3.5 text-amber-300" />
                Luyện Quiz {topic.code}
              </Link>
              <Link
                href="/cheat-sheet"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <FileText className="h-3.5 w-3.5 text-sky-600" />
                Tờ công thức in PDF
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-8">
          {/* Topic Banner */}
          <div className="rounded-3xl bg-[#16325B] text-white p-6 sm:p-8 shadow-md space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-amber-400 text-slate-950 font-extrabold uppercase">
                {topic.code} · {topic.score_weight.toFixed(2).replace(".", ",")} điểm
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/15 font-semibold">
                {allItems.length} tiểu dạng chi tiết
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-200 font-semibold inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Đã nắm vững {masteredCount}/{allItems.length}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              {topic.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {topic.exam_structure}
            </p>
          </div>

          {/* PART I: Core Theory & Formulas */}
          <section id="ly-thuyet" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-[#16325B] text-amber-400 flex items-center justify-center">
                <BookOpen className="h-4 w-4" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                PHẦN I. TỔNG HỢP LÝ THUYẾT &amp; CÔNG THỨC CỐT LÕI
              </h2>
            </div>

            <div className="space-y-4">
              {topic.theory_sections.map((sec) => (
                <div
                  key={sec.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4"
                >
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#16325B] dark:text-amber-300">
                      {sec.title}
                    </h3>
                    {sec.summary && (
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        <MathText text={sec.summary} />
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200 list-disc pl-5">
                    {sec.bullets.map((b, i) => (
                      <li key={i}>
                        <MathText text={b} />
                      </li>
                    ))}
                  </ul>

                  {sec.formulas && sec.formulas.length > 0 && (
                    <div className="grid sm:grid-cols-2 gap-3 pt-2">
                      {sec.formulas.map((f, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/20 p-3.5"
                        >
                          <div className="text-xs font-bold text-amber-900 dark:text-amber-300 mb-1">
                            {f.label}
                          </div>
                          <MathBlock
                            latex={f.latex}
                            className="text-slate-900 dark:text-slate-100"
                          />
                          {f.note && (
                            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                              <MathText text={f.note} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* PART II: Filter & Detailed Problem Types */}
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                PHẦN II. PHÂN LOẠI CHI TIẾT {allItems.length} TIỂU DẠNG
              </h2>
            </div>

            {/* Filter bar */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={`Lọc nhanh trong ${topic.code}...`}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#16325B]"
                />
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <Filter className="h-4 w-4 text-slate-400 mr-1 hidden sm:block" />
                {[
                  { id: "all", label: "Tất cả" },
                  { id: "not_started", label: "Chưa học" },
                  { id: "reviewing", label: "Cần ôn lại" },
                  { id: "mastered", label: "Đã vững" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setStatusFilter(opt.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      statusFilter === opt.id
                        ? "bg-[#16325B] text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {groupedItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500">
                Không có tiểu dạng nào khớp với bộ lọc hiện tại.
              </div>
            ) : (
              groupedItems.map((group) => (
                <div key={group.name} className="space-y-4">
                  <div className="sticky top-16 z-10 py-2 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-sm">
                    <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-[#16325B] dark:text-amber-300 border-l-4 border-amber-400 pl-3">
                      {group.name}
                    </h3>
                  </div>
                  <div className="space-y-6">
                    {group.items.map((item) => (
                      <ProblemTypeCard key={item.slug} item={item} />
                    ))}
                  </div>
                </div>
              ))
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
