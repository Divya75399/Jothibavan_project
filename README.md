# Jothi Bavan Hotel Management System

A MERN stack web application with AI/ML integration for customer feedback analysis and data-driven decision making.

## Features

- **Dynamic Home Page**: Hotel information loaded from database
- **Customer Feedback**: Review submission with automatic sentiment analysis
- **Admin Dashboard**: Analytics with sentiment trends and dish recommendations
- **Dish Management**: Full CRUD operations for menu items
- **AI/ML Integration**: Automatic sentiment analysis on all reviews
- **Role-based Access Control**: Secure admin authentication

## Tech Stack

- **Frontend**: React.js with modern UI components
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **ML**: Sentiment analysis using npm sentiment package
- **Authentication**: JWT-based secure authentication

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Install backend dependencies:
```bash
npm install
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
cd ..
```

3. Configure environment variables:
- Copy `.env` and update with your MongoDB URI and JWT secret

4. Start MongoDB server (if using local):
```bash
mongod
```

5. Run the application:

**Development mode (both frontend and backend):**
```bash
npm run dev:all
```

**Backend only:**
```bash
npm run dev
```

**Frontend only:**
```bash
npm run client
```

## API Endpoints

### Public Routes
- `GET /api/settings` - Get hotel information
- `GET /api/dishes/active` - Get active dishes
- `POST /api/reviews` - Submit customer review

### Admin Routes (Protected)
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin
- `GET /api/admin/dashboard` - Get dashboard analytics
- `POST /api/dishes` - Add new dish
- `PUT /api/dishes/:id` - Update dish
- `DELETE /api/dishes/:id` - Delete dish

## Project Structure

```
jothi-bavan-hotel/
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── controllers/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── utils/
│   │   └── App.js
│   └── package.json
└── package.json
```

## Default Admin Credentials
- Email: admin@jothibavan.com
- Password: admin123

*Change these credentials after first login*

## License
ISC
