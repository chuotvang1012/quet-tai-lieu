# Quét tài liệu

Web app quét giấy tờ bằng điện thoại: chụp liên tiếp nhiều trang, tự căn, làm phẳng, lưu thành PDF. Ảnh được xử lý ngay trên máy người dùng, không gửi lên máy chủ.

## Cách dùng

1. Mở link ứng dụng bằng Safari (iPhone) hoặc Chrome (Android).
2. iPhone: bấm **Chia sẻ → Thêm vào MH chính**. Android: bấm **⋮ → Thêm vào màn hình chính**.
3. Mở từ biểu tượng, bấm **Chụp**, cho phép dùng camera, chụp xong bấm **Hoàn tất** rồi **Lưu PDF**.

## Tính năng

- Khung ngắm trực tiếp, nhận ra tờ giấy và tự chụp khi giữ yên máy
- Tự cắt nền, nắn phối cảnh, bám mép giấy cong, nhận tờ gấp đôi
- Tự xoay đúng chiều chữ (trang có nhiều chữ), kéo dòng chữ và ô ly cho thẳng
- Bốn kiểu màu: rõ chữ giữ màu, đen trắng, xám, ảnh gốc
- Chỉnh 4 góc, xoay, đổi thứ tự, xóa trang
- Xuất PDF (khổ A4 hoặc vừa khít ảnh) và JPG
- Thêm được vào màn hình chính, mở được khi mất mạng

## Cấu trúc

| Tệp | Nội dung |
|---|---|
| `index.html` | Toàn bộ giao diện và mã xử lý ảnh (hàm `core`) |
| `sw.js` | Lưu ứng dụng để chạy khi mất mạng |
| `manifest.webmanifest` | Tên, biểu tượng, cách hiển thị khi cài ra màn hình chính |
| `icon-*.png` | Biểu tượng |
| `fonts/` | Phông Be Vietnam Pro, giấy phép trong `fonts/LICENSE.txt` |

Không dùng thư viện ngoài, không cần bước biên dịch.

## Chạy thử trên máy tính

```bash
python3 -m http.server 8000
```

Mở `http://localhost:8000`. Camera chỉ hoạt động trên `localhost` hoặc địa chỉ `https`.

## Đưa lên GitHub Pages

Vào **Settings → Pages**, mục **Source** chọn **Deploy from a branch**, chọn nhánh **main**, thư mục **/ (root)**, rồi bấm **Save**.

## Khi cập nhật

`index.html` tự lấy bản mới khi có mạng. Nếu thay biểu tượng, phông hoặc manifest, đổi `quet-v1` trong `sw.js` thành `quet-v2`, `quet-v3`… để máy người dùng tải lại.

## Giới hạn đã biết

- Chữ in sát mép giấy có thể bị xóa lẹm. Khi đó dùng kiểu "Ảnh gốc".
- Phần chữ khuất trong gáy sách không khôi phục được.
- Trang chưa xuất chỉ lưu tạm trong trình duyệt, nên lưu PDF ngay sau khi quét.
