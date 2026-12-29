"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Brain,
  FileText,
  GraduationCap,
  LogIn,
  LogOut,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  X,
  Crown,
} from "lucide-react";
import { useApp } from "./AppProvider";
import { computeEstimatedScore } from "@/data";

export function Navbar() {
  const pathname = usePathname();
  const {
    settings,
    topics,
    problemTypes,
    progressMap,
    user,
    profile,
    isAdmin,
    supabaseReady,
    localAdminMode,
    toggleLocalAdminMode,
    signOut,
    theme,
    toggleTheme,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scoreInfo = computeEstimatedScore(topics, problemTypes, progressMap);

  const navLinks = [
    { href: "/", label: "Tổng quan 5 Bài", icon: BookOpen },
    { href: "/quiz", label: "Quiz đoán dạng", icon: Brain },
    { href: "/cheat-sheet", label: "Tờ công thức PDF", icon: FileText },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      {/* Free Mode / VIP Announcement Strip */}
      <div className="bg-[#16325B] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-slate-950">
              {settings.free_mode_enabled ? "MIỄN PHÍ 100%" : "CHẾ ĐỘ PRO"}
            </span>
            <span className="text-slate-100">{settings.vip_banner_text}</span>
          </div>
          <div className="flex items-center gap-3 text-amber-300 font-semibold">
            <span>
              Mục tiêu: {scoreInfo.totalScore.toFixed(2)} / 10,00 điểm ({scoreInfo.masteredCount}/{scoreInfo.totalCount} dạng)
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="h-9 w-9 rounded-lg bg-[#16325B] text-amber-400 flex items-center justify-center shadow-sm group-hover:scale-105 transition">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="font-extrabold text-slate-900 dark:text-white tracking-tight text-base">
              {settings.site_name}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
              Ôn thi Toán vào 10 Hà Nội · GDPT 2018
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  active
                    ? "bg-[#16325B]/10 text-[#16325B] dark:bg-amber-400/15 dark:text-amber-300 font-semibold"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}

          {isAdmin && (
            <Link
              href="/admin"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                pathname.startsWith("/admin")
                  ? "bg-amber-500 text-slate-950"
                  : "bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Quản trị Admin
            </Link>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {!supabaseReady && (
            <button
              onClick={toggleLocalAdminMode}
              title="Bật/tắt chế độ xem trước quyền Admin cục bộ khi chưa gắn Supabase"
              className={`hidden sm:inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border font-medium transition ${
                localAdminMode
                  ? "border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {localAdminMode ? "Admin Preview: BẬT" : "Thử Admin"}
            </button>
          )}

          <button
            onClick={toggleTheme}
            aria-label="Đổi giao diện sáng/tối"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {user ? (
            <div className="hidden sm:flex items-center gap-2 pl-1">
              <div className="text-right leading-tight">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1 justify-end">
                  {profile?.full_name || user.email?.split("@")[0]}
                  {profile?.plan === "vip" && (
                    <Crown className="h-3.5 w-3.5 text-amber-500" />
                  )}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  {profile?.role === "admin"
                    ? "Admin"
                    : profile?.plan === "vip"
                    ? "Thành viên VIP"
                    : "Tài khoản Free"}
                </div>
              </div>
              <button
                onClick={signOut}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 hover:text-rose-600 hover:bg-rose-50 dark:text-slate-300 dark:hover:bg-rose-950/40 transition"
                title="Đăng xuất"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16325B] hover:bg-[#1e437a] text-white text-sm font-semibold shadow-sm transition"
            >
              <LogIn className="h-4 w-4" />
              Đăng nhập
            </Link>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            aria-label="Mở menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-2">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
            >
              <ShieldCheck className="h-4 w-4" />
              Quản trị Admin
            </Link>
          )}
          {!supabaseReady && (
            <button
              onClick={() => {
                toggleLocalAdminMode();
                setMobileOpen(false);
              }}
              className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700"
            >
              <ShieldCheck className="h-4 w-4 text-amber-500" />
              {localAdminMode ? "Tắt chế độ Admin Preview" : "Bật chế độ thử Admin CMS"}
            </button>
          )}
          {user ? (
            <button
              onClick={() => {
                signOut();
                setMobileOpen(false);
              }}
              className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50"
            >
              <LogOut className="h-4 w-4" />
              Đăng xuất ({user.email})
            </button>
          ) : (
            <Link
              href="/auth"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold bg-[#16325B] text-white"
            >
              <LogIn className="h-4 w-4" />
              Đăng nhập / Đăng ký
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
