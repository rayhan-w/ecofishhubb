import mongoose from 'mongoose';

const ResearchProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['ongoing', 'completed'],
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

export const ResearchProject = mongoose.model('ResearchProject', ResearchProjectSchema);
