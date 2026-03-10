# 🚀 GETTING YOUR PROJECT RUNNING - QUICK GUIDE

## ⚠️ Current Status
Your project code is ready, but MongoDB isn't configured. Here's how to fix it:

---

## 🎯 Option 1: MongoDB Atlas (Recommended - Fastest, 5 minutes)

### Step 1: Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas
2. Click "Create an account" (or login if you have one)
3. Verify your email

### Step 2: Create a Free Cluster
1. Click "Create Deployment"
2. Select "M0 Free" tier
3. Select your region
4. Click "Create Deployment"
5. Wait 1-2 minutes for cluster to be ready

### Step 3: Create Database User
1. Click "Security" → "Database Access"
2. Click "Add New Database User"
3. Username: `testuser`
4. Password: `testpass123`
5. Click "Add User"

### Step 4: Get Connection String
1. Go back to "Deployment"
2. Click "Clusters" → Your cluster name
3. Click "Connect"
4. Choose "Drivers"
5. Copy the connection string (looks like: `mongodb+srv://testuser:testpass123@cluster0...`)

### Step 5: Update .env File
1. Open `server/.env`
2. Replace MONGO_URI with your connection string
3. Example:
   ```
   MONGO_URI=mongodb+srv://testuser:testpass123@cluster0.mongodb.net/edtech_task_manager?retryWrites=true&w=majority
   ```

### Step 6: Allow Your IP
1. Go to "Security" → "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### Step 7: Start Your Project
```bash
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server
node src/index.js
```

✅ Backend should now run!

---

## 🎯 Option 2: Local MongoDB (10 minutes)

### Step 1: Download MongoDB
1. Go to: https://www.mongodb.com/try/download/community
2. Download the Windows installer
3. Run the installer
4. Click "Next" → "I Agree" → "Next" → "Install"
5. Wait for installation to complete

### Step 2: Start MongoDB
Open PowerShell and run:
```bash
mongod
```

### Step 3: Run Your Project
In another PowerShell window:
```bash
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server
node src/index.js
```

✅ Backend should now run!

---

## ✅ How to Verify It's Working

### Check Backend
1. The server should show: `Server running on port 5000`
2. Open: http://localhost:5000
3. You should see: `{"success":false,"message":"Not Found"}`

### Then Start Frontend (in another terminal)
```bash
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server\client
npm install
npm run dev
```

✅ Frontend should run on: http://localhost:3000

---

## 🎯 Which Option to Choose?

| Option | Time | Installation | Pros | Cons |
|--------|------|--------------|------|------|
| **Atlas (Cloud)** | 5 min | 0 steps | No install, cloud access | Need internet |
| **Local MongoDB** | 10 min | Install required | Works offline | Need installation |

**Recommendation:** Use **Atlas** - it's faster and doesn't require installation.

---

## 📋 Quick Checklist

- [ ] Choose MongoDB option (Atlas or Local)
- [ ] Setup MongoDB
- [ ] Update server/.env with connection string
- [ ] Run backend: `node src/index.js`
- [ ] See "Server running on port 5000"
- [ ] Run frontend: `npm run dev` (in client folder)
- [ ] Open http://localhost:3000
- [ ] Create account and start using!

---

## 🆘 Troubleshooting

### Backend won't start?
**Error:** `DB connection failed`
- Check MongoDB is running
- Check connection string in `.env`
- For Atlas: Verify IP address whitelisted

**Error:** `Port 5000 already in use`
- Change PORT in `.env` to 5001
- Run: `node src/index.js`

### Frontend won't start?
```bash
cd server/client
npm install
npm run dev
```

### Still stuck?
1. Verify MongoDB is running
2. Check `.env` file is correct
3. Try local MongoDB instead of Atlas
4. Check your internet connection

---

## 🚀 NEXT STEPS

1. **Choose your MongoDB option** (Atlas recommended)
2. **Follow the setup for your option** (5-10 minutes)
3. **Update server/.env** with your connection string
4. **Run the commands below:**

### Terminal 1 (Backend):
```bash
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server
node src/index.js
```

### Terminal 2 (Frontend):
```bash
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server\client
npm install
npm run dev
```

### Then:
Open http://localhost:3000 and enjoy! 🎉

---

## 📞 Need Help?

- **Can't install MongoDB?** Use MongoDB Atlas (no installation needed)
- **Connection string wrong?** Double-check in MongoDB console
- **Still failing?** Make sure both terminals are running the commands correctly

**You're almost there!** Just setup MongoDB and you're done! 🚀
