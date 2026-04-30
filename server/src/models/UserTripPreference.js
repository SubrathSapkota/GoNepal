import mongoose from 'mongoose';

const userTripPreferenceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    activeBudgetMin: {
      type: Number,
      min: 0,
      default: 0,
    },
    activeBudgetMax: {
      type: Number,
      min: 0,
      default: 0,
    },
    activeDays: {
      type: Number,
      min: 1,
      max: 90,
      default: 7,
    },
    travelStyle: {
      type: String,
      enum: ['relaxed', 'family', 'luxury', 'solo', 'cultural and religious', 'historical', 'natural', 'adventure'],
      default: 'relaxed',
    },
    preferredDestinations: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('UserTripPreference', userTripPreferenceSchema);
