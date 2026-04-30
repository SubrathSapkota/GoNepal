import mongoose from 'mongoose';

const geoCenterSchema = new mongoose.Schema(
  {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  { _id: false }
);

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Destination name is required'],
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
    type: {
      type: String,
      enum: ['city', 'region', 'trek', 'route'],
      required: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    stateProvince: {
      type: String,
      trim: true,
      default: '',
    },
    country: {
      type: String,
      trim: true,
      default: 'Nepal',
    },
    geoCenter: {
      type: geoCenterSchema,
      default: null,
    },
    bestTimeToVisit: [
      {
        type: String,
        trim: true,
      },
    ],
    difficultyLevel: {
      type: String,
      enum: ['easy', 'moderate', 'hard', null],
      default: null,
    },
    tags: [{ type: String, trim: true }],
    imageUrls: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

export default mongoose.model('Destination', destinationSchema);
