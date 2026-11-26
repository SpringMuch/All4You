# A Little World of Us — 365 Days, Countless Little Stories 🌸✨

Website tương tác chúc mừng sinh nhật phong cách **Pastel Dreamscape**, thiết kế **Mobile-First**, gồm **6 Chương (Chapters)** và **5 Trò chơi nhỏ (Minigames)**.

---

## 1. Cấu trúc thư mục

```text
All4You/
├── index.html          # Giao diện chính gồm HUD tiến trình, 6 Chapters & 3 Modals
├── css/
│   └── style.css       # Hệ thống thiết kế Pastel Dreamscape, 3D Flip, Responsive Mobile UX
├── js/
│   ├── data.js         # NỘI DUNG CÁ NHÂN HÓA (Ảnh kỷ niệm, câu hỏi bí mật, lời chúc)
│   ├── audio.js        # Nhạc nền Piano/Music Box & hiệu ứng âm thanh bằng Web Audio API
│   ├── particles.js    # Hệ thống hạt sáng, cánh hoa bay & pháo giấy Confetti (Canvas 2D)
│   ├── games.js        # Logic 5 Minigames tương tác trong Chapter 03
│   └── app.js          # Điều hướng chương, lưu tiến trình LocalStorage & hiệu ứng GSAP
└── assets/
    └── photos/         # Thư mục đặt ảnh kỷ niệm thật của bạn (tùy chọn)
```

---

## 2. Hướng dẫn thay đổi ảnh & nội dung cá nhân

Mọi nội dung văn bản, ngày tháng, ảnh kỷ niệm, câu hỏi bí mật và lời chúc đều nằm tập trung trong file **[`js/data.js`](js/data.js)**:

1. **Thay ảnh kỷ niệm ở Chapter 02 (`Remember When?`)**:
   - Bỏ ảnh của bạn vào thư mục `assets/photos/` (ví dụ `assets/photos/kyniem1.jpg`).
   - Mở `js/data.js`, tìm mục `chapter2.memories` và đổi trường `image`:
     ```js
     image: "assets/photos/kyniem1.jpg"
     ```
2. **Thay ảnh ghép hình ở Game 01 (`The Missing Pieces`)**:
   - Trong `js/data.js`, tìm `chapter3.game1Data.puzzleImage` và đổi thành đường dẫn ảnh bạn muốn ghép.
3. **Thay câu hỏi & lời nhắn bí mật ở Chapter 04 (`Things Only We Know`)**:
   - Chỉnh sửa mảng `chapter4.boxes` trong `js/data.js`.
4. **Thay lời chúc cuối ở Chapter 06 (`One More Chapter`)**:
   - Chỉnh sửa `chapter6.letterParagraphs` trong `js/data.js`.

---

## 3. Triển khai lên GitHub Pages

1. Đẩy toàn bộ mã nguồn lên một repository trên GitHub.
2. Vào **Settings** → **Pages**.
3. Tại mục **Build and deployment**, chọn nhánh `main` (thư mục `/root`) và nhấn **Save**.
4. Sau 1–2 phút, website của bạn sẽ sẵn sàng để gửi tặng!
