"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Crown,
  Database,
  Edit3,
  Eye,
  Lock,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
  Unlock,
  Users,
  X,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { MathText } from "@/components/MathText";
import { createClient } from "@/lib/supabase/client";
import type { DifficultyLevel, ProblemType, UserProfile } from "@/types/math";

type AdminTab = "content" | "settings" | "users";

function createBlankProblemType(topicSlug: string, nextOrder: number): ProblemType {
  const slug = `${topicSlug}-dang-${Date.now().toString().slice(-4)}`;
  return {
    topic_slug: topicSlug,
    slug,
    code: `Dạng ${nextOrder}`,
    group_name: "Nhóm mới",
    title: "Tên tiểu dạng mới",
    sub_score: "0,50 điểm",
    difficulty: "trung-binh",
    exam_years: ["2025"],
    keywords: [],
    recognition_signs: "Nhập dấu hiệu nhận biết đề bài (hỗ trợ LaTeX dạng $x^2 + y^2$).",
    method_steps: ["Bước 1: Chọn ẩn & đặt điều kiện.", "Bước 2: Thiết lập công thức."],
    traps: ["Cảnh báo lỗi sai hay gặp khi chấm thi."],
    example: {
      prompt: "Nhập đề bài ví dụ minh họa tại đây.",
      steps: [
        { label: "Bước 1", points: "+0,25đ", content: "Trình bày bước 1..." },
        { label: "Bước 2", points: "+0,25đ", content: "Trình bày bước 2..." },
      ],
      conclusion: "Kết luận đáp số.",
    },
    practice_exercises: [
      {
        id: `${slug}-ex1`,
        prompt: "Bài tập tự luyện 1...",
        hint: "Gợi ý hướng giải...",
        answer: "Đáp số...",
      },
    ],
    quiz_prompt: "Đề bài ngắn cho Mini-Quiz nhìn đề đoán dạng...",
    quiz_formula_hint: "Công thức khung gợi ý sau khi trả lời Quiz...",
    is_vip: false,
    sort_order: nextOrder,
  };
}

