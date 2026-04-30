import api from './axios';

// ── List endpoints ────────────────────────────────────────
export const fetchDestinations    = (p = {}) => api.get('/destinations',  { params: p }).then(r => r.data);
export const fetchPlaces          = (p = {}) => api.get('/places',         { params: p }).then(r => r.data);
export const fetchActivities      = (p = {}) => api.get('/activities',     { params: p }).then(r => r.data);
export const fetchAccommodations  = (p = {}) => api.get('/accommodations', { params: p }).then(r => r.data);
export const fetchRestaurants     = (p = {}) => api.get('/restaurants',    { params: p }).then(r => r.data);
export const fetchTourPackages    = (p = {}) => api.get('/tour-packages',  { params: p }).then(r => r.data);

// ── Detail endpoints ──────────────────────────────────────
export const fetchDestinationById   = (id)   => api.get(`/destinations/${id}`).then(r => r.data);
export const fetchPlaceById         = (id)   => api.get(`/places/${id}`).then(r => r.data);
export const fetchActivityById      = (id)   => api.get(`/activities/${id}`).then(r => r.data);
export const fetchAccommodationById = (id)   => api.get(`/accommodations/${id}`).then(r => r.data);
export const fetchRestaurantById    = (id)   => api.get(`/restaurants/${id}`).then(r => r.data);
export const fetchTourPackageBySlug = (slug) => api.get(`/tour-packages/${slug}`).then(r => r.data);
