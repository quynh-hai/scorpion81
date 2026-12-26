# Hướng dẫn bật đăng nhập Admin thật (Supabase) & Deploy

Trang web Scorpion81 đã tích hợp sẵn **Supabase Auth (Email/Mật khẩu)** và **PostgreSQL RLS** để chỉ tài khoản admin được cấp quyền mới sửa được cấu hình trực tuyến.

## Bước 1: Tạo dự án Supabase (miễn phí)
1. Đăng nhập [supabase.com](https://supabase.com) → **New project**.
2. Vào **SQL Editor** → dán toàn bộ nội dung file [`supabase/schema.sql`](supabase/schema.sql) → bấm **Run**.
3. Vào **Authentication → Users → Add user** → tạo tài khoản admin bằng **email & mật khẩu** của bạn (tick *Auto Confirm User*).
4. Quay lại **SQL Editor**, chạy lệnh cấp quyền admin cho email vừa tạo:
   ```sql
   insert into public.admin_users (email)
   values ('EMAIL_CUA_BAN@example.com')
   on conflict do nothing;
   ```
5. Vào **Project Settings → API** (hoặc **API Keys**), copy:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **anon / publishable key**

## Bước 2: Điền khóa vào trang web
Mở [`assets/js/supabase-config.js`](assets/js/supabase-config.js) và điền `url`, `anonKey`:

```js
window.SCORPION81_SUPABASE = {
  url: "https://xxxx.supabase.co",
  anonKey: "eyJhbGciOi...",
  table: "site_config",
  rowId: "default",
};
```

> **Bảo mật:** `anonKey` được thiết kế an toàn để đặt ở frontend vì **Row Level Security (RLS)** chỉ cho phép `SELECT` công khai và **chỉ cho phép ghi (`INSERT`/`UPDATE`) khi JWT thuộc email có trong `public.admin_users`**. Tuyệt đối **không** bao giờ đặt `service_role` key vào frontend.

## Bước 3: Deploy lên Cloudflare Pages hoặc Vercel (hoặc giữ GitHub Pages)
Vì dự án là web tĩnh zero-build nên deploy cực nhanh trên cả 3 nền tảng:

- **Cloudflare Pages**: Connect repo `quynh-hai/scorpion81` → Framework preset: `None` → Build command: *(trống)* → Build output directory: `/`.
- **Vercel**: Import repo `quynh-hai/scorpion81` → Framework Preset: `Other` → Build Command: *(trống)* → Output Directory: `.`.
- **GitHub Pages**: Settings → Pages → Branch `main` / `/ (root)`.

Sau khi deploy, mở `/admin/` → đăng nhập bằng email & mật khẩu Supabase → bấm **Lưu trực tuyến (Cloud)** là toàn bộ khách truy cập đều thấy thông tin mới ngay lập tức!
