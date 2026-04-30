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

const accommodationSchema = new mongoose.Schema(
  {
    destinationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Accommodation name is required'],
      trim: true,
    },
    starRating: {
      type: Number,
      enum: [1, 2, 3, 4, 5],
      default: 3,
    },
    type: {
      type: String,
      enum: ['hotel', 'resort', 'guesthouse', 'lodge', 'homestay'],
      required: true,
    },
    priceRangePerNight: {
      type: priceRangeSchema,
      default: () => ({ min: 0, max: 0, currency: 'NPR' }),
    },
    amenities: [{ type: String, trim: true }],
    location: {
      type: locationSchema,
      default: null,
    },
    nearbyPlaces: [{ type: String, trim: true }],
    imageUrls: [{ type: String, trim: true }],
    checkInTime: {
      type: String,
      trim: true,
      default: '14:00',
    },
    checkOutTime: {
      type: String,
      trim: true,
      default: '12:00',
    },
    tags: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

export default mongoose.model('Accommodation', accommodationSchema);
