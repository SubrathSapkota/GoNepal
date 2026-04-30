import TourPackage from '../models/TourPackage.js';

export const getTourPackages = async (req, res, next) => {
  try {
    const { page = 1, limit = 12, routeType, tripDifficulty, search } = req.query;
    const query = {};

    if (routeType) query.routeType = routeType;
    if (tripDifficulty) query.tripDifficulty = tripDifficulty;
    if (search) query.title = { $regex: search, $options: 'i' };

    const total = await TourPackage.countDocuments(query);
    const data = await TourPackage.find(query)
      .populate('destinations', 'name slug')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('-days');

    res.json({ success: true, data, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (err) { next(err); }
};

export const getTourPackageBySlug = async (req, res, next) => {
  try {
    const pkg = await TourPackage.findOne({ slug: req.params.slug })
      .populate('destinations', 'name slug country')
      .populate('days.placeRefs', 'name category')
      .populate('days.activityRefs', 'name subCategory')
      .populate('days.hotelSuggestions', 'name starRating type')
      .populate('days.restaurantSuggestions', 'name cuisineType');

    if (!pkg) return res.status(404).json({ success: false, message: 'Tour package not found' });
    res.json({ success: true, data: pkg });
  } catch (err) { next(err); }
};
