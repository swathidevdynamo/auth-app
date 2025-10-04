# Authentication & Authorization Backend
This is a secure backend service built with **Node.js**, **Express**, and **PostgreSQL** (via Sequelize ORM)**. It provides APIs for user **registration**, **login**, and **JWT-based authentication**, with a focus on key security practices including:

- Rate limiting
- Protected middleware for route access
- Request body validation
- Environment-based configuration

-----

## Features
- **User Registration** with firstname, lastname, email and hashed password
- **User Login** and JWT token issuance
- **JWT-protected routes** (middleware-based)
- **Password hashing** using `bcrypt`
- **Rate limiting** to prevent brute-force attacks
- **Input validation** using `express-validator`
- **Secure HTTP headers** using `helmet`
- **CORS** configured for allowed origins
- **.env configuration** to avoid hardcoded secrets

-----

## Tech Stack
- Node.js
- Express
- PostgreSQL
- Sequelize ORM
- bcrypt
- JWT (Jsonwebtoken)
- express-validator
- express-rate-limit
- helmet
- dotenv

-----

## Project Structure
├── app.js # Entry point
├── routes/
│ └── auth.js # /api/auth routes (register, login)
├── models/
│ └── user.js # Sequelize User model
├── middleware/
│ └── auth.js # JWT verification middleware
├── config/
│ └── database.js # Sequelize DB config
├── .env # Environment variables (not committed)
└── .gitignore # Files to exclude from git


---

## 🛠️ Setup & Run

### 1. Clone the repository

``bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

### 2. Install dependencies

npm install

### 3. Set up environment variables

Create a .env file based on .env.example:

cp .env.example .env


Fill in your database credentials and JWT secret:

PORT=3000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=authdb
DB_PORT=5432
JWT_SECRET=your_jwt_secret

### 4. Run the application
npm run dev   # With nodemon
# or
npm start     # Regular start



