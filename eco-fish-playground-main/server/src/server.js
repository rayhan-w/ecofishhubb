import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Import routes
import authRoutes from './routes/authRoutes.js';
import teamMemberRoutes from './routes/teamMemberRoutes.js';
import publicationRoutes from './routes/publicationRoutes.js';
import publicationStatsRoutes from './routes/publicationStatsRoutes.js';
import researchProjectRoutes from './routes/researchProjectRoutes.js';
import alumniRoutes from './routes/alumniRoutes.js';
import collaboratorRoutes from './routes/collaboratorRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:8080',
  credentials: true,
}));

// MongoDB Connection
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/eco-fish';
mongoose.connect(mongoUri)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/team-members', teamMemberRoutes);
app.use('/api/publications', publicationRoutes);
app.use('/api/publication-stats', publicationStatsRoutes);
app.use('/api/research-projects', researchProjectRoutes);
app.use('/api/alumni', alumniRoutes);
app.use('/api/collaborators', collaboratorRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

export default app;
