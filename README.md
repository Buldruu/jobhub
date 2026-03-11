# 💼 JobHub Mongolia

Монголын ажлын биржийн систем — Figma дизайн дээр үндэслэн бүтээгдсэн.

## 🏗️ Технологи

| Хэсэг | Технологи |
|-------|-----------|
| Frontend | React 18, Vite, TailwindCSS, React Router v6 |
| Backend | Node.js, Express.js |
| Database | SQLite (better-sqlite3) |
| Auth | JWT (jsonwebtoken) |

## 📋 Функциональ боломжууд

### 👤 Хэрэглэгч (User)
- Ажил хайх (тайлбар, чиглэл, хайлтаар шүүх)
- Ажилтан хайх
- Дадлагын боломж хайх
- Сургалтанд бүртгүүлэх
- Ажлын байрны хүсэлт илгээх
- Санхүүгийн бүртгэл (орлого, зарлага, шилжүүлэг, хуримтлал)
- Профайл засах

### 🏢 Байгууллага (Company)
- Ажлын байрны зар нэмэх
- Ажилтан хайх зар нэмэх
- Дадлагын зар нэмэх

### 👑 Админ (Admin)
- Бүх хэрэглэгчдийг харах, устгах
- Бүх зарыг хянах, устгах
- Статистик мэдээлэл харах

## 🚀 Суулгах заавар

### Шаардлагатай зүйлс
- Node.js v18+
- npm v8+

### 1. Репозитори татах

```bash
git clone https://github.com/your-username/jobhub.git
cd jobhub
```

### 2. Backend тохиргоо

```bash
cd backend
npm install
cp .env.example .env
# .env файлд өөрийн тохиргоог оруулах
npm run dev
```

Backend `http://localhost:5000` дээр ажиллана.

### 3. Frontend тохиргоо

```bash
cd frontend
npm install
npm run dev
```

Frontend `http://localhost:5173` дээр нээгдэнэ.

## 🔐 Туршилтын бүртгэлүүд

```
Хэрэглэгч:    user@jobhub.mn    / user123
Байгууллага:  company@jobhub.mn / company123
Админ:        admin@jobhub.mn   / admin123
```

## 📁 Төслийн бүтэц

```
jobhub/
├── backend/
│   ├── routes/
│   │   ├── auth.js        # Нэвтрэх, бүртгэл
│   │   ├── jobs.js        # Зарын CRUD
│   │   ├── finance.js     # Санхүүгийн API
│   │   └── users.js       # Хэрэглэгчийн удирдлага
│   ├── database.js        # SQLite тохиргоо + seed
│   ├── middleware.js      # JWT auth middleware
│   ├── server.js          # Express app
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── JobCard.jsx
│   │   │   ├── JobModal.jsx
│   │   │   ├── JobListPage.jsx
│   │   │   └── PostJobForm.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── JobSearch.jsx
│   │   │   ├── EmployeeSearch.jsx
│   │   │   ├── Internship.jsx
│   │   │   ├── Training.jsx
│   │   │   ├── Finance.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── AdminPanel.jsx
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## 🌐 API Endpoint-ууд

### Auth
| Метод | URL | Тайлбар |
|-------|-----|---------|
| POST | `/api/auth/login` | Нэвтрэх |
| POST | `/api/auth/register` | Бүртгүүлэх |
| GET | `/api/auth/me` | Одоогийн хэрэглэгч |
| PUT | `/api/auth/profile` | Профайл шинэчлэх |

### Зар (Jobs)
| Метод | URL | Тайлбар |
|-------|-----|---------|
| GET | `/api/jobs?type=ajil` | Зарууд жагсаах |
| GET | `/api/jobs/:id` | Нэг зарыг харах |
| POST | `/api/jobs` | Шинэ зар нэмэх |
| PUT | `/api/jobs/:id` | Зар засах |
| DELETE | `/api/jobs/:id` | Зар устгах |
| POST | `/api/jobs/:id/apply` | Хүсэлт илгээх |

### Санхүү (Finance)
| Метод | URL | Тайлбар |
|-------|-----|---------|
| GET | `/api/finance/summary` | Нийт мэдээлэл |
| GET | `/api/finance/transactions` | Гүйлгээний жагсаалт |
| POST | `/api/finance` | Бичлэг нэмэх |
| DELETE | `/api/finance/:id` | Бичлэг устгах |

## 🚢 GitHub-д байршуулах

```bash
git init
git add .
git commit -m "Initial JobHub commit"
git remote add origin https://github.com/your-username/jobhub.git
git push -u origin main
```

## 📄 Лиценз

MIT License

---

*JobHub Mongolia — Figma wireframe-д үндэслэн бүтээгдсэн*
