# Hoang Tran — Training, Monitoring & Performance Notes

Blog cá nhân của Hoang Tran, viết về tập luyện, theo dõi vận động viên, bóng rổ và ra quyết định dựa trên dữ liệu.

## Công nghệ

- [Astro](https://astro.build/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Pagefind](https://pagefind.app/) — tìm kiếm tĩnh
- [Giscus](https://giscus.app/) — bình luận qua GitHub Discussions

## Cấu trúc thư mục

```text
src/
  config/site.ts          # Cấu hình site tập trung
  content/posts/          # Bài viết Markdown/MDX
  components/             # Component dùng chung
  layouts/                # Layout trang
  pages/                  # Route Astro
  styles/global.css       # Token màu, typography
public/                   # Tài nguyên tĩnh
```

## Chạy local

```bash
npm install
npm run dev
```

Truy cập: http://localhost:4321

> **Tìm kiếm trong dev**: Pagefind chỉ lập chỉ mục sau khi build. Chạy `npm run build` một lần để tìm kiếm hoạt động trên local. Sau khi sửa nội dung, chạy lại `npm run build` để cập nhật chỉ mục.

## Cách xuất bản bài viết

1. Tạo file `.md` hoặc `.mdx` trong `src/content/posts/`
2. Thêm frontmatter:

```yaml
---
title: "Tiêu đề bài viết"
description: "Mô tả SEO"
date: 2024-05-12
tags: ["HRV", "Monitoring"]
draft: false
comments: true
cover: "/images/cover.jpg"   # tùy chọn
---
```

3. Viết nội dung
4. `git commit` và `git push`

## Sơ đồ D2 trong bài viết

Trong file `.mdx`, import component và truyền mã D2 trực tiếp:

```mdx
import D2Diagram from '@/components/D2Diagram.astro';

<D2Diagram code={`monitoring -> decision: informs`} title="Vòng lặp ra quyết định" />
```

Hoặc import nội dung từ file `.d2` cạnh bài viết bằng `?raw`:

```mdx
import D2Diagram from '@/components/D2Diagram.astro';
import diagram from './monitoring-loop.d2?raw';

<D2Diagram src={diagram} />
```

D2 được biên dịch thành SVG trong lúc build, nên không cần JavaScript chạy ở trình duyệt.

## Bản nháp

Bài viết có `draft: true` sẽ:

- Hiển thị trong môi trường local
- Không xuất hiện trong danh sách, sitemap, RSS, và Pagefind
- Không bật bình luận

## Bình luận

Sử dụng Giscus. Theo mặc định bật cho bài viết đã xuất bản. Để tắt:

```yaml
comments: false
```

Bạn cần cấu hình `repo`, `repoId`, `categoryId` trong `src/config/site.ts`.

Để Giscus hoạt động trên GitHub:

1. Repository phải public và đã có ít nhất một commit.
2. Bật **Settings → Features → Discussions** cho repository.
3. Cài GitHub App [giscus](https://github.com/apps/giscus) cho repository.
4. Mở [giscus.app](https://giscus.app/), chọn `hoangftran/hoangtran-blog` và category `General`.
5. Copy `repoId` và `categoryId` được tạo vào `src/config/site.ts`.

Khi hai ID này còn rỗng, component sẽ không render script Giscus để tránh hiển thị lỗi cài đặt trên trang.

## Cấu hình site

Chỉnh sửa tiêu đề, mô tả, domain, liên kết xã hội và navigation trong:

```text
src/config/site.ts
```

## Chuyển domain về emrystran.com

1. Cập nhật `domain` trong `src/config/site.ts`
2. Kiểm tra file `public/_redirects` và `public/robots.txt`
3. Cấu hình domain trong Cloudflare Pages dashboard
