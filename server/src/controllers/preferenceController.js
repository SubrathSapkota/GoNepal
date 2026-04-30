import UserTripPreference from '../models/UserTripPreference.js';

// GET /api/preferences
export const getPreferences = async (req, res, next) => {
  try {
    const prefs = await UserTripPreference.findOne({ userId: req.user._id });
    res.json({ success: true, data: prefs || null });
  } catch (err) {
    next(err);
  }
};

// PUT /api/preferences  (upsert)
export const savePreferences = async (req, res, next) => {
  try {
    const { activeBudgetMin, activeBudgetMax, activeDays, travelStyle, preferredDestinations } =
      req.body;

    const prefs = await UserTripPreference.findOneAndUpdate(
      { userId: req.user._id },
      {
        $set: {
          activeBudgetMin: activeBudgetMin ?? 0,
          activeBudgetMax: activeBudgetMax ?? 0,
          activeDays: activeDays ?? 7,
          travelStyle: travelStyle ?? 'relaxed',
          preferredDestinations: preferredDestinations ?? [],
        },
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.json({ success: true, data: prefs });
  } catch (err) {
    next(err);
  }
};
