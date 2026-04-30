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

const restaurantSchema = new mongoose.Schema(
  {
    destinationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Restaurant name is required'],
      trim: true,
    },
    cuisineType: {
      type: String,
      trim: true,
      default: '',
    },
    mealTypes: [
      {
        type: String,
        enum: ['breakfast', 'lunch', 'dinner', 'brunch', 'snacks'],
      },
    ],
    priceRange: {
      type: priceRangeSchema,
      default: () => ({ min: 0, max: 0, currency: 'NPR' }),
    },
    vegetarianFriendly: {
      type: Boolean,
      default: false,
    },
    location: {
      type: locationSchema,
      default: null,
    },
    openingHours: {
      type: String,
      trim: true,
      default: '',
    },
    popularDishes: [{ type: String, trim: true }],
    imageUrls: [{ type: String, trim: true }],
    tags: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

export default mongoose.model('Restaurant', restaurantSchema);
