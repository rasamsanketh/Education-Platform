# 🚀 RUN YOUR PROJECT NOW

## ⚡ Quick Start (Choose One Path)

---

## PATH A: MongoDB Atlas (Fastest - No Installation)

### Step 1: Get MongoDB Connection (5 minutes)
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create account (or login)
3. Create free M0 cluster
4. Create user: `testuser` / `testpass123`
5. Get connection string
6. Allow your IP in Network Access

### Step 2: Update .env
Open: `c:\Users\home\OneDrive\Desktop\edtech-task-manager\server\.env`

Replace:
```
MONGO_URI=mongodb://localhost:27017/edtech_task_manager
```

With your connection string from Atlas:
```
MONGO_URI=mongodb+srv://testuser:testpass123@cluster0.mongodb.net/edtech_task_manager?retryWrites=true&w=majority
```

### Step 3: Start Backend (Terminal 1)
```powershell
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server
node src/index.js
```

Expected output:
```
Server running on port 5000
MongoDB connected
```

### Step 4: Start Frontend (Terminal 2)
```powershell
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server\client
npm install
npm run dev
```

Expected output:
```
  VITE v4.3.9  ready in XXX ms
  ➜  Local:   http://localhost:3000/
```

### Step 5: Open App
Open your browser to: http://localhost:3000

✅ Done! Create an account and start using!

---

## PATH B: Local MongoDB (Requires Installation)

### Step 1: Install MongoDB
1. Download: https://www.mongodb.com/try/download/community
2. Run installer (.msi file)
3. Follow installation wizard
4. Accept defaults

### Step 2: Start MongoDB
Open PowerShell and run:
```powershell
mongod
```

Wait for message: `Waiting for connections on port 27017`

### Step 3: Start Backend (Terminal 2)
```powershell
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server
node src/index.js
```

Expected output:
```
Server running on port 5000
MongoDB connected
```

### Step 4: Start Frontend (Terminal 3)
```powershell
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server\client
npm install
npm run dev
```

Expected output:
```
  VITE v4.3.9  ready in XXX ms
  ➜  Local:   http://localhost:3000/
```

### Step 5: Open App
Open your browser to: http://localhost:3000

✅ Done! Create an account and start using!

---

## ❓ Which Path to Choose?

| | Atlas | Local MongoDB |
|---|---|---|
| **Time** | 5 min | 15 min |
| **Installation** | None | Required |
| **Complexity** | Easier | Harder |
| **Offline** | No | Yes |
| **Recommendation** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |

**→ Use Atlas if unsure**

---

## 🎯 What Each Terminal Should Show

### Terminal 1 or 2 (MongoDB - if Local Path)
```
mongod --dbpath "C:\data\db"
{"t":{"$date":"2025-11-15T..."},"msg":"Waiting for connections","attr":{"port":27017}}
```

### Terminal 2 or 3 (Backend Server)
```
> edtech-task-manager-server@1.0.0 dev
> nodemon src/index.js

[nodemon] 3.1.11
[nodemon] starting `node src/index.js`
Server running on port 5000
MongoDB connected
```

### Terminal 3 or 4 (Frontend Client)
```
  VITE v4.3.9  ready in 234 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

---

## 🎉 When Everything is Running

You should see:
- ✅ Backend running on http://localhost:5000
- ✅ Frontend running on http://localhost:3000
- ✅ No errors in any terminal

Then:
1. Open http://localhost:3000 in browser
2. Click "Sign up"
3. Create account with:
   - Email: anything@example.com
   - Password: anything (6+ chars)
   - Role: teacher (or student)
4. Login
5. Create tasks
6. Enjoy! 🎉

---

## ❌ If Something Goes Wrong

### Backend Won't Start
```
Error: Cannot find module 'mongoose'
```
Solution:
```powershell
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server
npm install
node src/index.js
```

### MongoDB Connection Failed
```
DB connection failed Error: connect ECONNREFUSED
```
Solution (Local Path):
- Make sure `mongod` is running in Terminal 1
- Or use MongoDB Atlas (Path A)

### Port 5000 in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
Solution:
- Change PORT in `server/.env` to 5001
- Or kill process using port 5000

### Frontend Won't Install
```
npm error
```
Solution:
```powershell
npm cache clean --force
cd server/client
npm install
npm run dev
```

---

## 📞 Quick Help

**Need MongoDB Atlas setup help?**
→ See: SETUP_MONGODB.md

**Project won't run?**
→ See: README.md

**Need quick reference?**
→ See: START_HERE.md

---

## ✅ Success Checklist

- [ ] MongoDB setup (Atlas or Local)
- [ ] `.env` file updated with connection string
- [ ] Terminal 1: `node src/index.js` running
- [ ] Terminal 2: `npm run dev` running (in client folder)
- [ ] Browser at http://localhost:3000 working
- [ ] Can create account
- [ ] Can create tasks
- [ ] 🎉 Success!

---

## 🚀 TL;DR (Too Long; Didn't Read)

**Atlas Path (Recommended):**
1. Get MongoDB connection from https://www.mongodb.com/cloud/atlas
2. Update `server/.env` with connection string
3. Run: `node src/index.js` (Terminal 1)
4. Run: `npm run dev` (Terminal 2, in client folder)
5. Open http://localhost:3000

**Local MongoDB Path:**
1. Install MongoDB
2. Run: `mongod` (Terminal 1)
3. Run: `node src/index.js` (Terminal 2)
4. Run: `npm run dev` (Terminal 3, in client folder)
5. Open http://localhost:3000

**Both should take 5-15 minutes total.**

---

Good luck! You're almost done! 🚀
