import mongoose from 'mongoose';

const AlumniSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  description: String,
  imageUrl: String,
  category: {
    type: String,
    enum: ['phd', 'ms'],
    required: true,
  },
  sortOrder: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export const Alumni = mongoose.model('Alumni', AlumniSchema);
