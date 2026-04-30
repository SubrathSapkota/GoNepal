import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema(
  {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  { _id: false }
);

const entryFeeRangeSchema = new mongoose.Schema(
  {
    min: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
    currency: { type: String, default: 'NPR' },
  },
  { _id: false }
);

const placeSchema = new mongoose.Schema(
  {
    destinationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Place name is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: [
        'heritage',
        'religious',
        'lake',
        'viewpoint',
        'museum',
        'park',
        'market',
        'waterfall',
        'cave',
        'other',
      ],
      required: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    location: {
      type: locationSchema,
      default: null,
    },
    openHours: {
      type: String,
      trim: true,
      default: '',
    },
    entryFeeRange: {
      type: entryFeeRangeSchema,
      default: () => ({ min: 0, max: 0, currency: 'NPR' }),
    },
    visitDurationMinutes: {
      type: Number,
      min: 0,
      default: 60,
    },
    bestTimeToVisit: {
      type: String,
      trim: true,
      default: '',
    },
    nearbyArea: {
      type: String,
      trim: true,
      default: '',
    },
    imageUrls: [{ type: String, trim: true }],
    tags: [{ type: String, trim: true }],
    priorityScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 50,
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Place', placeSchema);
