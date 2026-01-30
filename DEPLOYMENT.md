# SRM SmartMove – Deploy & Push to GitHub

Follow these steps to push your code to GitHub and deploy the backend so the app works from anywhere.

---

## Part 1: Push code to GitHub

Your repo: **https://github.com/Sushant920/SRM-SmartMove**

### 1.1 Open terminal in project folder

```bash
cd "/Users/sushant/Downloads/SRM SmartMove"
```

### 1.2 Initialize Git (if not already)

```bash
git init
```

### 1.3 Add the GitHub remote

```bash
git remote add origin https://github.com/Sushant920/SRM-SmartMove.git
```

If you already had a remote named `origin`, update it:

```bash
git remote set-url origin https://github.com/Sushant920/SRM-SmartMove.git
```

### 1.4 Stage and commit everything

```bash
git add .
git status
git commit -m "Initial commit: SRM SmartMove backend + Expo mobile app"
```

### 1.5 Push to GitHub

```bash
git branch -M main
git push -u origin main
```

If GitHub asks for login, use a **Personal Access Token** as password (Settings → Developer settings → Personal access tokens).  
Your code will be at: **https://github.com/Sushant920/SRM-SmartMove**

---

## Part 2: Deploy the backend (API)

The mobile app needs a **live API URL**. Deploy the backend to a free host and use MongoDB Atlas.

### 2.1 MongoDB Atlas (free database)

1. Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and sign up / log in.
2. Create a **free cluster** (e.g. M0).
3. **Database Access** → Add user (username + password; save the password).
4. **Network Access** → Add IP: `0.0.0.0/0` (allow from anywhere).
5. **Database** → Connect → **Connect your application** → copy the connection string.  
   It looks like:  
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/DBNAME?retryWrites=true&w=majority`  
   Replace `USER`, `PASSWORD`, and optionally `DBNAME` (e.g. `srm_smartmove`).

### 2.2 Deploy backend on Render (free)

1. Go to [https://render.com](https://render.com) and sign up (GitHub login is easiest).
2. **New** → **Web Service**.
3. Connect the repo **Sushant920/SRM-SmartMove**.
4. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. **Environment:**
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = your Atlas connection string from 2.1
   - (Optional) `PORT` – Render sets this; you can leave it unset.
6. Create the service. Render will build and deploy.
7. After deploy, copy the **URL**, e.g. `https://srm-smartmove-backend.onrender.com`.  
   This is your **API base URL**.

### 2.3 Seed the deployed database (optional)

From your machine (with Node installed):

```bash
cd backend
# Set Atlas URI for this run only
MONGODB_URI="mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/srm_smartmove?retryWrites=true&w=majority" npm run seed
```

Use the same `MONGODB_URI` you set on Render. If seed fails (e.g. connection refused), you can skip; the backend will still work with **in-memory mock data** when MongoDB is unreachable.

---

## Part 3: Use the deployed API in the mobile app

### 3.1 Set the API URL for production

In the repo, the app reads the API base URL from:

- **`mobile/src/config/api.js`** – default and Android emulator.
- **Environment variable** `EXPO_PUBLIC_API_URL` when building or running Expo.

For a **quick test** without rebuilding:

1. Open `mobile/src/config/api.js`.
2. Change the default URL to your Render URL, e.g.:

```javascript
const getBaseURL = () => {
  if (process.env.EXPO_PUBLIC_API_URL) return process.env.EXPO_PUBLIC_API_URL;
  // Production API (replace with your Render URL)
  if (__DEV__ === false) return 'https://srm-smartmove-backend.onrender.com';
  if (Platform.OS === 'android') return 'http://10.0.2.2:3000';
  return 'http://localhost:3000';
};
```

Or run Expo with the env var (no code change):

```bash
cd mobile
EXPO_PUBLIC_API_URL=https://YOUR-RENDER-URL.onrender.com npx expo start
```

Then open the app on device/simulator; it will use the deployed backend.

### 3.2 Commit and push the API URL change

If you edited `api.js`:

```bash
git add mobile/src/config/api.js
git commit -m "Use deployed API URL in production"
git push origin main
```

---

## Part 4: Optional – Run mobile app as a “website” (Expo Web)

Expo can run in the browser:

```bash
cd mobile
npx expo start --web
```

This uses the same API URL as in `api.js` or `EXPO_PUBLIC_API_URL`. For production web deploy you could use **Vercel** or **Netlify** with the Expo web build (out of scope here; the steps above are enough to have the app and API live).

---

## Summary

| Step | What you did |
|------|----------------|
| 1 | Push code to **https://github.com/Sushant920/SRM-SmartMove** |
| 2 | Create MongoDB Atlas cluster and get connection string |
| 3 | Deploy backend on **Render** (root: `backend`), set `MONGODB_URI` |
| 4 | Use Render URL in mobile app (`api.js` or `EXPO_PUBLIC_API_URL`) |
| 5 | (Optional) Seed Atlas from your machine; (optional) run `expo start --web` |

After this, the **backend is on the web** and the **mobile app** (Expo Go or simulator) can use it from anywhere by pointing to your Render URL.
