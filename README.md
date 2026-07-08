# Career Portfolio System

A full-stack MERN portfolio project built for final-year submission and professional showcase. The project uses a React frontend and an Express/MongoDB backend, with portfolio content managed dynamically through APIs.

## Project Structure

```text
PORTFOLIO/
|-- frontend/          React + Vite + Tailwind client
|-- backend/           Express + MongoDB API
|-- scripts/           Helper scripts for local development
|-- package.json       Root scripts for running the project
|-- .gitignore
`-- README.md
```

## Main Features

- Dynamic home, about, portfolio, experience, contact, and footer sections
- MERN stack architecture with separate frontend and backend
- Admin login API for protected content updates
- Responsive portfolio UI for desktop and mobile
- Clean structure suitable for GitHub, LinkedIn, and college submission

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Axios
- Backend: Node.js, Express, MongoDB, Mongoose

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/login` | Admin login |
| `GET`, `PUT` | `/api/home` | Home section data |
| `GET`, `PUT` | `/api/about` | About section data |
| `GET`, `POST`, `PUT`, `DELETE` | `/api/portfolio` | Portfolio projects |
| `GET`, `POST`, `PUT`, `DELETE` | `/api/experience` | Experience records |
| `GET`, `POST` | `/api/contact` | Contact form |
| `GET`, `PUT` | `/api/footer` | Footer data |

## Setup

### 1. Install dependencies

```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

### 2. Create environment files

Copy these example files:

- `frontend/.env.example` to `frontend/.env`
- `backend/.env.example` to `backend/.env`

### 3. Run the project

From the root folder:

```bash
npm run dev
```

Or run frontend and backend separately:

```bash
npm run dev:backend
npm run dev:frontend
```

## Default Local URLs

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4002`

## Environment Variables

### `frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:4002/api
```

### `backend/.env`

```env
PORT=4002
MONGODB_URI=mongodb://localhost:27017/portfolio
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=Admin@123
ADMIN_TOKEN=portfolio-admin-token
```

## Submission Notes

- Keep `frontend/`, `backend/`, `scripts/`, `package.json`, `.gitignore`, and `README.md`
- Do not include `node_modules/` in GitHub or final submission zip
- Keep real credentials out of `.env` before publishing
- Add screenshots to your LinkedIn post for better presentation

## Suggested GitHub Repo Name

`career-portfolio-system`

## Suggested LinkedIn Caption

Built and submitted my final-year full-stack MERN Portfolio Project with dynamic content management, React frontend, Express backend, and MongoDB integration.
