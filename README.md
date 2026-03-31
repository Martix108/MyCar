# MyCar

### Fullstack Car Marketplace Platform
A fullstack web application for listing, browsing and managing car sale offers - inspired by platforms like Otomoto.

Build with scallable client-server architecture using React and NestJS.

---
### About the project
MyCar is a fullstack marketplace application where users can create and manage car sale listings.

The platform allows users to browse offers, add new listings, upload images and manage their own content through an authenticated account.

---
### Key features
- User Authentication (JWT + cookies)
- User accounts and ownership of listings
- Create and delete car sale listings
- Browse and view avalaible offers
- Image upload
- Backend data validation
- Client-side routing (SPA)
- End-to-end testing

---
### Architecture
The project is divided into three main parts:
```bash
/ frontend  -> React SPA (client)
/ backend   -> REST API (NestJS)
/ e2e       -> end-to-end tests
```

---
### Tech stack
#### Frontend:
- React + TypeScript
- Vite
- MantineUI
- React Router
#### Backend:
- NestJS
- Prisma
- SQLite
- JWT Authentication
- Argon2 password hashing
#### Testing:
- Playwright

---
### Security
- Secure password hashing (argon2)
- JWT-based authentication
- DTO validation
- Cookie handling

---
### Demo
#### Home Page and Search Page:
<div style="display: flex; justify-content: center; gap: 10px;">
    <img src="./readme_img/01_Home_Page.PNG" width="49%">
    <img src="./readme_img/02_Search_Page.PNG" width="49%">
</div>

#### Ad Page and Login Page:
<div style="display: flex; justify-content: center; gap: 10px;">
    <img src="./readme_img/05_Ad_Page.PNG" width="49%">
    <img src="./readme_img/03_Login_Page.PNG" width="49%">
</div>

#### User Panel and Admin Panel:
<div style="display: flex; justify-content: center; gap: 10px;">
    <img src="./readme_img/04_User_Page.PNG" width="49%">
    <img src="./readme_img/06_Admin_Page.PNG" width="49%">
</div>

---
### API Endpoints:
Full list of API Endpoints can be found [HERE](./DOKUMENTACJA.md) (Polish Version)

---
### Getting started
#### 1. Clone the repository
```bash
git clone https://github.com/Martix108/MyCar.git
cd MyCar
```

#### 2. Backend setup
```bash
cd backend
npm install
```

Create `.env` file:

```env
DATABASE_URL=file:./prisma/dev.db
JWT_SECRET=your_secret
JWT_ACCESS_EXPIRATION=1h
CORS_ORIGIN=http://localhost:5173
PORT=3000
```

Start backend:
```bash
npm run start:dev
```

#### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

#### 4. Run e2e tests (optional)
```bash
cd e2e
npm install
npx playwright test
```