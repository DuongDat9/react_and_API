<<<<<<< HEAD
# Bài tập React + API (Header / Banner / Content / Footer)

Ứng dụng React (Vite) đáp ứng đúng yêu cầu đề bài:

- **Bố cục**: Header / Banner / Content / Footer (component riêng biệt trong `src/components`).
- **Fetch API**: `Content.jsx` dùng `fetch()` để lấy dữ liệu từ API công khai
  `https://jsonplaceholder.typicode.com/users` và hiển thị trong bảng (Name / ID / Status).
- **Header**: navbar (Bootstrap) có logo "MY APP", menu Home/Link/Options, responsive (nút hamburger trên mobile).
- **Banner**: carousel 3 slide, lời chào tự động đổi theo giờ hệ thống (Good Morning/Afternoon/Evening).
- **Footer**: hiển thị "Hanoi, Tháng Năm" hiện tại.

## Cách chạy

```bash
npm install
npm run dev
```

Mở trình duyệt tại địa chỉ hiện trong terminal (mặc định `http://localhost:5173`).

## Build bản production

```bash
npm run build
npm run preview
```

## Cấu trúc thư mục

```
src/
  components/
    Header.jsx
    Banner.jsx
    Content.jsx
    Footer.jsx
  App.jsx
  main.jsx
  index.css
index.html
package.json
vite.config.js
```

## Ghi chú / có thể tùy chỉnh thêm

- Muốn dùng `axios` thay vì `fetch`: `npm install axios`, rồi thay đoạn `fetch(...)` trong
  `Content.jsx` bằng `axios.get(url).then(res => res.data)`.
- Muốn đổi nguồn dữ liệu: chỉ cần sửa URL trong `Content.jsx`.
- Màu sắc / gradient của Banner nằm trong `src/index.css` (class `.banner-slide`).
=======
# react_and_API
>>>>>>> 5b75923fb44fe62c129d93b60fda4d3ea38fecc4
