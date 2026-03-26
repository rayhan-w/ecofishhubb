import mongoose from 'mongoose';

const PublicationSchema = new mongoose.Schema({
  content: {
    type: String,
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

export const Publication = mongoose.model('Publication', PublicationSchema);
