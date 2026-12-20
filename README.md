# FindIt - Lost & Found Management Platform

## Project Description

FindIt is a full-stack web application that allows people to report lost belongings, publish found-item listings, search for items, and submit ownership claims. The platform connects people who have lost items with those who have found them, facilitating the recovery process through a simple and elegant interface.

## Problem Statement

Lost and found items are often mismanaged, with no centralized system to connect owners with finders. People who lose belongings have no efficient way to report and search for their items, and people who find items have no platform to publish and manage found listings. This creates unnecessary loss and frustration for individuals and communities.

## Features

### Core Workflows

1. **User Registration & Authentication**: Users can register and log in with secure password hashing (bcryptjs) and JWT authentication.

2. **Report Lost/Found Items**: Authenticated users can report items with title, description, category, type (lost/found), location, and optional image URL.

3. **Browse & Search Items**: Everyone can browse available listings with search by title, and filter by type (lost/found) and category.

4. **Item Details Page**: View detailed information about any item including reporter information and claim functionality for found items.

5. **Claim Submission**: Authenticated users can submit claims on found items, explaining why the item belongs to them.

6. **Claim Management**: Found item owners can view incoming claims and accept or reject them. Accepted claims automatically mark the associated item as resolved.

7. **Dashboard**: Users can view their reported items, track claim status, and manage their listings (edit/delete).

### Technical Features

- **Secure Authentication**: Passwords hashed with bcryptjs, JWT tokens for session management
- **Input Validation**: Comprehensive validation on all API endpoints
- **Authorization**: Only item owners can edit/delete their reports; only found item owners can manage claims
- **Duplicate Prevention**: Prevents duplicate pending claims from the same user
- **Item Resolution**: Accepted claims automatically mark items as resolved
- **Search & Filtering**: Search by title, filter by type and category

## Technology Stack

- **Frontend**: React.js, Vite, React Router, Axios, Lucide React, Tailwind CSS
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT, bcryptjs
- **Database**: MongoDB

## Architecture

### Backend Structure

`
server/
  src/
    config/          # Database connection and JWT config
    controllers/     # Request handlers (auth, items, claims)
    middleware/      # Auth middleware, error handler
    models/          # Mongoose models (User, Item, Claim)
    routes/          # Express routes
    services/        # API service for frontend
    utils/           # Password hashing utility
    app.js           # Express app configuration
    server.js        # Entry point
`

### Frontend Structure

`
client/
  src/
    components/      # Reusable UI components (ItemCard)
    pages/           # Page components (Landing, Auth, Browse, etc.)
    layouts/         # Layout components (DefaultLayout with nav/footer)
    context/         # Auth context for authentication state
    services/        # API service layer
    utils/           # Utility functions
    App.jsx          # Main app with routing
    main.jsx         # Entry point
`

### Database Models

#### User

- 
ame: String, required
- email: String, required, unique
- password: String, required (hashed with bcryptjs)
- createdAt: Date, default: Date.now

#### Item

- 	itle: String, required
- description: String
- category: String
- 	ype: Enum('lost', 'found'), required
- location: String
- imageUrl: String
- status: Enum('active', 'resolved'), default: 'active'
- eportedBy: ObjectId, ref: User
- createdAt: Date, default: Date.now
- updatedAt: Date, default: Date.now

#### Claim

- item: ObjectId, ref: Item, required
- claimant: ObjectId, ref: User, required
- message: String
- status: Enum('pending', 'accepted', 'rejected'), default: 'pending'
- createdAt: Date, default: Date.now

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user profile (protected) |

### Items

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/items | Get all items with optional filtering |
| GET | /api/items/:id | Get item by ID |
| POST | /api/items | Create new item (protected) |
| PUT | /api/items/:id | Update item (owner only) |
| DELETE | /api/items/:id | Delete item (owner only) |

### Claims

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/claims | Submit a claim (protected) |
| GET | /api/claims/my | Get user's submitted claims (protected) |
| GET | /api/claims/received | Get claims received on user's found items (protected) |
| PATCH | /api/claims/:id/status | Update claim status (owner only) |

## Installation

1. **Clone the repository**
2. **Backend**: cd server && npm install
3. **Frontend**: cd client && npm install
4. **Environment setup**: Create .env files in both server/ and client/ directories

### Environment Variables

#### Server (.env)

`
PORT=5000
MONGO_URI=mongodb://localhost:27017/findit
JWT_SECRET=your_jwt_secret_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
`

#### Client (.env)

`
VITE_API_BASE_URL=http://localhost:5000
`

## Running the Application

### Start the Backend

`ash
cd server
npm start
# or for development:
npm run dev
`

### Start the Frontend

`ash
cd client
npm run dev
# or build for production:
npm run build
`

## Testing

Backend tests can be run using Jest and Supertest:

`ash
cd server
npm test
`

Test coverage includes:
- User registration and login
- Invalid credentials handling
- Item creation and retrieval
- Search and filtering functionality
- Claim submission
- Claim authorization and authorization checks

## Known Limitations

- MongoDB must be running locally (or provide a valid MONGO_URI)
- Email verification not implemented
- Image upload not supported (image URL must be provided manually)
- No real-time updates (claims require page refresh)
- File upload/image processing not implemented
- Dashboard claims management requires manual acceptance/rejection

## Code0 AI Development Tool Usage

This section documents the actual development activities performed using Code0 AI tools:

1. **Project Initialization**: Created project directory structure, package.json files, and configuration files for both backend and frontend.

2. **Backend Model Implementation**: Implemented Mongoose models for User, Item, and Claim with appropriate schemas, references, and validation.

3. **Authentication System**: Built complete authentication flow including user registration, login, password hashing with bcryptjs, JWT token generation, and protected routes middleware.

4. **API Development**: Created comprehensive REST APIs for items and claims with search, filtering, ownership validation, and claim status management.

5. **Frontend Integration**: Built the complete React frontend with Vite, Tailwind CSS, and responsive design, connecting all pages to real backend APIs.

(Additional activities can be documented here as development progresses.)

