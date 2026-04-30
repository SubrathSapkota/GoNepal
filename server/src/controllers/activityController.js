import Activity from '../models/Activity.js';

export const getActivities = async (req, res, next) => {
  try {
    const { page = 1, limit = 12, destinationId, subCategory, difficulty, search } = req.query;
    const query = {};

    if (destinationId) query.destinationId = destinationId;
    if (subCategory) query.subCategory = subCategory;
    if (difficulty) query.difficulty = difficulty;
    if (search) query.name = { $regex: search, $options: 'i' };

    const total = await Activity.countDocuments(query);
    const data = await Activity.find(query)
      .populate('destinationId', 'name slug country')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, data, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (err) { next(err); }
};

export const getActivityById = async (req, res, next) => {
  try {
    const activity = await Activity.findById(req.params.id).populate('destinationId', 'name slug country');
    if (!activity) return res.status(404).json({ success: false, message: 'Activity not found' });
    res.json({ success: true, data: activity });
  } catch (err) { next(err); }
};
