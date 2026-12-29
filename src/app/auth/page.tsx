"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  User,
  AlertCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useApp } from "@/components/AppProvider";

export default function AuthPage() {
  const router = useRouter();
  const { supabaseReady, user, profile, localAdminMode, toggleLocalAdminMode } = useApp();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg("Chưa cấu hình biến môi trường Supabase trong .env.local.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) {
          setErrorMsg(error.message);
        } else {
          router.push("/");
          router.refresh();
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName.trim() || email.split("@")[0] },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) {
          setErrorMsg(error.message);
        } else if (data.session) {
          router.push("/");
          router.refresh();
        } else {
          setSuccessMsg(
            "Đăng ký thành công! Bạn có thể đăng nhập ngay bây giờ."
          );
          setMode("login");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    const supabase = createClient();
    if (!supabase) {
      setErrorMsg("Chưa cấu hình Supabase trong .env.local.");
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) setErrorMsg(error.message);
  };

  if (user) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 text-center space-y-4 shadow-sm">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-extrabold">Bạn đã đăng nhập</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Email: <strong>{user.email}</strong>
            <br />
            Vai trò: <strong>{profile?.role === "admin" ? "Quản trị viên (Admin)" : "Học sinh"}</strong>{" "}
            · Gói: <strong className="uppercase">{profile?.plan ?? "free"}</strong>
          </p>
          <div className="flex flex-col gap-2 pt-2">
            <Link
              href="/"
              className="px-4 py-2.5 rounded-xl bg-[#16325B] text-white text-sm font-semibold"
            >
              Vào học ngay
            </Link>
            {profile?.role === "admin" && (
              <Link
                href="/admin"
                className="px-4 py-2.5 rounded-xl bg-amber-400 text-slate-950 text-sm font-bold"
              >
                Mở trang Quản trị Admin
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-10 sm:py-14 space-y-6">
      <div className="text-center space-y-2">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-[#16325B] text-amber-400 flex items-center justify-center shadow-md">
          <GraduationCap className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {mode === "login" ? "Đăng nhập tài khoản" : "Tạo tài khoản miễn phí"}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Đồng bộ tiến độ ôn tập 0 → 10 điểm, lưu lịch sử Quiz và sẵn sàng mở khóa VIP sau này.
        </p>
      </div>

      {!supabaseReady && (
        <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 space-y-3 text-sm">
          <div className="flex items-start gap-2 text-amber-900 dark:text-amber-200 font-semibold">
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>Chưa kết nối Supabase (.env.local)</span>
          </div>
          <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
            Web đang chạy ở chế độ cục bộ (toàn bộ 5 Bài vẫn học và lưu tiến độ bình thường). Bạn có thể bật chế độ{" "}
            <strong>Admin Preview</strong> để trải nghiệm ngay trình soạn thảo nội dung &amp; công tắc VIP trong <code>/admin</code>!
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                if (!localAdminMode) toggleLocalAdminMode();
                router.push("/admin");
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16325B] text-white text-xs font-bold hover:bg-[#1e437a]"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
              Vào thử Trang Quản trị Admin ngay
            </button>
          </div>
        </div>
      )}

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-sm space-y-5">
        {/* Mode Switch */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setErrorMsg(null);
            }}
            className={`py-2 rounded-lg text-sm font-bold transition ${
              mode === "login"
                ? "bg-white dark:bg-slate-900 text-[#16325B] dark:text-amber-300 shadow-xs"
                : "text-slate-500"
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setErrorMsg(null);
            }}
            className={`py-2 rounded-lg text-sm font-bold transition ${
              mode === "register"
                ? "bg-white dark:bg-slate-900 text-[#16325B] dark:text-amber-300 shadow-xs"
                : "text-slate-500"
            }`}
          >
            Đăng ký
          </button>
        </div>

        {/* Google OAuth */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 transition"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
            />
          </svg>
          Tiếp tục với Google
        </button>

        <div className="relative flex items-center">
          <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
          <span className="px-3 text-xs text-slate-400">hoặc dùng Email</span>
          <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Họ và tên
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nguyễn Minh Anh"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#16325B]"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ban@gmail.com"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#16325B]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 6 ký tự"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#16325B]"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-300">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs text-emerald-800 dark:text-emerald-300">
              {successMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#16325B] hover:bg-[#1e437a] disabled:opacity-60 text-white font-bold text-sm shadow-sm transition"
          >
            {loading
              ? "Đang xử lý..."
              : mode === "login"
              ? "Đăng nhập"
              : "Tạo tài khoản"}
          </button>
        </form>
      </div>
    </div>
  );
}
