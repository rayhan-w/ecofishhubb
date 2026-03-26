import mongoose from 'mongoose';

const PublicationStatsSchema = new mongoose.Schema({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    required: true,
  },
  sortOrder: {
    type: Number,
    default: 0,
  },
});

export const PublicationStats = mongoose.model('PublicationStats', PublicationStatsSchema);
