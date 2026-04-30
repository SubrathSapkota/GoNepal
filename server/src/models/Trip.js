import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Trip title is required'],
      trim: true,
      maxlength: 100,
    },
    description: { type: String, maxlength: 1000 },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    destinations: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'Destination' },
    ],
    startDate: { type: Date },
    endDate: { type: Date },
    budget: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['planning', 'upcoming', 'ongoing', 'completed', 'cancelled'],
      default: 'planning',
    },
    isPublic: { type: Boolean, default: false },
    coverImage: { type: String, default: '' },
    notes: { type: String, maxlength: 2000 },
  },
  { timestamps: true }
);

export default mongoose.model('Trip', tripSchema);
