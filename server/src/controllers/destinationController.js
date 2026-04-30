import Destination from '../models/Destination.js';

// GET /api/destinations
export const getDestinations = async (req, res, next) => {
  try {
    const { page = 1, limit = 12, type, search } = req.query;
    const query = {};

    if (type) query.type = type;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { country: { $regex: search, $options: 'i' } },
        { stateProvince: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await Destination.countDocuments(query);
    const destinations = await Destination.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      success: true,
      data: destinations,
      pagination: { total, page: Number(page), pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/destinations/:id  (also accepts slug)
export const getDestinationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    // Try by ObjectId first, then by slug
    const isObjectId = /^[a-f\d]{24}$/i.test(id);
    const destination = isObjectId
      ? await Destination.findById(id)
      : await Destination.findOne({ slug: id });

    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }
    res.json({ success: true, data: destination });
  } catch (err) {
    next(err);
  }
};

// POST /api/destinations
export const createDestination = async (req, res, next) => {
  try {
    const destination = await Destination.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: destination });
  } catch (err) {
    next(err);
  }
};

// PUT /api/destinations/:id
export const updateDestination = async (req, res, next) => {
  try {
    const destination = await Destination.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }
    res.json({ success: true, data: destination });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/destinations/:id
export const deleteDestination = async (req, res, next) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }
    res.json({ success: true, message: 'Destination deleted' });
  } catch (err) {
    next(err);
  }
};

