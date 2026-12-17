# TÌM HIỂU VÀ ỨNG DỤNG BOOTSTRAP TRONG THIẾT KẾ GIAO DIỆN WEB RESPONSIVE

## 1. Thông tin chung
- **Học phần:** Thực tập Đồ án Cơ sở ngành Công nghệ Thông tin
- **Sinh viên thực hiện:** Nguyễn Quốc Nam — **MSSV:** 110124128 — **Lớp:** DA24TTC
- **Điện thoại:** 0399302691 — **Email:** quocnamtv2006@gmail.com
- **Giảng viên hướng dẫn:** TS. Đoàn Phước Miền
- **Địa chỉ Website trực tuyến (GitHub Pages):** https://nguyen-nam-tvu.github.io/csn-da24ttc-110124128-nguyenquocnam-webresponsive/

## 2. Hướng dẫn chạy sản phẩm cục bộ
1. Tải mã nguồn về máy (Clone hoặc giải nén tệp).
2. Mở thư mục dự án bằng Visual Studio Code.
3. Mở tệp `index.html` trực tiếp trên trình duyệt (Chrome, Edge, Firefox), chạy tệp `setup/chay-nhanh.bat`, hoặc chạy bằng tiện ích **Live Server** (`http://127.0.0.1:5500/index.html`). Xem chi tiết tại `setup/HUONG_DAN_CAI_DAT.md`.

## 3. Cấu trúc 6 chuyên trang theo Đề cương chi tiết
- `index.html`: Trang chủ — Tổng quan RWD, 3 trụ cột Bootstrap 5.3 và tiến trình phát triển các phiên bản.
- `scr/HTML/grid.html`: Bài 1 — Hệ thống Lưới 12 cột, Bộ đo Viewport & Breakpoint thời gian thực, chuyển đổi cấu hình cột và khoảng rãnh Gutter (`.g-1`, `.g-3`, `.g-5`).
- `scr/HTML/components.html`: Bài 2 — Thành phần UI (`Breadcrumb`, `Card`, `Modal`, `Offcanvas`, `Toast`, `Accordion`, `Navs & Tabs`, `Carousel`, `Progress`) kèm khối **Ứng dụng thực tế: Cổng Khóa học CNTT TVU** (6 ảnh `scr/IMG/` với `loading="lazy"`, lọc danh mục, tìm kiếm, lưu khóa học).
- `scr/HTML/utilities.html`: Bài 3 — Hệ thống Lớp Tiện ích, Bàn thử nghiệm Utility trực tiếp và thực hành Display Responsive (`.d-none`/`.d-md-block`/`.d-lg-block`), Flexbox, màu ngữ nghĩa và định vị huy hiệu.
- `scr/HTML/evaluation.html`: Bài 4 — Đánh giá, đối chiếu các phiên bản Bootstrap, đo đếm định lượng thực tế (31 so với 296 dòng = giảm 89,5%) và khung xem trước đối chứng **CSS3/JS Thuần (0% Bootstrap)**.
- `scr/HTML/feedback.html`: Bài 5 — Thực hành Biểu mẫu nhãn nổi (`.form-floating`), kiểm tra hợp lệ (`.needs-validation`) và Danh mục tài liệu chuẩn IEEE.
- `scr/CSS/style.css` & `scr/JS/main.js`: Hệ thống biến màu chủ đạo TVU chuẩn tương phản WCAG và kịch bản dùng chung chế độ Sáng/Tối.

## 4. Cấu trúc thư mục nộp bài chuẩn Khoa CNTT
- `progress-report/`: Báo cáo tiến độ thực hiện đồ án (`BAO_CAO_TIEN_DO.docx`).
- `setup/`: Hướng dẫn cài đặt/triển khai (`HUONG_DAN_CAI_DAT.md`) và tệp mở nhanh (`chay-nhanh.bat`).
- `thesis/doc/`: Bản Word quyển báo cáo (`CuonBaoCaoCSN.docx`), đề cương chi tiết và báo cáo tiến độ.
- `thesis/pdf/`: Bản PDF quyển báo cáo (`CuonBaoCaoCSN.pdf`), đề cương chi tiết và Poster (`Poster.pdf`).
- `thesis/abs/`: Slide trình chiếu bảo vệ đồ án (`Slide_BaoCaoCSN.pptx`).
- `thesis/refs/`: Danh mục 10 tài liệu tham khảo chuẩn IEEE (`00_DanhMuc_TaiLieuThamKhao_IEEE.pdf`, `references.bib`), 6 phiếu tóm tắt tham khảo (`[01]`–`[06]`) và 4 tài liệu mở toàn văn PDF (`[07]`–`[10]`).
