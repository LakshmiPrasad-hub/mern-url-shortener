# MERN URL Shortener

This project is a simple URL shortener built with the MERN stack.

## Contents
- `backend/` - Express + MongoDB API
- `frontend/` - React app

## Quick setup (local MongoDB)

1. Install Node.js (v18+ recommended) and MongoDB.
2. Backend:
   - `cd backend`
   - `cp .env.example .env` and edit (set ADMIN_TOKEN and MONGO_URI if needed)
   - `npm install`
   - `npm start` (or `npm run dev` with nodemon)
3. Frontend:
   - `cd frontend`
   - `npm install`
   - (optional) create `.env` with `REACT_APP_API_URL=http://localhost:5000`
   - `npm start`

Default backend port: 5000
Default frontend port: 3000

## Using MongoDB Atlas (cloud)
1. Create an Atlas cluster and get the connection string.
2. Set `MONGO_URI` in `backend/.env` to your Atlas URI.
3. Set `APP_HOST` in `.env` to the public URL you want in shortened links (e.g. https://yourdomain.com)
4. Start backend and frontend.

## Admin page
- In the frontend click "Show Admin Page"
- Enter the `ADMIN_TOKEN` value (from backend `.env`) into the token field and click Load.
- The admin page lists all shortened URLs and visit counts.

## Notes
- The short code uses `nanoid(6)`. Collision is unlikely but not impossible; for production you may wish to check duplicates or increase length.
- This zip includes `package.json` files; run `npm install` in both `backend` and `frontend` before running.

Good luck! — Generated for Lucky / Sobhan
