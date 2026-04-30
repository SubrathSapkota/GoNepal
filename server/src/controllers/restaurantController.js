import Restaurant from '../models/Restaurant.js';

export const getRestaurants = async (req, res, next) => {
  try {
    const { page = 1, limit = 12, destinationId, vegetarianFriendly, search } = req.query;
    const query = {};

    if (destinationId) query.destinationId = destinationId;
    if (vegetarianFriendly === 'true') query.vegetarianFriendly = true;
    if (search) query.name = { $regex: search, $options: 'i' };

    const total = await Restaurant.countDocuments(query);
    const data = await Restaurant.find(query)
      .populate('destinationId', 'name slug country')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, data, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (err) { next(err); }
};

export const getRestaurantById = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id).populate('destinationId', 'name slug country');
    if (!restaurant) return res.status(404).json({ success: false, message: 'Restaurant not found' });
    res.json({ success: true, data: restaurant });
  } catch (err) { next(err); }
};
