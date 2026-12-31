import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { Navbar } from "@/components/Navbar";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Toán 10 Hà Nội Pro — Trọn bộ 5 Bài thi vào lớp 10 THPT (GDPT 2018)",
  description:
    "Hệ thống tổng hợp lý thuyết, 63+ tiểu dạng chi tiết theo đúng biểu điểm Sở GD&ĐT Hà Nội (GDPT 2018), lời giải mở từng bước, bẫy mất điểm, Quiz đoán dạng và Tờ công thức bỏ túi in PDF.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${beVietnamPro.className} min-h-screen flex flex-col`}>
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 py-8 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Toán 10 Hà Nội Pro
                </span>{" "}
                · Cấu trúc GDPT 2018 (Bài I → Bài V · 10,00 điểm)
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span>Biên soạn chuẩn biểu điểm Sở GD&amp;ĐT Hà Nội</span>
                <span>·</span>
                <span>Công thức hiển thị bằng KaTeX</span>
              </div>
            </div>
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
