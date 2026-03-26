# MERN Stack Conversion Guide

This project has been successfully converted from a **Supabase + React** architecture to a complete **MERN Stack** (MongoDB, Express, React, Node.js).

## Project Structure

```
eco-fish-playground-main/
├── server/                    # Express backend
│   ├── src/
│   │   ├── models/          # MongoDB Mongoose models
│   │   ├── controllers/     # Route controllers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth middleware
│   │   └── server.ts        # Express server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env                 # Backend environment variables
├── src/                       # React frontend
│   ├── components/
│   │   ├── admin/          # Admin CRUD components (updated)
│   │   └── ...
│   ├── lib/
│   │   └── api.ts          # API client utilities
│   ├── hooks/
│   │   └── useAuth.tsx     # Updated auth hook
│   └── ...
├── .env.local                # Frontend environment variables
└── package.json
```

## Setup Instructions

### Prerequisites
- Node.js 16+
- npm or yarn
- MongoDB running locally or connection string

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   - Edit `server/.env` with your settings:
     ```
     MONGODB_URI=mongodb://localhost:27017/eco-fish
     PORT=5000
     JWT_SECRET=your-super-secret-key-change-in-production
     FRONTEND_URL=http://localhost:5173
     NODE_ENV=development
     ```

4. **Start the backend server:**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to root directory:**
   ```bash
   cd ..
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   - Edit `.env.local`:
     ```
     VITE_API_URL=http://localhost:5000/api
     ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## What Changed

### Database
- **Before:** Supabase (PostgreSQL-based)
- **After:** MongoDB with Mongoose ODM

### Authentication
- **Before:** Supabase Auth with JWT
- **After:** Custom JWT authentication with bcryptjs
- Token stored in localStorage
- Admin status determined by user role

### API Structure
All endpoints are prefixed with `/api/` and require authentication for write operations:

```
POST   /api/auth/signup              # Create new admin user
POST   /api/auth/signin              # Login

GET    /api/team-members            # Get all team members
POST   /api/team-members            # Create (admin only)
PUT    /api/team-members/:id        # Update (admin only)
DELETE /api/team-members/:id        # Delete (admin only)

GET    /api/publications            # Get all publications
POST   /api/publications            # Create (admin only)
PUT    /api/publications/:id        # Update (admin only)
DELETE /api/publications/:id        # Delete (admin only)

GET    /api/publication-stats       # Get all stats
POST   /api/publication-stats       # Create (admin only)
PUT    /api/publication-stats/:id   # Update (admin only)
DELETE /api/publication-stats/:id   # Delete (admin only)

GET    /api/research-projects       # Get all projects
POST   /api/research-projects       # Create (admin only)
PUT    /api/research-projects/:id   # Update (admin only)
DELETE /api/research-projects/:id   # Delete (admin only)

GET    /api/alumni                  # Get all alumni
POST   /api/alumni                  # Create (admin only)
PUT    /api/alumni/:id              # Update (admin only)
DELETE /api/alumni/:id              # Delete (admin only)

GET    /api/collaborators           # Get all collaborators
POST   /api/collaborators           # Create (admin only)
PUT    /api/collaborators/:id       # Update (admin only)
DELETE /api/collaborators/:id       # Delete (admin only)
```

### Frontend Changes

**useAuth Hook:**
- Now uses Express API instead of Supabase
- Stores JWT token in localStorage
- Parses JWT payload to determine admin status
- Token automatically sent with authenticated requests

**API Client:**
- New `lib/api.ts` utility for all API calls
- Automatic token injection in headers
- Error handling and response parsing

**Admin Components:**
- All admin components updated to use new API client
- Field names changed from snake_case to camelCase
- No breaking changes to UI/UX

## First Admin User Setup

To create your first admin user:

1. Start the backend and frontend
2. Go to `/admin/login`
3. Click "Sign Up" (if available) or use an API tool like Postman:
   ```bash
   POST http://localhost:5000/api/auth/signup
   Content-Type: application/json

   {
     "email": "admin@example.com",
     "password": "securepassword",
     "role": "admin"
   }
   ```
4. Use the credentials to log in

## Migration from Supabase

If you had existing data in Supabase, you'll need to:

1. Export data from Supabase (SQL or JSON)
2. Create a migration script to import into MongoDB
3. Ensure field names match the new schema (camelCase instead of snake_case)

## Environment Variables

### Backend (.env)
- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 5000)
- `JWT_SECRET`: Secret key for JWT signing
- `FRONTEND_URL`: Frontend URL for CORS
- `NODE_ENV`: Environment (development/production)

### Frontend (.env.local)
- `VITE_API_URL`: Backend API URL

## Production Deployment

### Backend
1. Set environment variables on your hosting platform
2. Build: `npm run build`
3. Start: `npm start`
4. Ensure MongoDB connection string is accessible

### Frontend
1. Build: `npm run build`
2. Deploy to static hosting (Vercel, Netlify, etc.)
3. Set `VITE_API_URL` to your production backend URL

## Troubleshooting

### "Cannot find module" errors
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Restart dev server

### CORS errors
- Check `FRONTEND_URL` in backend .env matches your frontend URL
- Ensure backend is running and accessible

### Authentication errors
- Verify JWT_SECRET is set correctly
- Check token is stored in localStorage
- Clear cache and retry

### MongoDB connection errors
- Ensure MongoDB is running: `mongosh` should show connection
- Check `MONGODB_URI` is correct
- Verify MongoDB is not using authentication without credentials in URI

## Next Steps

1. Set up environment-specific .env files for production
2. Configure MongoDB Atlas for cloud deployment
3. Set up CI/CD pipeline for automated deployments
4. Add input validation and error handling improvements
5. Implement file upload functionality
6. Add rate limiting and security headers
7. Set up logging and monitoring

## Tech Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing
- CORS enabled

### Frontend
- React 18+
- TypeScript
- Vite
- TanStack React Query
- Tailwind CSS + shadcn/ui
- Sonner for toasts

## Support

For issues or questions, refer to:
- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [React Docs](https://react.dev/)
