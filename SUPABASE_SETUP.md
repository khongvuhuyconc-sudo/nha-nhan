# Kết nối Supabase cho Cleanzy

Cleanzy đã có API `POST /api/bookings`, Drizzle schema và migration tạo hai bảng `bookings`, `staff_reviews`. Phần còn thiếu là một PostgreSQL database đang hoạt động và biến môi trường kết nối trên Vercel.

## 1. Tạo PostgreSQL trên Supabase

1. Mở https://supabase.com/ và đăng nhập.
2. Tạo một project mới cho Cleanzy. Lưu lại database password ở nơi an toàn.
3. Chờ project khởi tạo xong, mở mục **Connect** (hoặc **Project Settings → Database**).
4. Lấy PostgreSQL connection string. Với ứng dụng chạy trên Vercel, ưu tiên connection pooler phù hợp cho serverless (Transaction pooler nếu dùng cấu hình pooler của Supabase).
5. Không gửi database password hoặc connection string vào GitHub, mã frontend hay cuộc trò chuyện công khai.

## 2. Tạo các bảng trong Supabase

1. Trong Supabase, mở **SQL Editor** → **New query**.
2. Mở file migration trong repository:

   `netlify/database/migrations/20261015183043_create_bookings_and_staff_reviews/migration.sql`

3. Sao chép toàn bộ nội dung file SQL, dán vào SQL Editor và nhấn **Run**.

Migration tạo:
- `bookings`: thông tin khách hàng, dịch vụ, địa chỉ, lịch hẹn, giá, voucher và trạng thái đơn.
- `staff_reviews`: đánh giá nhân viên.
- Index hỗ trợ tra cứu đơn theo số điện thoại.

Có thể kiểm tra ở **Table Editor** để xác nhận hai bảng đã xuất hiện.

## 3. Kết nối Supabase với Vercel

1. Mở Vercel → project Cleanzy → **Settings → Environment Variables**.
2. Tạo biến:
   - **Name:** `DATABASE_URL`
   - **Value:** PostgreSQL connection string lấy từ Supabase.
   - **Environments:** Production (chọn thêm Preview/Development nếu cần).
3. Lưu biến môi trường.
4. Vào **Deployments**, redeploy deployment mới nhất để ứng dụng nhận biến vừa thêm.

Repository hiện đã đọc `DATABASE_URL`, `POSTGRES_URL` hoặc `POSTGRES_PRISMA_URL`. Nên dùng thống nhất `DATABASE_URL`.

## 4. Kiểm tra đặt lịch

1. Mở website Cleanzy đã deploy.
2. Tạo một đơn thử với thông tin liên hệ của bạn.
3. Khi API trả về thành công, website sẽ hiển thị mã tham chiếu.
4. Mở Supabase → **Table Editor → bookings** để xác nhận đơn mới được lưu.

Nếu API trả về lỗi 503:
- Kiểm tra biến `DATABASE_URL` đã được thêm đúng môi trường Vercel chưa.
- Kiểm tra connection string, mật khẩu và loại pooler.
- Kiểm tra hai bảng đã được tạo bằng migration chưa.
- Xem **Vercel → Logs** để đọc lỗi kết nối cụ thể.

## Lưu ý bảo mật

- Chỉ lưu connection string trong Vercel Environment Variables hoặc file môi trường local không commit.
- Không đặt connection string trong biến có tiền tố `VITE_`.
- Không đưa database password, Supabase service-role key hoặc thông tin bí mật vào mã frontend.
- API đặt lịch hiện kết nối PostgreSQL ở phía server. Không cần đưa database credential xuống trình duyệt.
