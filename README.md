````md
# 📌 Notice Board CRUD Application

A full-stack **Notice Board CRUD Application** built with **Next.js (Pages Router)**, **Prisma ORM**, **Tailwind CSS**, and a **hosted database**. The application enables users to create, view, update, and delete notices through a clean, responsive interface while demonstrating RESTful API design, server-side validation, and database persistence.

## 🚀 Live Demo

**Live Application:** https://notice-board-crud-application.vercel.app/

## ✨ Features

- Create, Read, Update, and Delete (CRUD) notices
- Responsive card-based interface for desktop and mobile
- Single reusable form for adding and editing notices
- Server-side validation using Next.js API Routes
- RESTful APIs with proper HTTP methods (GET, POST, PUT, DELETE)
- Prisma ORM for database operations
- Persistent hosted database
- Priority-based ordering with **Urgent** notices displayed first
- Red **Urgent** badge for high-priority notices
- Delete confirmation before removing a notice

## 🛠️ Tech Stack

- **Framework:** Next.js (Pages Router)
- **Language:** JavaScript
- **Styling:** Tailwind CSS
- **ORM:** Prisma
- **Database:** Hosted SQL Database
- **Deployment:** Vercel

## 📁 Project Structure

```text
pages/
├── api/
│   └── notices/
├── notice/
└── index.js

components/
lib/
prisma/
styles/
````

## ⚙️ How to Run the Project Locally

1. Clone the repository.

```bash
git clone <repository-url>
```

2. Navigate to the project directory.

```bash
cd notice-board
```

3. Install dependencies.

```bash
npm install
```

4. Create a `.env` file and add your database connection string.

```env
DATABASE_URL="your_database_url"
```

5. Generate the Prisma Client.

```bash
npx prisma generate
```

6. Push the Prisma schema to the database.

```bash
npx prisma db push
```

7. Start the development server.

```bash
npm run dev
```

8. Open your browser and visit:

```text
http://localhost:3000
```

## 🚀 Future Improvements

With more time, I would implement secure image uploads using Cloudinary, add search and filtering, pagination, and user authentication to make the application more scalable and production-ready.

## 🤖 AI Usage

AI was used as a learning and productivity assistant to understand Next.js, Prisma, and REST API concepts, generate initial boilerplate code, assist with debugging, and improve project documentation. The application architecture, feature implementation, integration, testing, and final customization were completed manually.

## 📄 License

This project was developed as part of a Web Development assignment for learning and evaluation purposes.

```
```
