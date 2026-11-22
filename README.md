# TÌM HIỂU VÀ ỨNG DỤNG BOOTSTRAP TRONG THIẾT KẾ GIAO DIỆN WEB RESPONSIVE

## 1. Thông tin chung
- **Học phần:** Thực tập Đồ án Cơ sở ngành Công nghệ Thông tin
- **Sinh viên thực hiện:** Nguyễn Quốc Nam — **MSSV:** 110124128 — **Lớp:** DA24TTC
- **Email:** quocnamtv2006@gmail.com
- **Điện thoại:** [Cập nhật số điện thoại liên hệ]
- **Giảng viên hướng dẫn:** TS. Đoàn Phước Miền
- **Địa chỉ Website trực tuyến (GitHub Pages):** https://nguyen-nam-tvu.github.io/csn-da24ttc-110124128-nguyenquocnam-webresponsive/

## 2. Hướng dẫn chạy sản phẩm cục bộ
1. Tải mã nguồn về máy (Clone hoặc giải nén tệp).
2. Mở thư mục dự án bằng Visual Studio Code.
3. Mở tệp `index.html` trực tiếp trên trình duyệt (Chrome, Edge, Firefox) hoặc chạy bằng tiện ích **Live Server** (`http://127.0.0.1:5500/index.html`).

## 3. Cấu trúc thư mục dự án (theo quy định Khoa CNTT 2026)
- `index.html`: Trang chủ — Tổng quan RWD, 3 trụ cột Bootstrap 5.3 và tiến trình phát triển các phiên bản.
- `scr/CSS/style.css`: Hệ thống biến màu chủ đạo TVU và chế độ Sáng/Tối (`[data-bs-theme="light" | "dark"]`) đạt chuẩn tương phản WCAG.
- `scr/JS/main.js`: Kịch bản dùng chung quản lý chế độ Sáng/Tối lưu vào `localStorage`.
- `scr/IMG/`: Bộ 6 hình ảnh khóa học phục vụ thực hành hình ảnh Responsive (`.ratio-16x9`, `.img-fluid`, `.object-fit-cover`).
- `scr/HTML/grid.html`: Bài 1 — Hệ thống Lưới 12 cột và Bộ đo Viewport & Breakpoint thời gian thực.
- `scr/HTML/components.html`: Bài 2 — Các Thành phần Giao diện tương tác (`Card`, `Modal`, `Offcanvas`, `Accordion`, `Carousel`, `Progress`).
- `scr/HTML/utilities.html`: Bài 3 — Hệ thống Lớp Tiện ích và Bàn thử nghiệm Utility trực tiếp.
- `scr/HTML/evaluation.html`: Bài 4 — Đánh giá, đối chiếu các phiên bản Bootstrap và so sánh công nghệ.
- `scr/HTML/feedback.html`: Bài 5 — Thực hành Biểu mẫu kiểm tra hợp lệ và Danh mục tài liệu chuẩn IEEE.
- `scr/HTML/showcase.html`: Bài 6 — Sản phẩm Ứng dụng thực tế (Cổng Khóa học CNTT TVU có hình ảnh Responsive, lọc danh mục, tìm kiếm, Modal và Offcanvas).
- `scr/HTML/benchmark.html`: Bài 7 — Trang Đối chứng thực nghiệm đo đếm số dòng mã thực tế giữa Bootstrap 5.3 và CSS/JS thuần.
- `scr/HTML/demo-vanilla-css.html`: Tệp mẫu đối chứng độc lập viết 100% bằng HTML5, CSS3 và Vanilla JS thuần (255 dòng CSS + 56 dòng JS, không dùng Bootstrap).
- `progress-report/`: Lưu trữ báo cáo tiến độ hằng tuần.
- `setup/`: Thư mục chứa tệp cài đặt/dữ liệu thử nghiệm (nếu có).
- `thesis/`: Lưu trữ báo cáo đồ án (`doc/`, `pdf/`, `html/`, `abs/`, `refs/`).
