# HƯỚNG DẪN CÀI ĐẶT & TRIỂN KHAI SẢN PHẨM ĐỒ ÁN CƠ SỞ NGÀNH

- **Đề tài:** Tìm hiểu và ứng dụng Bootstrap trong thiết kế giao diện Web Responsive
- **Sinh viên thực hiện:** Nguyễn Quốc Nam — **MSSV:** 110124128 — **Lớp:** DA24TTC
- **Giảng viên hướng dẫn:** TS. Đoàn Phước Miền
- **Địa chỉ Website trực tuyến (GitHub Pages):** https://nguyen-nam-tvu.github.io/csn-da24ttc-110124128-nguyenquocnam-webresponsive/

---

## 1. Yêu cầu môi trường
Sản phẩm là **Website tĩnh (HTML5 + CSS3 + Bootstrap 5.3.3 CDN + Vanilla JS ES6)**, không cần cài đặt cơ sở dữ liệu hay máy chủ Backend:
- Trình duyệt hiện đại: Google Chrome, Microsoft Edge hoặc Mozilla Firefox.
- Kết nối Internet (để nạp thư viện Bootstrap 5.3.3, Bootstrap Icons 1.11.3 và Google Fonts qua mạng CDN).
- *(Khuyến nghị khi chấm mã nguồn)* Visual Studio Code cài tiện ích **Live Server**.

---

## 2. Ba cách chạy sản phẩm

### Cách 1: Mở trực tiếp (nhanh nhất)
- Nhấp đúp tệp `index.html` ở thư mục gốc, **hoặc** chạy tệp `setup/chay-nhanh.bat` để tự mở `index.html` trên trình duyệt mặc định.

### Cách 2: Chạy qua Visual Studio Code + Live Server (khuyến nghị)
1. Tải mã nguồn về máy:
   ```bash
   git clone https://github.com/nguyen-nam-tvu/csn-da24ttc-110124128-nguyenquocnam-webresponsive.git
   ```
2. Mở thư mục dự án bằng **Visual Studio Code**.
3. Chuột phải vào `index.html` → chọn **Open with Live Server** (truy cập tại `http://127.0.0.1:5500/index.html`).

### Cách 3: Truy cập trực tuyến qua GitHub Pages (không cần cài đặt)
- Mở trực tiếp địa chỉ: https://nguyen-nam-tvu.github.io/csn-da24ttc-110124128-nguyenquocnam-webresponsive/

---

## 3. Sơ đồ luồng triển khai & Kiểm thử đa thiết bị

```text
Mã nguồn tĩnh (index.html + scr/CSS + scr/JS + scr/HTML + scr/IMG)
        │
        ├──► Chạy cục bộ (Trình duyệt / VS Code Live Server)
        └──► Đẩy nhánh main lên GitHub ──► GitHub Pages (HTTPS trực tuyến)
                                                    │
                                                    ▼
                    Kiểm thử Chrome DevTools (F12 → Ctrl + Shift + M)
              ┌───────────────────────┬───────────────────────┬───────────────────────┐
              │  Mobile (< 768px)     │  Tablet (768–991px)   │  Desktop (≥ 992px)    │
              │  375px (xs)           │  768px (md)           │  1280px (xl)          │
              │  1 cột + Menu gọn     │  2 cột + Sidebar gọn  │  3–4 cột + Sidebar    │
              └───────────────────────┴───────────────────────┴───────────────────────┘
```

## 4. Hướng dẫn kiểm chứng nhanh các tính năng chính
1. **Chế độ Sáng / Tối:** Nhấn nút **Tối / Sáng** trên thanh Navbar (trạng thái tự lưu trong `localStorage` đồng bộ cả 6 trang; hỗ trợ thêm tham số `?theme=dark` hoặc `?theme=light`).
2. **Bài 1 (`scr/HTML/grid.html`):** Kéo co giãn DevTools để xem Bộ đo Viewport đổi mốc `xs–xxl`, thử các nút đổi cột (`4/3/2 cột`) và khoảng rãnh Gutter (`.g-1`, `.g-3`, `.g-5`).
3. **Bài 2 (`scr/HTML/components.html`):** Thử Modal, Offcanvas, Toast, Accordion, Navs & Tabs, Carousel và lọc/tìm kiếm/lưu khóa học trong khối *Cổng Khóa học CNTT TVU*.
4. **Bài 3 (`scr/HTML/utilities.html`):** Thử 3 hộp chọn trên Bàn thử nghiệm Utility và quan sát Mục 3 đổi nhãn thiết bị thuần CSS (`0% JS`).
5. **Bài 4 (`scr/HTML/evaluation.html`):** Tương tác trực tiếp khung đối chứng **0% Bootstrap** (`246` dòng CSS + `50` dòng JS = `296` dòng so với `31` dòng Bootstrap 5.3).
6. **Bài 5 (`scr/HTML/feedback.html`):** Gửi biểu mẫu trống để kiểm tra `.form-floating` + `.needs-validation`, sau đó nhấn **Làm mới**.
