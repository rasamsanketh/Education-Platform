# ⚡ QUICK MONGODB ATLAS SETUP (2 MINUTES)

## Your Frontend is Running! 🎉
Now let's get the backend running with MongoDB Atlas.

---

## 🚀 Step-by-Step Setup

### Step 1: Go to MongoDB Atlas
Open this link in your browser:
👉 https://www.mongodb.com/cloud/atlas

### Step 2: Create Account (if you don't have one)
- Click "Create an account"
- Enter email & password
- Verify your email
- Click confirmation link

### Step 3: Create Free Cluster
- Click "Create"
- Select "Build a Database"
- Choose "M0 Free" (free tier)
- Select your region (closest to you)
- Click "Create Cluster"
- Wait 1-2 minutes for cluster to be created

### Step 4: Create Database User
- In Atlas, go to: **Security** → **Database Access**
- Click "Add New Database User"
- Username: `testuser`
- Password: `testpass123`
- Click "Add User"

### Step 5: Allow Your IP
- Go to: **Security** → **Network Access**
- Click "Add IP Address"
- Click "Allow Access from Anywhere" (for development)
- Confirm

### Step 6: Get Connection String
- Go to: **Deployment** → **Clusters**
- Click "Connect" button
- Choose "Drivers"
- Copy the connection string (should look like):
```
mongodb+srv://testuser:testpass123@cluster0.mongodb.net/edtech_task_manager?retryWrites=true&w=majority
```

### Step 7: Update Your .env File
1. Open: `c:\Users\home\OneDrive\Desktop\edtech-task-manager\server\.env`
2. Replace the MONGO_URI line with your connection string:
```
MONGO_URI=mongodb+srv://testuser:testpass123@cluster0.mongodb.net/edtech_task_manager?retryWrites=true&w=majority
```

---

## ✅ After You Complete the Steps Above

Run this command in a NEW PowerShell terminal:

```powershell
cd c:\Users\home\OneDrive\Desktop\edtech-task-manager\server
node src/index.js
```

You should see:
```
Server running on port 5000
MongoDB connected
```

Then the backend is ready!

---

## 🎯 Then You Can:
1. Go to http://localhost:3000 (frontend already running)
2. Click "Sign up"
3. Create an account
4. Start using your app! 🎉

---

## 💡 Tips
- The setup takes about 2-3 minutes
- You only need to do this once
- The connection string stays the same
- Your data will be saved in MongoDB Atlas cloud

Let me know when you've done Steps 1-7, and I'll help you start the backend!
