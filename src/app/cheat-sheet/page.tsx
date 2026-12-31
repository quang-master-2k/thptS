"use client";

import React, { useState } from "react";
import { FileText, Printer, CheckSquare, Square } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { MathBlock, MathText } from "@/components/MathText";
import { FINAL_10MIN_CHECKLIST, getProblemTypesByTopic } from "@/data";

export default function CheatSheetPage() {
  const { topics, problemTypes, settings } = useApp();
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(
    topics.map((t) => t.slug)
  );

  const toggleTopic = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const visibleTopics = topics.filter((t) => selectedSlugs.includes(t.slug));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Control Bar (hidden when printing) */}
      <div className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#16325B] dark:text-amber-400" />
            Tờ công thức bỏ túi (Cheat Sheet · In PDF A4)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Chọn các Bài muốn gom vào tờ tóm tắt rồi bấm <strong>In / Lưu PDF</strong> để ôn cấp tốc trước ngày thi.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {topics.map((t) => {
              const checked = selectedSlugs.includes(t.slug);
              return (
                <button
                  key={t.slug}
                  onClick={() => toggleTopic(t.slug)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                    checked
                      ? "bg-[#16325B] text-white border-[#16325B]"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="h-3.5 w-3.5 text-amber-300" />
                  ) : (
                    <Square className="h-3.5 w-3.5" />
                  )}
                  {t.code} ({t.score_weight.toFixed(1)}đ)
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm shadow-sm shrink-0 transition"
        >
          <Printer className="h-4 w-4" />
          In / Xuất PDF (A4)
        </button>
      </div>

      {/* Printable Document Sheet */}
      <div className="print-sheet-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-sm space-y-8">
        {/* Document Header */}
        <div className="border-b-2 border-[#16325B] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#16325B] dark:text-amber-400">
              {settings.site_name} · TỜ CÔNG THỨC CỐT LÕI ÔN THI VÀO 10 HÀ NỘI
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              TỔNG HỢP CÔNG THỨC &amp; BẢNG KHUNG 5 CHUYÊN ĐỀ (GDPT 2018)
            </h2>
          </div>
          <div className="text-xs text-slate-500 font-medium">
            Tổng điểm: 10,00 · Thời gian làm bài: 120 phút
          </div>
        </div>

        {/* Topics Loop */}
        {visibleTopics.map((topic) => {
          const items = getProblemTypesByTopic(problemTypes, topic.slug);
          return (
            <section
              key={topic.slug}
              className="print-break-inside-avoid space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800 last:border-b-0"
            >
              <div className="flex items-center justify-between bg-[#16325B] text-white px-4 py-2.5 rounded-xl">
                <h3 className="font-extrabold text-sm sm:text-base">
                  {topic.code.toUpperCase()}: {topic.title}
                </h3>
                <span className="text-xs font-extrabold text-amber-300">
                  {topic.score_weight.toFixed(2).replace(".", ",")} điểm
                </span>
              </div>

              {/* Core Formulas Grid */}
              <div className="grid sm:grid-cols-2 gap-3">
                {topic.cheat_sheet_items.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-3.5"
                  >
                    <div className="text-xs font-bold text-[#16325B] dark:text-amber-300 mb-1">
                      {item.title}
                    </div>
                    <MathBlock latex={item.formula} className="text-sm" />
                    {item.note && (
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                        <MathText text={item.note} />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Compact Quick-Lookup Table of Problem Types */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                  <thead>
                    <tr className="border-b border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                      <th className="py-2 pr-3 font-bold w-28">Dạng</th>
                      <th className="py-2 pr-3 font-bold">Nội dung chính</th>
                      <th className="py-2 font-bold">Khung công thức / Hướng xử lý nhanh</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {items.map((pt) => (
                      <tr key={pt.slug}>
                        <td className="py-2 pr-3 font-bold text-[#16325B] dark:text-amber-300 align-top whitespace-nowrap">
                          {pt.code}
                        </td>
                        <td className="py-2 pr-3 font-medium text-slate-800 dark:text-slate-200 align-top">
                          {pt.title}
                        </td>
                        <td className="py-2 text-slate-700 dark:text-slate-300 align-top">
                          <MathText text={pt.quiz_formula_hint} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}

        {/* Printable 10-Min Final Exam Checklist */}
        <section className="print-break-inside-avoid rounded-2xl border-2 border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 p-5 space-y-3">
          <h3 className="font-extrabold text-sm sm:text-base text-rose-900 dark:text-rose-300 uppercase">
            CHECKLIST RÀ SOÁT 10 PHÚT CUỐI TRONG PHÒNG THI (CHỐNG MẤT ĐIỂM OAN 0,25Đ)
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {FINAL_10MIN_CHECKLIST.map((item) => (
              <div
                key={item.code}
                className="rounded-xl bg-white dark:bg-slate-900 border border-rose-200/70 dark:border-rose-900/50 p-3 text-xs leading-relaxed"
              >
                <div className="font-extrabold text-[#16325B] dark:text-amber-300 mb-1">
                  {item.code}
                </div>
                <MathText text={item.check} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
