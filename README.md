# 🥗 Smart Lunch System

A smart lunch ordering system for university students, where hostels provide daily meals, and students can place orders online to pick up their lunch at the university gate without waiting in line.

## 📌 Project Overview

Smart Lunch is a web-based application that enables hostel students to:
- View daily meal menus provided by their hostel
- Place orders in advance
- Choose a pickup time slot
- Collect their lunch quickly at the university gate

This reduces canteen crowding, saves time, and ensures efficient lunch delivery.


## 🚀 Features

- ✅ Student login/signup (linked to hostel records)
- 🍱 Daily menu updates by hostel staff
- 📆 Scheduled order placement
- 📍 Gate pickup with QR-based verification
- 🛑 Order cutoff time for preparation planning
- 📊 Admin dashboard for hostel meal tracking


## 🛠️ Tech Stack

- Node.js + Express
- MySQL (`mysql2`)
- `bcryptjs` for admin password hashing
- Plain HTML/CSS/JS front end

## ⚙️ Local Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Create a MySQL database named `hostel_feedback` (with an `admins` table that has `username` and `password` columns).
3. Copy `.env.example` to `.env` and set your MySQL password:
   ```
   DB_PASSWORD=your_mysql_password
   ```
   `.env` is gitignored. Never commit real credentials.
4. Hash the admin passwords (one time only):
   ```
   node migrate-admin-passwords.js
   ```
   Admin passwords are stored as bcrypt hashes and login fails against plain-text values, so run this before the first login. Back up the `admins` table first. The script is safe to re-run: rows that are already hashed are skipped.
5. Start the server:
   ```
   npm start
   ```
   Open http://localhost:3000.

## 🔐 Security Notes

- Database credentials come from environment variables, not from source code.
- Admin login looks up the user by username and verifies the password with bcrypt.
- New admins must be inserted with a bcrypt hash (for example `bcrypt.hashSync(password, 10)`), not a plain password.

## 🌐 GitHub Pages

🔗 **Live demo:** https://muftihabib.github.io/smart_lunch/

GitHub Pages serves static files only, so the Express server, MySQL, admin login, feedback and order endpoints do **not** work there. Pages can only show the static front end as a demo. For the full app, run it locally or on a host that supports Node.js and MySQL. The `.nojekyll` file disables the Jekyll build.
