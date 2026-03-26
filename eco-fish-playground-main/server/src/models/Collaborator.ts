import mongoose from 'mongoose';

const CollaboratorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  affiliation: String,
  phone: String,
  email: String,
  imageUrl: String,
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

export const Collaborator = mongoose.model('Collaborator', CollaboratorSchema);
