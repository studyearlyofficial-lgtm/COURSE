# Online Course Platform

A complete responsive online course platform built with React, Node.js, Express, and MongoDB.

## Features

### ✅ Core Features
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **Dark/Light Mode**: Toggle between themes
- **User Authentication**: Login/Signup with JWT tokens
- **Role-based Access**: Student, Instructor, and Admin roles
- **Course Management**: Create, edit, and delete courses
- **Payment Integration**: Razorpay, Stripe, and PayPal support
- **Progress Tracking**: Track student progress and completion
- **Certificates**: Generate downloadable certificates
- **Admin Dashboard**: Full admin panel for management

### 📚 Course Structure
- **15 Courses Total**:
  - 10 courses @ ₹99 each
  - 3 courses @ ₹999 each
  - 2 courses @ ₹1999 each
  - 1 Master Course @ ₹3999

### 🎯 User Dashboards
- **Student Dashboard**: Enrolled courses, progress tracking, certificates
- **Instructor Dashboard**: Course management, student analytics
- **Admin Dashboard**: Full platform management

## Tech Stack

### Frontend
- **React 18** with React Router v6
- **Redux Toolkit** for state management
- **Tailwind CSS** for styling
- **React Toastify** for notifications
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Bcryptjs** for password hashing
- **Multer** for file uploads

### Payment Gateways
- **Razorpay** (India)
- **Stripe** (International)
- **PayPal** (Alternative)

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd online-course-platform
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   npm install

   # Install frontend dependencies
   cd client && npm install
   ```

3. **Environment Setup**
   ```bash
   # Copy environment file
   cp .env.example .env

   # Edit .env file with your configuration
   # Set up MongoDB connection
   # Configure payment gateways
   ```

4. **Start Development**
   ```bash
   # Start backend server
   npm run dev

   # In another terminal, start frontend
   cd client && npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## Project Structure

```
online-course-platform/
├── server.js                 # Main server file
├── package.json             # Backend dependencies
├── .env.example             # Environment variables template
├── README.md                # This file
├── models/                  # Database models
│   ├── User.js
│   ├── Course.js
│   └── Payment.js
├── routes/                  # API routes
│   ├── auth.js
│   ├── courses.js
│   ├── payments.js
│   └── admin.js
├── middleware/              # Custom middleware
│   └── auth.js
├── client/                  # React frontend
│   ├── package.json
│   ├── src/
│   │   ├── App.js
│   │   ├── pages/
│   │   ├── components/
│   │   └── store/
│   └── public/
└── uploads/                 # File uploads
```

## Available Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Frontend
- `npm start` - Start React development server
- `npm run build` - Build for production

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create new course (instructor/admin)
- `PUT /api/courses/:id` - Update course (instructor/admin)
- `DELETE /api/courses/:id` - Delete course (instructor/admin)

### Payments
- `POST /api/payments/create-order` - Create payment order
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments/user-payments` - Get user payments

## Features in Detail

### 🎨 Design
- **Responsive Design**: Works on all devices
- **Dark/Light Mode**: Theme toggle
- **Modern UI**: Clean, professional design
- **Animations**: Smooth transitions and interactions

### 🔐 Security
- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: Bcryptjs encryption
- **Input Validation**: Express-validator
- **Rate Limiting**: API protection

### 📊 Analytics
- **User Analytics**: Track user behavior
- **Course Analytics**: Enrollment and completion rates
- **Revenue Analytics**: Sales and revenue tracking
- **Progress Tracking**: Student progress monitoring

## Deployment

### Using Docker
```bash
# Build and run with Docker
docker-compose up --build
```

### Using Heroku
```bash
# Deploy to Heroku
git add .
git commit -m "Initial commit"
heroku create
git push heroku main
```

### Manual Deployment
1. Build the frontend: `cd client && npm run build`
2. Set environment variables
3. Deploy backend to your preferred hosting
4. Deploy frontend to Netlify, Vercel, or similar

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@onlinecourseplatform.com or join our Slack channel.
