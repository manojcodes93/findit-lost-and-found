<div align="center">

# FindIt

**A lost and found management platform that helps people reconnect with their belongings.**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)

[Features](#-features) • [Getting Started](#-getting-started) • [API](#-api-reference) • [Architecture](#-architecture) • [Roadmap](#-roadmap)

</div>

---

## Overview

Losing something valuable is frustrating, and finding an item without knowing how to return it can be just as difficult.

**FindIt** brings lost-item reports, found-item listings and contact requests into one place. Users can post listings, search and filter them, and reach the original poster through a structured request workflow. It is built on the **MERN stack**.


## Screenshots

### Landing Page
![FindIt Landing Page](screenshots/landing.png)

### Landing Page (Scrolled)
![Landing Page Scrolled](screenshots/landing-scrolled.png)

### Browse Listings
![Browse Items](screenshots/browse.png)

### Report an Item
![Report Item](screenshots/report-item.png)

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Contact Requests
![Contact Requests](screenshots/contact-requests.png)

### Requesting a Found Item
![Requesting Found Item](screenshots/requesting-found.png)


## Features

**Authentication**
- Registration and login with JWT-based authentication
- Password hashing with bcryptjs
- Sessions that persist across browser refreshes
- Protected actions for signed-in users

**Listings**
- Create lost or found listings with title, description, category, location and image
- Edit and delete your own listings

**Discovery**
- Browse all listings and view item details, including who posted them
- Search by keyword and filter by **Lost** or **Found**

**Dashboard**
- View your reported items
- Track requests you have sent and received, with their statuses
- Accept or reject requests on your listings

##How Contact Requests Work

```mermaid
flowchart LR
    A[Listing] -->|Lost item| B[I Found This Item]
    A -->|Found item| C[This Is My Item]
    B --> D[Submit phone, email, location]
    C --> D
    D --> E[Owner reviews in dashboard]
    E --> F[Accepted]
    E --> G[Rejected]
```


## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Axios |
| Styling | Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| File uploads | Multer |


## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account or a MongoDB instance
- [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone https://github.com/manojcodes93/findit-lost-and-found.git
cd findit-lost-and-found
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

| Variable | Purpose |
|---|---|
| `PORT` | Port for the API server |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign tokens |
| `CLIENT_URL` | Frontend origin |
| `NODE_ENV` | Runtime environment |

> Never commit your `.env` file.

Start the server:

```bash
npm run dev     # development
npm start       # start script
```

### 3. Set up the frontend

In a second terminal, from the project root:

```bash
cd client
npm install
npm run dev
```

Open the URL shown by Vite, usually `http://localhost:5173`.

## API Reference

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a user | Public |
| `POST` | `/api/auth/login` | Log in | Public |
| `GET` | `/api/auth/me` | Get the current user | Protected |

### Items

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/items` | List items | Public |
| `GET` | `/api/items/:id` | Get item details | Public |
| `POST` | `/api/items` | Create a listing | Protected |
| `PUT` | `/api/items/:id` | Update a listing | Owner |
| `DELETE` | `/api/items/:id` | Delete a listing | Owner |

Search and filter with query parameters:

```http
GET /api/items?type=lost&search=wallet
```

### Contact Requests

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/claims` | Submit a request | Protected |
| `GET` | `/api/claims/my` | View sent requests | Protected |
| `GET` | `/api/claims/received` | View received requests | Protected |
| `PATCH` | `/api/claims/:id/status` | Accept or reject a request | Listing owner |

## Architecture

```mermaid
flowchart LR
    A[React client] -->|Axios / REST| B[Express API]
    B --> C[Controllers]
    C --> D[Mongoose models]
    D --> E[(MongoDB)]
```

<details>
<summary><b>Project structure</b> (main modules)</summary>

```text
findit-lost-and-found/
├── client/
│   ├── src/
│   │   ├── components/     # ItemCard
│   │   ├── context/        # AuthContext
│   │   ├── layouts/
│   │   ├── pages/          # Landing, Auth, Browse, ItemDetail, Dashboard
│   │   ├── services/       # API client
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── server/
    ├── src/
    │   ├── config/
    │   ├── controllers/    # auth, item, claim
    │   ├── middleware/     # auth, upload
    │   ├── models/         # User, Item, Claim
    │   ├── routes/
    │   ├── services/
    │   ├── utils/
    │   └── app.js
    ├── uploads/
    ├── .env
    └── package.json
```

</details>

## Database Schema

| Model | Fields |
|---|---|
| **User** | `name`, `email`, `password`, `date` |
| **Item** | `title`, `description`, `category`, `type` (lost/found), `location`, `imageUrl`, `reportedBy` → User, `date` |
| **Claim** | `item` → Item, `user` → User, `phone`, `email`, `location`, `status` (pending/accepted/rejected), `date` |

## Manual Test Checklist

- [ ] Register a new account and log in
- [ ] Stay logged in after a page refresh
- [ ] Create a lost listing and a found listing
- [ ] Upload an image and confirm it displays
- [ ] Browse, search and filter listings
- [ ] Open an item and verify its details
- [ ] Submit a contact request
- [ ] View the request as the listing owner
- [ ] Accept or reject the request

## 🗺 Roadmap

The following are not part of the current implementation:

- [ ] Email notifications for new contact requests
- [ ] Real-time dashboard updates
- [ ] Listing moderation and reporting
- [ ] Automated ownership verification
- [ ] Deployment and production hosting

## AI-Assisted Development

**Code0** was part of the development workflow for this assessment.

| Area | Details |
|---|---|
| Task | _TODO: where Code0 was used_ |
| Assistance | _TODO: what it suggested or provided_ |
| Verification | _TODO: what you reviewed and tested yourself_ |
| Outcome | _TODO: what ended up in the project_ |

---

<div align="center">

**FindIt** · Making lost things easier to find.

[GitHub Repository](https://github.com/manojcodes93/findit-lost-and-found)

</div>
