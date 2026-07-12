# OIMS — Online Internship Management System

Full MERN stack project: MongoDB, Express.js, React.js, Node.js.

## Folder structure

oims/
├── client/     React + Vite + Tailwind frontend
└── server/     Node + Express + MongoDB backend
```

## Prerequisites

- Node.js v18 or higher
- MongoDB running locally, or a MongoDB Atlas connection string
- VS Code (or any editor)

## 1. Backend setup

```bash
cd server
npm install
copy .env.example .env     
```

Open `.env` and set:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string
- `SMTP_USER` / `SMTP_PASS` — optional, only needed for verification/reset emails to actually send

Run it:
```bash
npm run dev
```
Visit `http://localhost:5000/api/health` — should return `{"success":true,"message":"OIMS API is running"}`.

**Seed internship categories** (run once, so the "Post Internship" dropdown isn't empty):
```bash
node seed/seedCategories.js
```

## 2. Frontend setup

Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Visit `http://localhost:5173`.

## What's built

### Backend (13 models, full REST API)
- **Auth**: register, login, JWT + RBAC, email verification, forgot/reset password
- **Students**: profile CRUD, resume/avatar upload (Multer)
- **Companies**: profile CRUD, admin verification gate before posting
- **Internships**: full CRUD, search/filter/pagination, view tracking
- **Applications**: apply, withdraw, status workflow (applied -> shortlisted -> accepted -> completed), one-application-per-internship enforced at the DB level
- **Saved internships**: bookmark/unbookmark
- **Tasks**: company assigns, student submits, company reviews/rates
- **Attendance**: check-in/check-out, hours calculation, history
- **Certificates**: issue on completion, public verification endpoint
- **Messages**: 1:1 conversations, inbox, read receipts
- **Notifications**: in-app notifications for status changes, tasks, messages, certificates
- **Admin**: analytics, user activation/deactivation, company verification queue
- **University**: student roster, internship approval, attendance monitoring, analytics
- **Reports**: PDF generation (student/company/internship/attendance) via PDFKit
- **Security**: helmet, cors, rate limiting, mongo-sanitize, bcrypt hashing, input validation

### Frontend (React + Tailwind, Indigo/Amber design system)
- Landing page (navbar, hero, search, categories, process steps, featured internships)
- Login / Register (role selection) / Forgot Password / Reset Password
- Auth context with protected, role-based routes
- **Student dashboard**: profile editor, resume upload, applications tracker, saved internships, internship workspace (check-in/out + task submission), certificates
- **Company dashboard**: post/edit/delete internships, view applicants, change application status, assign tasks, issue certificates
- **Admin dashboard**: platform analytics, company verification queue, user management
- **University dashboard**: student roster, internship approval queue, performance analytics
- Internship browse/detail pages with search and filters



## Testing the full flow manually

1. Register as a **company** -> note it can't post internships until admin verifies it
2. Register as an **admin** manually (see below) -> verify the company from the Admin dashboard
3. Log back in as the company -> post an internship
4. Register as a **student** -> complete profile, upload resume -> apply to the internship
5. Log back in as the company -> accept the application -> assign a task
6. Log back in as the student -> workspace tab -> check in, submit the task
7. Company marks the application "completed" -> issues a certificate
8. Student sees the certificate under the Certificates tab

**Creating an admin account:** the registration form only allows student/company/university. To create an admin, register as a student first, then in MongoDB Compass (or mongosh) run:
```js
db.users.updateOne({ email: "youradmin@example.com" }, { $set: { role: "admin" } })
```
