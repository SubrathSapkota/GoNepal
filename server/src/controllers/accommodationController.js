import Accommodation from '../models/Accommodation.js';

export const getAccommodations = async (req, res, next) => {
  try {
    const { page = 1, limit = 12, destinationId, type, starRating, search } = req.query;
    const query = {};

    if (destinationId) query.destinationId = destinationId;
    if (type) query.type = type;
    if (starRating) query.starRating = Number(starRating);
    if (search) query.name = { $regex: search, $options: 'i' };

    const total = await Accommodation.countDocuments(query);
    const data = await Accommodation.find(query)
      .populate('destinationId', 'name slug country')
      .sort({ starRating: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, data, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (err) { next(err); }
};

export const getAccommodationById = async (req, res, next) => {
  try {
    const hotel = await Accommodation.findById(req.params.id).populate('destinationId', 'name slug country');
    if (!hotel) return res.status(404).json({ success: false, message: 'Accommodation not found' });
    res.json({ success: true, data: hotel });
  } catch (err) { next(err); }
};
