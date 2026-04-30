import Place from '../models/Place.js';

export const getPlaces = async (req, res, next) => {
  try {
    const { page = 1, limit = 12, destinationId, category, search } = req.query;
    const query = {};

    if (destinationId) query.destinationId = destinationId;
    if (category) query.category = category;
    if (search) query.name = { $regex: search, $options: 'i' };

    const total = await Place.countDocuments(query);
    const data = await Place.find(query)
      .populate('destinationId', 'name slug country')
      .sort({ priorityScore: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, data, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (err) { next(err); }
};

export const getPlaceById = async (req, res, next) => {
  try {
    const place = await Place.findById(req.params.id).populate('destinationId', 'name slug country');
    if (!place) return res.status(404).json({ success: false, message: 'Place not found' });
    res.json({ success: true, data: place });
  } catch (err) { next(err); }
};
