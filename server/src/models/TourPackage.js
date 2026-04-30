import mongoose from 'mongoose';

const budgetRangeSchema = new mongoose.Schema(
  {
    min: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
    currency: { type: String, default: 'USD' },
  },
  { _id: false }
);

const dayPlanSchema = new mongoose.Schema(
  {
    dayNumber: {
      type: Number,
      required: true,
      min: 1,
    },
    baseDestination: {
      type: String,
      trim: true,
      default: '',
    },
    morningPlan: {
      type: String,
      trim: true,
      default: '',
    },
    afternoonPlan: {
      type: String,
      trim: true,
      default: '',
    },
    eveningPlan: {
      type: String,
      trim: true,
      default: '',
    },
    overnightStayArea: {
      type: String,
      trim: true,
      default: '',
    },
    placeRefs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Place',
      },
    ],
    activityRefs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Activity',
      },
    ],
    hotelSuggestions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Accommodation',
      },
    ],
    restaurantSuggestions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
      },
    ],
    travelNotes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { _id: false }
);

const tourPackageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Package title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    routeType: {
      type: String,
      enum: ['tour', 'trek', 'mixed'],
      required: true,
    },
    durationDays: {
      type: Number,
      required: true,
      min: 1,
    },
    destinations: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Destination',
      },
    ],
    summary: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    tripDifficulty: {
      type: String,
      enum: ['easy', 'moderate', 'hard'],
      default: 'easy',
    },
    bestTimeToVisit: {
      type: String,
      trim: true,
      default: '',
    },
    budgetRange: {
      type: budgetRangeSchema,
      default: () => ({ min: 0, max: 0, currency: 'USD' }),
    },
    accommodationLevels: [{ type: String, trim: true }],
    imageUrls: [{ type: String, trim: true }],
    highlights: [{ type: String, trim: true }],
    isGuidedOnly: {
      type: Boolean,
      default: false,
    },
    days: {
      type: [dayPlanSchema],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model('TourPackage', tourPackageSchema);
