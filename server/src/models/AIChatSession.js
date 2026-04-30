import mongoose from 'mongoose';

const aiChatSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    sessionTitle: {
      type: String,
      trim: true,
      default: 'New Trip Plan',
    },
    initialBudget: {
      type: Number,
      min: 0,
      default: 0,
    },
    initialDays: {
      type: Number,
      min: 1,
      default: 7,
    },
    selectedDestination: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['active', 'completed'],
      default: 'active',
    },
  },
  { timestamps: true }
);

export default mongoose.model('AIChatSession', aiChatSessionSchema);
