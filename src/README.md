# 💅 My Nail - Frontend (React + Vite + TypeScript)

## 📌 Giới thiệu

Dự án frontend cho hệ thống bán móng giả / nail studio.
Xây dựng bằng React + Vite + TypeScript với kiến trúc theo hướng scalable (feature-based).

---

## 🚀 Tech Stack

* React + Vite
* TypeScript
* Axios
* React Router
* (Optional) Tailwind CSS

---

## 📁 Cấu trúc project

src/
├── assets/ → Hình ảnh, icons, fonts
├── components/ → UI tái sử dụng
│   ├── ui/ → Button, Card, Input...
│   └── layout/ → Header, Footer, MainLayout
├── features/ → Chia theo từng section lớn
│   ├── hero/ → Hero section
│   ├── about/ → Giới thiệu
│   ├── products/ → Sản phẩm
│   ├── gallery/ → Hình ảnh
│   ├── booking/ → Đặt lịch
├── pages/ → Page chính (compose từ features)
├── routes/ → Router config
├── styles/ → CSS global
├── types/ → TypeScript types
├── utils/ → Helper functions

---

## 🧠 Quy tắc code (rất quan trọng)

### 1. Không viết logic lung tung

* Page chỉ dùng để compose UI
* Logic nằm trong feature hoặc hooks

---

### 2. Tách rõ responsibility

* components/ui → component nhỏ (Button, Card)
* components/layout → layout chung
* features → business logic + UI theo từng section
* pages → ghép các section lại

---

### 3. Không hardcode

❌ Sai:

```ts
color: "red"
```

✅ Đúng:

```ts
import { colors } from "@/utils/constants"
```

---

### 4. API call

* Tất cả API phải nằm trong `api/`
* Không gọi trực tiếp trong component lớn

---

## ▶️ Chạy project

```bash
npm install
npm run dev
```

---

## 🔥 TODO (phát triển tiếp)

* [ ] UI Hero section
* [ ] Product list
* [ ] Login / Register
* [ ] Booking system
* [ ] Connect backend (Spring Boot)

---

## 💡 Ghi chú

* Đây là project build theo hướng production
* Code theo mindset backend (tách layer rõ ràng)