export default function AdminPage() {
  const {
    isAdmin,
    supabaseReady,
    dataSource,
    localAdminMode,
    toggleLocalAdminMode,
    topics,
    problemTypes,
    settings,
    saveSettings,
    saveProblemType,
    deleteProblemType,
    seedDefaultsToSupabase,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>("content");
  const [selectedTopicSlug, setSelectedTopicSlug] = useState<string>("bai-3");
  const [editing, setEditing] = useState<ProblemType | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Settings draft
  const [settingsDraft, setSettingsDraft] = useState(settings);
  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  // Users management state (Supabase)
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    if (tab !== "users" || !supabaseReady || !isAdmin) return;
    const supabase = createClient();
    if (!supabase) return;

    setLoadingUsers(true);
    supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) setUsers(data as UserProfile[]);
        setLoadingUsers(false);
      });
  }, [tab, supabaseReady, isAdmin]);

  const handleToggleUserPlan = async (u: UserProfile) => {
    const supabase = createClient();
    if (!supabase) return;
    const nextPlan = u.plan === "vip" ? "free" : "vip";
    const { error } = await supabase
      .from("profiles")
      .update({ plan: nextPlan })
      .eq("id", u.id);
    if (!error) {
      setUsers((prev) =>
        prev.map((item) => (item.id === u.id ? { ...item, plan: nextPlan } : item))
      );
      showToast(`Đã chuyển ${u.email} sang gói ${nextPlan.toUpperCase()}.`);
    }
  };

  if (!isAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-5">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-extrabold">Khu vực chỉ dành cho Admin</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {supabaseReady
            ? "Vui lòng đăng nhập bằng tài khoản Admin của bạn để chỉnh sửa nội dung, bật/tắt khóa VIP và quản lý học sinh."
            : "Web đang chạy chế độ cục bộ (chưa gắn Supabase). Bạn có thể bật chế độ Admin Preview cục bộ để xem và chỉnh sửa thử toàn bộ CMS ngay bây giờ."}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {!supabaseReady && !localAdminMode ? (
            <button
              onClick={toggleLocalAdminMode}
              className="px-5 py-2.5 rounded-xl bg-[#16325B] text-white text-sm font-bold hover:bg-[#1e437a]"
            >
              Bật chế độ Admin Preview cục bộ
            </button>
          ) : (
            <Link
              href="/auth"
              className="px-5 py-2.5 rounded-xl bg-[#16325B] text-white text-sm font-bold"
            >
              Đăng nhập tài khoản Admin
            </Link>
          )}
          <Link
            href="/"
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold"
          >
            Quay về Trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const topicItems = problemTypes
    .filter((pt) => pt.topic_slug === selectedTopicSlug)
    .sort((a, b) => a.sort_order - b.sort_order);

  const handleQuickToggleVip = async (pt: ProblemType) => {
    const res = await saveProblemType({ ...pt, is_vip: !pt.is_vip });
    if (res.ok) {
      showToast(
        `${pt.code} đã chuyển thành ${!pt.is_vip ? "Nội dung VIP" : "Miễn phí"}.`
      );
    }
  };

  const handleSaveEditor = async () => {
    if (!editing) return;
    const res = await saveProblemType(editing);
    if (res.ok) {
      showToast(`Đã lưu thay đổi cho ${editing.code}!`);
      setEditing(null);
    } else {
      showToast(`Lỗi khi lưu: ${res.error}`);
    }
  };

  const handleDelete = async (pt: ProblemType) => {
    if (!window.confirm(`Xóa tiểu dạng "${pt.code}: ${pt.title}"?`)) return;
    const res = await deleteProblemType(pt.slug);
    if (res.ok) showToast(`Đã xóa ${pt.code}.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 text-white px-4 py-3 text-sm font-semibold shadow-xl flex items-center gap-2 border border-amber-400/50">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}

      {/* Admin Header */}
      <div className="rounded-3xl bg-[#16325B] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            Bảng điều khiển Admin duy nhất · Nguồn dữ liệu:{" "}
            {dataSource === "supabase" ? "Supabase Postgres (Live)" : "LocalStorage Preview"}
          </div>
          <h1 className="text-2xl font-extrabold">Quản trị Nội dung &amp; Gói VIP</h1>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950/35 p-1 rounded-xl">
          {[
            { id: "content" as AdminTab, label: "Nội dung 5 Bài", icon: Edit3 },
            { id: "settings" as AdminTab, label: "Công tắc Free / VIP", icon: Settings },
            { id: "users" as AdminTab, label: "Tài khoản học sinh", icon: Users },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                tab === id
                  ? "bg-amber-400 text-slate-950"
                  : "text-slate-200 hover:bg-white/10"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: CONTENT CMS */}
      {tab === "content" && (
        <div className="space-y-5">
          {/* Topic Selector & Add Button */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {topics.map((t) => (
                <button
                  key={t.slug}
                  onClick={() => setSelectedTopicSlug(t.slug)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    selectedTopicSlug === t.slug
                      ? "bg-[#16325B] text-amber-300 shadow-sm"
                      : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {t.code} ({problemTypes.filter((p) => p.topic_slug === t.slug).length} dạng)
                </button>
              ))}
            </div>

            <button
              onClick={() =>
                setEditing(
                  createBlankProblemType(selectedTopicSlug, topicItems.length + 1)
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition"
            >
              <Plus className="h-4 w-4" />
              Thêm tiểu dạng mới
            </button>
          </div>

          {/* Problem Types List */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {topicItems.map((pt) => (
                <div
                  key={pt.slug}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-extrabold text-[#16325B] dark:text-amber-300">
                        {pt.code}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">{pt.sub_score}</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">{pt.group_name}</span>
                    </div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">
                      {pt.title}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleQuickToggleVip(pt)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                        pt.is_vip
                          ? "bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300"
                          : "bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
                      }`}
                      title="Gắn/Gỡ nhãn VIP cho dạng này"
                    >
                      {pt.is_vip ? (
                        <>
                          <Crown className="h-3.5 w-3.5 text-amber-500" />
                          VIP
                        </>
                      ) : (
                        <>
                          <Unlock className="h-3.5 w-3.5 text-emerald-500" />
                          Free
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => setEditing(JSON.parse(JSON.stringify(pt)))}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#16325B] hover:bg-[#1e437a] text-white text-xs font-semibold transition"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Sửa + LaTeX
                    </button>

                    <button
                      onClick={() => handleDelete(pt)}
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                      title="Xóa tiểu dạng"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FREE / VIP GLOBAL SETTINGS + SUPABASE SEED */}
      {tab === "settings" && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-sm">
            <h2 className="text-lg font-extrabold">Cấu hình chung &amp; Công tắc Thu phí</h2>

            {/* Master Free Mode Switch */}
            <div className="rounded-2xl border-2 border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20 p-4 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  {settingsDraft.free_mode_enabled ? (
                    <Unlock className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Lock className="h-4 w-4 text-amber-600" />
                  )}
                  Chế độ Mở Miễn phí 100% toàn web
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Khi <strong>BẬT</strong>: mọi dạng bài (kể cả dạng gắn nhãn VIP) đều mở miễn phí. Khi sau này bạn muốn thu phí, chỉ cần <strong>TẮT</strong> công tắc này là toàn bộ các dạng VIP sẽ tự động khóa với tài khoản Free!
                </p>
              </div>
              <button
                type="button"
                aria-label="Bật hoặc tắt chế độ Mở Miễn phí 100% toàn web"
                onClick={() =>
                  setSettingsDraft((prev) => ({
                    ...prev,
                    free_mode_enabled: !prev.free_mode_enabled,
                  }))
                }
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors ${
                  settingsDraft.free_mode_enabled ? "bg-emerald-500" : "bg-slate-400"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition mt-1 ${
                    settingsDraft.free_mode_enabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Tên website
                </label>
                <input
                  type="text"
                  value={settingsDraft.site_name}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, site_name: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Dòng mô tả dưới tiêu đề
                </label>
                <input
                  type="text"
                  value={settingsDraft.site_tagline}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, site_tagline: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Thanh thông báo đầu trang
                </label>
                <textarea
                  rows={2}
                  value={settingsDraft.vip_banner_text}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, vip_banner_text: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <button
              onClick={async () => {
                const res = await saveSettings(settingsDraft);
                if (res.ok) showToast("Đã lưu cài đặt hệ thống!");
                else showToast(`Lỗi: ${res.error}`);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16325B] hover:bg-[#1e437a] text-white text-sm font-bold shadow-sm"
            >
              <Save className="h-4 w-4" />
              Lưu cài đặt
            </button>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-sm">
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <Database className="h-5 w-5 text-sky-600" />
              Đồng bộ Supabase Database
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Khi bạn tạo dự án Supabase mới, chỉ cần chạy file{" "}
              <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                supabase/migrations/001_initial_schema.sql
              </code>{" "}
              trong SQL Editor, điền khóa vào <code>.env.local</code>, nâng tài khoản của bạn lên{" "}
              <code>role = &apos;admin&apos;</code> rồi bấm nút bên dưới để đẩy toàn bộ 5 Bài (64 tiểu dạng) lên Postgres trong 1 giây!
            </p>
            <button
              disabled={!supabaseReady}
              onClick={async () => {
                const res = await seedDefaultsToSupabase();
                if (res.ok) showToast("Đã đồng bộ trọn bộ 5 Bài (64 dạng) lên Supabase!");
                else showToast(res.error || "Không thể đồng bộ.");
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-sm font-bold transition"
            >
              <Database className="h-4 w-4" />
              Đẩy dữ liệu chuẩn 5 Bài lên Supabase
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: USERS MANAGEMENT */}
      {tab === "users" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-sm">
          <h2 className="text-lg font-extrabold">Quản lý tài khoản học sinh (Free ↔ VIP)</h2>
          {!supabaseReady ? (
            <p className="text-sm text-slate-500">
              Danh sách người dùng thật sẽ hiển thị ngay sau khi bạn kết nối Supabase (<code>.env.local</code>).
            </p>
          ) : loadingUsers ? (
            <p className="text-sm text-slate-500">Đang tải danh sách tài khoản...</p>
          ) : users.length === 0 ? (
            <p className="text-sm text-slate-500">Chưa có tài khoản học sinh nào đăng ký.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500">
                    <th className="py-2 pr-4">Họ tên</th>
                    <th className="py-2 pr-4">Email</th>
                    <th className="py-2 pr-4">Vai trò</th>
                    <th className="py-2 pr-4">Gói tài khoản</th>
                    <th className="py-2 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td className="py-3 pr-4 font-medium">{u.full_name || "—"}</td>
                      <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{u.email}</td>
                      <td className="py-3 pr-4">
                        <span className="text-xs font-bold uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                            u.plan === "vip"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {u.plan}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        {u.role !== "admin" && (
                          <button
                            onClick={() => handleToggleUserPlan(u)}
                            className="px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            {u.plan === "vip" ? "Chuyển về Free" : "Nâng lên VIP"}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* SPLIT LIVE LATEX EDITOR MODAL */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="w-full max-w-6xl max-h-[92vh] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#16325B] text-white flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-amber-300 font-bold uppercase">
                  Trình soạn thảo LaTeX trực tiếp · Xem trước KaTeX song song
                </div>
                <h3 className="font-extrabold text-base">
                  {editing.code}: {editing.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSaveEditor}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold"
                >
                  <Save className="h-3.5 w-3.5" />
                  Lưu thay đổi
                </button>
                <button
                  onClick={() => setEditing(null)}
                  aria-label="Đóng trình soạn thảo"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Split Body: Left Form, Right Live KaTeX Preview */}
            <div className="flex-1 overflow-y-auto grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
              {/* Left: Editor Controls */}
              <div className="p-5 space-y-4 overflow-y-auto">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-500">Mã dạng</label>
                    <input
                      value={editing.code}
                      onChange={(e) => setEditing({ ...editing, code: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500">Trọng số điểm</label>
                    <input
                      value={editing.sub_score}
                      onChange={(e) => setEditing({ ...editing, sub_score: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-500">Tên dạng bài</label>
                  <input
                    value={editing.title}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-500">Nhóm</label>
                    <input
                      value={editing.group_name}
                      onChange={(e) => setEditing({ ...editing, group_name: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500">Độ khó</label>
                    <select
                      value={editing.difficulty}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          difficulty: e.target.value as DifficultyLevel,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                    >
                      <option value="co-ban">Cơ bản</option>
                      <option value="trung-binh">Thông hiểu</option>
                      <option value="van-dung">Vận dụng</option>
                      <option value="van-dung-cao">Vận dụng cao</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-bold py-2">
                      <input
                        type="checkbox"
                        checked={editing.is_vip}
                        onChange={(e) =>
                          setEditing({ ...editing, is_vip: e.target.checked })
                        }
                        className="h-4 w-4 rounded"
                      />
                      Đánh dấu VIP
                    </label>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-500">
                    Dấu hiệu nhận biết (dùng $...$ cho công thức Toán)
                  </label>
                  <textarea
                    rows={3}
                    value={editing.recognition_signs}
                    onChange={(e) =>
                      setEditing({ ...editing, recognition_signs: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-500">
                    Phương pháp &amp; các bước giải (mỗi dòng 1 bước)
                  </label>
                  <textarea
                    rows={4}
                    value={editing.method_steps.join("\n")}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        method_steps: e.target.value.split("\n"),
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-rose-600">
                    Cảnh báo bẫy mất điểm (mỗi dòng 1 bẫy)
                  </label>
                  <textarea
                    rows={3}
                    value={editing.traps.join("\n")}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        traps: e.target.value.split("\n").filter(Boolean),
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono"
                  />
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <label className="text-xs font-bold text-slate-500">
                    Ví dụ minh họa — Đề bài
                  </label>
                  <textarea
                    rows={3}
                    value={editing.example.prompt}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        example: { ...editing.example, prompt: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono"
                  />

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">
                        Các bước lời giải chuẩn biểu điểm
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            example: {
                              ...editing.example,
                              steps: [
                                ...editing.example.steps,
                                {
                                  label: `Bước ${editing.example.steps.length + 1}`,
                                  points: "+0,25đ",
                                  content: "",
                                },
                              ],
                            },
                          })
                        }
                        className="text-xs font-bold text-emerald-600 hover:underline"
                      >
                        + Thêm bước
                      </button>
                    </div>
                    {editing.example.steps.map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 space-y-2 bg-slate-50/50 dark:bg-slate-800/40"
                      >
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            value={st.label}
                            onChange={(e) => {
                              const steps = [...editing.example.steps];
                              steps[idx] = { ...steps[idx], label: e.target.value };
                              setEditing({
                                ...editing,
                                example: { ...editing.example, steps },
                              });
                            }}
                            placeholder="Tên bước"
                            className="col-span-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs"
                          />
                          <input
                            value={st.points ?? ""}
                            onChange={(e) => {
                              const steps = [...editing.example.steps];
                              steps[idx] = { ...steps[idx], points: e.target.value };
                              setEditing({
                                ...editing,
                                example: { ...editing.example, steps },
                              });
                            }}
                            placeholder="+0,25đ"
                            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs"
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={st.content}
                          onChange={(e) => {
                            const steps = [...editing.example.steps];
                            steps[idx] = { ...steps[idx], content: e.target.value };
                            setEditing({
                              ...editing,
                              example: { ...editing.example, steps },
                            });
                          }}
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-mono"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-500">
                    Đề mẫu cho Mini-Quiz đoán dạng
                  </label>
                  <textarea
                    rows={2}
                    value={editing.quiz_prompt}
                    onChange={(e) =>
                      setEditing({ ...editing, quiz_prompt: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500">
                    Công thức khung hiển thị sau khi trả lời Quiz &amp; trong Cheat Sheet
                  </label>
                  <input
                    value={editing.quiz_formula_hint}
                    onChange={(e) =>
                      setEditing({ ...editing, quiz_formula_hint: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-mono"
                  />
                </div>
              </div>

              {/* Right: Live KaTeX Preview */}
              <div className="p-5 bg-slate-50 dark:bg-slate-950/60 overflow-y-auto space-y-5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  <Eye className="h-4 w-4" />
                  Xem trước trực tiếp (KaTeX Live Preview)
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 shadow-xs">
                  <div>
                    <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-amber-400 text-slate-950 mr-2">
                      {editing.code}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {editing.sub_score}
                    </span>
                    <h4 className="font-bold text-base mt-1.5">{editing.title}</h4>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-bold text-[#16325B] dark:text-sky-300 uppercase">
                      1. Dấu hiệu nhận biết
                    </div>
                    <div className="text-sm leading-relaxed">
                      <MathText text={editing.recognition_signs} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-bold text-[#16325B] dark:text-sky-300 uppercase">
                      2. Phương pháp giải
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-sm">
                      {editing.method_steps.map((s, i) => (
                        <li key={i}>
                          <MathText text={s} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  {editing.traps.length > 0 && (
                    <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 p-3 text-xs space-y-1 text-rose-900 dark:text-rose-200">
                      <div className="font-bold">⚠️ Bẫy mất điểm:</div>
                      {editing.traps.map((t, i) => (
                        <div key={i}>
                          • <MathText text={t} />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 p-4 space-y-2.5">
                    <div className="text-xs font-bold uppercase text-[#16325B] dark:text-amber-300">
                      3. Ví dụ &amp; Lời giải từng bước
                    </div>
                    <div className="text-sm font-medium">
                      <MathText text={editing.example.prompt} />
                    </div>
                    <div className="space-y-2">
                      {editing.example.steps.map((st, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg bg-white dark:bg-slate-900 border-l-4 border-l-emerald-500 p-2.5 text-sm"
                        >
                          <div className="flex justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                            <span>{st.label}</span>
                            <span>{st.points}</span>
                          </div>
                          <MathText text={st.content} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
