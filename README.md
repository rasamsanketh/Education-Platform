# EdTech Task Manager - Complete Setup Guide

## Overview
This is a full-stack EdTech task management application with separate server and client components.

## Project Structure
```
edtech-task-manager/
├── server/                 # Node.js/Express backend
│   ├── src/
│   │   ├── app.js         # Express app configuration
│   │   ├── index.js       # Server entry point
│   │   ├── config/        # Database configuration
│   │   ├── models/        # Mongoose models
│   │   ├── controllers/   # Request handlers
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   └── validators/    # Input validators
│   ├── .env               # Environment variables
│   └── package.json       # Dependencies
├── client/                # React frontend
│   ├── src/
│   │   ├── index.js       # React entry point
│   │   ├── App.jsx        # Main App component
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # Context API
│   │   ├── api/           # API calls
│   │   └── styles/        # CSS styles
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   ├── .env               # Environment variables
│   └── package.json       # Dependencies
```

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or Atlas cloud)

## Installation & Setup

### 1. Install Server Dependencies
```bash
cd server
npm install
```

### 2. Install Client Dependencies
```bash
cd client
npm install
```

### 3. Setup MongoDB

**Option A: Local MongoDB**
- Install MongoDB Community Edition: https://www.mongodb.com/try/download/community
- Start MongoDB service: `mongod`
- Update `.env`: `MONGO_URI=mongodb://localhost:27017/edtech_task_manager`

**Option B: MongoDB Atlas (Cloud)**
- Create account: https://www.mongodb.com/cloud/atlas
- Create a cluster and database user
- Get connection string and update `.env`:
  ```
  MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/edtech_task_manager?retryWrites=true&w=majority
  ```

### 4. Configure Environment Variables

**Server (.env)**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/edtech_task_manager
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
```

**Client (.env)**
```
VITE_API_URL=http://localhost:5000
```

## Running the Application

### Start Server
```bash
cd server
npm run dev          # Development with nodemon
# or
npm start            # Production mode
```

### Start Client
```bash
cd client
npm run dev          # Development with Vite
# or
npm run build        # Build for production
npm start            # Preview production build
```

Both should be running simultaneously:
- Server: http://localhost:5000
- Client: http://localhost:3000

## Features

### Authentication
- User signup/login with JWT tokens
- Role-based access (Student/Teacher)
- Secure password hashing with bcryptjs

### Task Management
- Create, read, update, delete tasks
- Track task progress (not-started, in-progress, completed)
- Filter tasks by progress
- Set due dates for tasks

### Role-Based Features
**Students:**
- Create and manage personal tasks
- View assigned teacher information
- Edit/delete own tasks

**Teachers:**
- View tasks from assigned students
- Create personal tasks
- Manage own tasks

## API Endpoints

### Authentication Routes
- `POST /auth/signup` - Create new account
- `POST /auth/login` - Login and get JWT token

### Task Routes (Protected)
- `GET /tasks` - Get user's tasks (with optional filters)
- `POST /tasks` - Create new task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

## Bug Fixes Applied

1. ✅ **Fixed ObjectId comparison** - Updated to use `new mongoose.Types.ObjectId()`
2. ✅ **Fixed deprecated remove()** - Changed to `findByIdAndDelete()`
3. ✅ **Added client entry point** - Created React DOM rendering in `index.js`
4. ✅ **Added Vite configuration** - Proper build and dev setup
5. ✅ **Enhanced UI/UX** - Added Navbar, improved forms, better styling
6. ✅ **Added input validation** - Client-side validation for all forms
7. ✅ **Implemented role middleware** - Prepared for role-based route protection
8. ✅ **Created CSS styles** - Professional styling for all components

## Development Tips

### Creating a Test Account
1. Start both server and client
2. Go to signup page
3. Create teacher account (no teacher ID needed)
4. Create student account with teacher's ID

### Using JWT Tokens
- Tokens are automatically stored in localStorage
- Passed in Authorization header as `Bearer <token>`
- Token expires after 7 days (configurable)

### Debugging
- Server logs in terminal with Morgan middleware
- Client logs in browser console
- Check Network tab in browser DevTools for API calls

## Production Deployment

### Server
```bash
cd server
npm install --production
npm start
```

### Client
```bash
cd client
npm run build
# Serve the dist/ folder with any static hosting
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network access if using Atlas

### CORS Issues
- Server is configured with CORS enabled
- Check API_BASE in client `.env`

### Token Expiration
- Re-login to get a new token
- Tokens expire after 7 days

## Security Notes

⚠️ **Important for Production:**
- Change JWT_SECRET to a strong random value
- Use HTTPS for API calls
- Store sensitive data securely
- Implement rate limiting
- Add CSRF protection
- Validate all inputs on server

## Future Enhancements

- [ ] Real-time notifications
- [ ] Task comments/collaboration
- [ ] File attachments
- [ ] Calendar view
- [ ] Analytics dashboard
- [ ] Email reminders
- [ ] Dark mode
- [ ] Mobile app

## Support

For issues or questions, check:
1. Server logs in terminal
2. Browser console for client errors
3. Network tab for API response
4. MongoDB connection status
