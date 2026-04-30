import Trip from '../models/Trip.js';

// GET /api/trips  (own trips only)
export const getMyTrips = async (req, res, next) => {
  try {
    const trips = await Trip.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('destinations', 'name country coverImage');
    res.json({ success: true, data: trips });
  } catch (err) {
    next(err);
  }
};

// GET /api/trips/:id
export const getTripById = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id).populate(
      'destinations',
      'name country coverImage averageRating'
    );
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    if (!trip.isPublic && trip.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    res.json({ success: true, data: trip });
  } catch (err) {
    next(err);
  }
};

// POST /api/trips
export const createTrip = async (req, res, next) => {
  try {
    const trip = await Trip.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, data: trip });
  } catch (err) {
    next(err);
  }
};

// PUT /api/trips/:id
export const updateTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    Object.assign(trip, req.body);
    await trip.save();
    res.json({ success: true, data: trip });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/trips/:id
export const deleteTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    res.json({ success: true, message: 'Trip deleted' });
  } catch (err) {
    next(err);
  }
};
