# Cleanzy

**Cleanzy** là dịch vụ dọn dẹp nhà cửa theo giờ, mang đến giải pháp chăm sóc không gian sống tiện lợi cho các gia đình, căn hộ và nhà phố.

Chúng tôi hiểu rằng cuộc sống bận rộn khiến bạn không có nhiều thời gian dành cho việc nhà. Vì vậy, Cleanzy ra đời với mong muốn giúp bạn tiết kiệm thời gian, giảm bớt áp lực công việc nhà và tận hưởng một không gian sống sạch sẽ, thoáng đãng hơn.

Với đội ngũ nhân viên tận tâm, quy trình làm việc rõ ràng và mức giá minh bạch, Cleanzy luôn hướng đến trải nghiệm dịch vụ thuận tiện, chu đáo và đáng tin cậy.

**Cleanzy** – Sạch không gian, nhẹ cuộc sống.

## Tính năng

- **Giới thiệu dịch vụ** — Thông tin dự án và cam kết với khách hàng.
- **Mô tả dịch vụ theo diện tích** — 2 giờ ≈ 55 m², 3 giờ ≈ 85 m², 4 giờ ≈ 105 m².
- **Đặt lịch & báo giá** — Giá 160.000đ / 210.000đ / 270.000đ cho các gói 2 / 3 / 4 giờ; phụ phí cuối tuần, sau 17:00 và vệ sinh kỹ. Yêu cầu được lưu vào PostgreSQL với mã tham chiếu.
- **Voucher khách quen** — Giảm 5% từ lần đặt thứ 3, 10% từ lần thứ 6 và 15% từ lần thứ 10.
- **Chăm sóc khách hàng** — Khách hàng có thể chấm sao và nhận xét nhân viên.

## Công nghệ

- TanStack Start (React 19, TanStack Router, Vite)
- Nitro Vite plugin cho API/server functions trên Vercel
- PostgreSQL với Drizzle ORM
- lucide-react và CSS thuần trong `src/site.css`

## Triển khai trên Vercel

1. Import repository này vào Vercel và chọn Framework Preset **TanStack Start**.
2. Trong Project Settings → Environment Variables, thêm `DATABASE_URL` hoặc `POSTGRES_URL` với connection string của cơ sở dữ liệu PostgreSQL.
3. Tạo các bảng và index bằng SQL trong `netlify/database/migrations/20261015183043_create_bookings_and_staff_reviews/migration.sql` trên cơ sở dữ liệu mới.
4. Redeploy sau khi thêm biến môi trường.

Không đặt connection string trong biến có tiền tố `VITE_`, vì biến này có thể bị đưa vào mã frontend.

## Video giới thiệu

Đặt video MP4 tại `public/videos/cleanzy-gioi-thieu.mp4`. Website đã tham chiếu đúng đường dẫn này trong phần video giới thiệu.

## Chạy trên máy

```bash
pnpm install
pnpm dev
```

## Hướng phát triển tiếp

- Trang quản trị để xem, xác nhận hoặc hủy yêu cầu đặt lịch (cần đăng nhập).
- Chỉ tính các lần đặt đã hoàn thành vào hạng voucher khi có trạng thái xác nhận.
- Chỉ cho phép đánh giá nhân viên đã thực sự phục vụ (gắn với mã yêu cầu).
