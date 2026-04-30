import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema(
  {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  { _id: false }
);

const priceRangeSchema = new mongoose.Schema(
  {
    min: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
    currency: { type: String, default: 'NPR' },
  },
  { _id: false }
);

const activitySchema = new mongoose.Schema(
  {
    destinationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Activity name is required'],
      trim: true,
    },
    category: {
      type: String,
      default: 'activity',
      immutable: true,
    },
    subCategory: {
      type: String,
      enum: [
        'short_trek',
        'helicopter_ride',
        'wildlife_tour',
        'rafting',
        'adventure',
        'photography',
        'cultural',
        'other',
      ],
      required: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'moderate', 'hard'],
      default: 'easy',
    },
    durationHours: {
      type: Number,
      min: 0,
      default: 1,
    },
    bestSeason: {
      type: String,
      trim: true,
      default: '',
    },
    priceRange: {
      type: priceRangeSchema,
      default: () => ({ min: 0, max: 0, currency: 'NPR' }),
    },
    suitableFor: [{ type: String, trim: true }],
    location: {
      type: locationSchema,
      default: null,
    },
    imageUrls: [{ type: String, trim: true }],
    tags: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

export default mongoose.model('Activity', activitySchema);
