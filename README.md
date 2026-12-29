# Toán 10 Hà Nội Pro — Hệ thống Ôn thi Toán vào 10 THPT (GDPT 2018)

Nền tảng tổng hợp lý thuyết & phân dạng chi tiết **trọn bộ 5 Bài (38 tiểu dạng · 10,00 điểm)** chuẩn biểu điểm Sở GD&ĐT Hà Nội, xây dựng với **Next.js 15 + Tailwind CSS + KaTeX + Supabase**.

## Tính năng chính
- **Trọn bộ 5 chuyên đề (10,00 điểm):**
  - **Bài I (1,50đ):** Thống kê mô tả, tần số ghép nhóm & Xác suất đồng khả năng (4 tiểu dạng).
  - **Bài II (1,50đ):** Biểu thức chứa căn bậc hai & 7 dạng bài toán phụ kinh điển (8 tiểu dạng).
  - **Bài III (2,50đ):** Toán thực tế lập PT/HPT (8 dạng) & Định lý Viète (7 dạng) — **đầy đủ 15 tiểu dạng chuẩn hóa từ file gốc**.
  - **Bài IV (4,00đ):** Hình học không gian thực tế (Trụ/Nón/Cầu, Hệ thức lượng) & Hình học phẳng Đường tròn (7 tiểu dạng).
  - **Bài V (0,50đ):** Bài toán tối ưu thực tế (GDPT 2018) & Bất đẳng thức AM-GM, Cauchy-Schwarz (4 tiểu dạng).
- **Mở lời giải từng bước theo đúng biểu điểm Hà Nội** (`+0,25đ`, `+0,50đ`...) + **Cảnh báo bẫy mất điểm** + **Bài tập tự luyện có gợi ý ẩn**.
- **Checklist tiến độ 0 → 10 điểm** theo từng chuyên đề & Ghi chú cá nhân.
- **Mini-Quiz "Nhìn đề đoán Dạng"** + **Trang Tờ công thức bỏ túi (Cheat Sheet)** tối ưu in/xuất PDF khổ A4.
- **Đăng nhập (Email/Mật khẩu & Google OAuth)** + **Trang Quản trị Admin duy nhất (`/admin`)** với trình soạn thảo **LaTeX xem trước trực tiếp (KaTeX Live Preview)**, công tắc **Mở Miễn phí 100% / Kích hoạt khóa VIP**, và quản lý nâng cấp gói học sinh (`Free ↔ VIP`).

---

## Chạy cục bộ ngay lập tức
```bash
npm install
npm run dev
```
Mở `http://localhost:3000`. Khi chưa cấu hình `.env.local`, web tự chạy với dữ liệu chuẩn 5 Bài (38 dạng) và hỗ trợ nút **"Thử Admin"** trên thanh điều hướng để trải nghiệm toàn bộ CMS cục bộ.

---

## Kết nối Supabase & Kích hoạt tài khoản Admin duy nhất (3 bước)
1. Tạo project trên [Supabase](https://supabase.com), vào **SQL Editor** và chạy toàn bộ file:
   `supabase/migrations/001_initial_schema.sql`
2. Tạo file `.env.local` từ `.env.example` và điền:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<publishable-hoac-anon-key>
   ```
   *(Để bật Google OAuth: vào Supabase Dashboard → Authentication → Providers → Google, thêm Redirect URL `https://<domain>/auth/callback` và `http://localhost:3000/auth/callback`.)*
3. Đăng ký tài khoản của bạn trên `/auth`, sau đó chạy 1 dòng SQL trong Supabase SQL Editor để cấp quyền Admin duy nhất:
   ```sql
   update public.profiles
   set role = 'admin', plan = 'vip'
   where email = 'EMAIL_CUA_BAN@gmail.com';
   ```
4. Đăng nhập lại, vào `/admin` → tab **Công tắc Free / VIP** → bấm **"Đẩy dữ liệu chuẩn 5 Bài lên Supabase"**. Từ lúc này mọi chỉnh sửa nội dung và công tắc VIP sẽ lưu trực tiếp trên Postgres!
