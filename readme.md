# 🛍️ MERN E-Commerce Platform with Admin Dashboard (Monorepo + Docker)

![Banner](https://via.placeholder.com/1200x400.png?text=MERN+E-Commerce+Docker+App)

---

## ✨ Overview

This is a **full-stack MERN E-Commerce application** built with a **pnpm monorepo architecture**.

It includes:
- 🛒 Customer Storefront
- 🧑‍💼 Admin Dashboard
- 📦 Product, Order & User Management
- ☁️ Cloudinary Image Upload
- 🔐 JWT Authentication
- 🐳 Docker Support (Production Ready)

Built with ❤️ by **Aizaz Haider**

---

## 🚀 Features

### 🛒 Customer
- Login / Register
- Product browsing
- Cart system
- Checkout
- Order tracking
- Profile management

### 🧑‍💼 Admin
- Product CRUD
- Order management
- User management
- Image uploads (Cloudinary)

---

## 🧱 Tech Stack

### Frontend
- React (Vite)
- Redux Toolkit
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Cloudinary

### DevOps
- Docker
- Docker Compose
- pnpm Monorepo

---

## 📁 Project Structure

```
.
├── backend
├── frontend
├── pnpm-workspace.yaml
├── docker-compose.yml
└── package.json
```

---

## ⚙️ Installation (Local Setup)

### 1️⃣ Clone Repository
```bash
git clone https://github.com/yourusername/mern-ecommerce.git
cd mern-ecommerce
```

### 2️⃣ Install Dependencies (Monorepo)
```bash
pnpm install
```

### 3️⃣ Run Backend
```bash
cd backend
pnpm dev
```

### 4️⃣ Run Frontend
```bash
cd frontend
pnpm dev
```

---

## 🐳 Docker Setup (Recommended)

### 📌 Step 1: Create `.env` file (backend)

```env
MONGO_URI=mongodb://mongo:27017/ecommerce
JWT_SECRET=your_secret
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

### 📌 Step 2: Build & Run Containers

```bash
docker compose up --build
```

---

### 📌 Step 3: Stop Containers

```bash
docker compose down
```

---

### 📌 Step 4: Check Running Containers

```bash
docker ps
```

---

## 🧠 How Docker Works Here

- Docker builds backend + frontend services
- MongoDB runs in container
- App runs in isolated environment
- Same setup works anywhere (dev / prod / VPS)

---

## 🚀 Deployment Flow

1. Push code to GitHub
2. Pull on server/VPS
3. Run:

```bash
docker compose up --build -d
```

Done ✅

---

## 🔐 Environment Variables

### Backend
```env
MONGO_URI=
JWT_SECRET=
CLOUDINARY_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### Startup Logs

On successful startup, the server will display:

- MongoDB connection status
- Server running port

Example:

```bash
MongoDB connected || DB Host: ac-xpc8zvg-shard-00-00.xdmust9.mongodb.net
Connected to PORT: http://localhost:8000
```

### Development Server
The frontend runs locally at:

http://localhost:5173/

---

## 📦 Future Improvements

- Stripe payment gateway
- Email notifications
- Analytics dashboard
- Mobile app (React Native)

---

## 👨‍💻 Author

**Aizaz Haider**  
Full Stack MERN Developer

---

## ⭐ Support

If you like this project:
⭐ Star the repo  
🍴 Fork it  
🚀 Improve it  
