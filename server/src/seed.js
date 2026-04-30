/**
 * Seed script — populates all collections with Nepal tourism sample data.
 * Run: npm run seed
 */
import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

import User from './models/User.js';
import UserTripPreference from './models/UserTripPreference.js';
import Destination from './models/Destination.js';
import Place from './models/Place.js';
import Activity from './models/Activity.js';
import Accommodation from './models/Accommodation.js';
import Restaurant from './models/Restaurant.js';
import TourPackage from './models/TourPackage.js';
import AIChatSession from './models/AIChatSession.js';
import AIChatMessage from './models/AIChatMessage.js';
import Trip from './models/Trip.js';

const log = (msg) => console.log(`\n✅  ${msg}`);
const warn = (msg) => console.log(`⚠️   ${msg}`);

/* ─── 1. Connect ──────────────────────────────────────────── */
await mongoose.connect(process.env.MONGO_URI);
log('MongoDB connected');

/* ─── 2. Drop existing collections ───────────────────────── */
console.log('\n🗑️  Clearing existing data…');
await Promise.all([
  User.deleteMany(),
  UserTripPreference.deleteMany(),
  Destination.deleteMany(),
  Place.deleteMany(),
  Activity.deleteMany(),
  Accommodation.deleteMany(),
  Restaurant.deleteMany(),
  TourPackage.deleteMany(),
  AIChatSession.deleteMany(),
  AIChatMessage.deleteMany(),
  Trip.deleteMany(),
]);
log('All collections cleared');

/* ─── 3. Users ────────────────────────────────────────────── */
const passwordHash = await bcrypt.hash('Test@1234', 12);

const users = await User.insertMany([
  {
    name: 'Admin Nepal',
    email: 'admin@travellers.com',
    passwordHash,
    phone: '+977-9800000001',
    role: 'admin',
    lastLoginAt: new Date(),
  },
  {
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    passwordHash,
    phone: '+977-9800000002',
    role: 'user',
  },
  {
    name: 'Priya Thapa',
    email: 'priya@example.com',
    passwordHash,
    phone: '+977-9800000003',
    role: 'user',
  },
]);
log(`Users created (${users.length})`);

const [adminUser, user1, user2] = users;

/* ─── 4. User Trip Preferences ────────────────────────────── */
await UserTripPreference.insertMany([
  {
    userId: user1._id,
    activeBudgetMin: 500,
    activeBudgetMax: 1500,
    activeDays: 10,
    travelStyle: 'adventure',
    preferredDestinations: ['Pokhara', 'Annapurna Region', 'Chitwan'],
  },
  {
    userId: user2._id,
    activeBudgetMin: 1000,
    activeBudgetMax: 3000,
    activeDays: 14,
    travelStyle: 'luxury',
    preferredDestinations: ['Kathmandu', 'Bhaktapur', 'Mustang'],
  },
]);
log('UserTripPreferences created (2)');

/* ─── 5. Destinations ─────────────────────────────────────── */
const destinations = await Destination.insertMany([
  {
    name: 'Kathmandu',
    slug: 'kathmandu',
    type: 'city',
    description:
      'The capital of Nepal, home to ancient temples, bustling markets, and the gateway to the Himalayas.',
    stateProvince: 'Bagmati Province',
    country: 'Nepal',
    geoCenter: { lat: 27.7172, lng: 85.324 },
    bestTimeToVisit: ['October', 'November', 'March', 'April'],
    tags: ['culture', 'heritage', 'temples', 'history'],
    imageUrls: ['https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800'],
  },
  {
    name: 'Pokhara',
    slug: 'pokhara',
    type: 'city',
    description:
      'The adventure capital of Nepal, famous for Phewa Lake, paragliding, and stunning Annapurna views.',
    stateProvince: 'Gandaki Province',
    country: 'Nepal',
    geoCenter: { lat: 28.2096, lng: 83.9856 },
    bestTimeToVisit: ['October', 'November', 'December', 'March', 'April'],
    tags: ['adventure', 'lake', 'trekking', 'paragliding'],
    imageUrls: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800'],
  },
  {
    name: 'Chitwan',
    slug: 'chitwan',
    type: 'region',
    description:
      'Home to Chitwan National Park, a UNESCO World Heritage Site with rhinos, tigers, and crocodiles.',
    stateProvince: 'Bagmati Province',
    country: 'Nepal',
    geoCenter: { lat: 27.5291, lng: 84.354 },
    bestTimeToVisit: ['October', 'November', 'February', 'March', 'April'],
    difficultyLevel: 'easy',
    tags: ['wildlife', 'safari', 'jungle', 'national-park'],
    imageUrls: ['https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800'],
  },
  {
    name: 'Annapurna Circuit',
    slug: 'annapurna-circuit',
    type: 'trek',
    description:
      'One of the world\'s greatest treks, circling the Annapurna massif through diverse landscapes.',
    stateProvince: 'Gandaki Province',
    country: 'Nepal',
    geoCenter: { lat: 28.5975, lng: 84.0036 },
    bestTimeToVisit: ['October', 'November', 'March', 'April', 'May'],
    difficultyLevel: 'hard',
    tags: ['trekking', 'himalaya', 'high-altitude', 'adventure'],
    imageUrls: ['https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800'],
  },
  {
    name: 'Bhaktapur',
    slug: 'bhaktapur',
    type: 'city',
    description:
      'A well-preserved medieval city with remarkable pottery, weaving, and Newari architecture.',
    stateProvince: 'Bagmati Province',
    country: 'Nepal',
    geoCenter: { lat: 27.6722, lng: 85.4298 },
    bestTimeToVisit: ['September', 'October', 'November', 'March', 'April'],
    tags: ['heritage', 'culture', 'newari', 'architecture'],
    imageUrls: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'],
  },
  {
    name: 'Mustang',
    slug: 'mustang',
    type: 'region',
    description:
      'The "forbidden kingdom" — a remote, high-altitude desert region with Tibetan culture and dramatic landscapes.',
    stateProvince: 'Gandaki Province',
    country: 'Nepal',
    geoCenter: { lat: 28.9954, lng: 83.8489 },
    bestTimeToVisit: ['May', 'June', 'July', 'August', 'September'],
    difficultyLevel: 'hard',
    tags: ['remote', 'tibetan-culture', 'desert', 'monastery'],
    imageUrls: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'],
  },
]);
log(`Destinations created (${destinations.length})`);

const [kathmandu, pokhara, chitwan, annapurna, bhaktapur, mustang] = destinations;

/* ─── 6. Places ───────────────────────────────────────────── */
const places = await Place.insertMany([
  {
    destinationId: kathmandu._id,
    name: 'Pashupatinath Temple',
    category: 'religious',
    description: 'One of the most sacred Hindu temples in the world, dedicated to Lord Shiva.',
    location: { lat: 27.7105, lng: 85.3487 },
    openHours: '4:00 AM - 9:00 PM',
    entryFeeRange: { min: 0, max: 1500, currency: 'NPR' },
    visitDurationMinutes: 120,
    bestTimeToVisit: 'Early morning or evening aarti',
    nearbyArea: 'Gokarneshwor',
    imageUrls: ['https://images.unsplash.com/photo-1609947017136-9daf32a5e0ba?w=800'],
    tags: ['temple', 'hindu', 'sacred', 'UNESCO'],
    priorityScore: 95,
  },
  {
    destinationId: kathmandu._id,
    name: 'Boudhanath Stupa',
    category: 'religious',
    description: 'One of the largest spherical stupas in Nepal and a centre of Tibetan Buddhism.',
    location: { lat: 27.7215, lng: 85.362 },
    openHours: '5:00 AM - 10:00 PM',
    entryFeeRange: { min: 400, max: 400, currency: 'NPR' },
    visitDurationMinutes: 90,
    bestTimeToVisit: 'Early morning or during Losar festival',
    nearbyArea: 'Jorpati',
    imageUrls: ['https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800'],
    tags: ['buddhism', 'stupa', 'UNESCO', 'tibetan'],
    priorityScore: 93,
  },
  {
    destinationId: kathmandu._id,
    name: 'Swayambhunath (Monkey Temple)',
    category: 'religious',
    description: 'Ancient religious complex atop a hill with panoramic views of Kathmandu Valley.',
    location: { lat: 27.7149, lng: 85.2904 },
    openHours: 'Open 24 hours',
    entryFeeRange: { min: 200, max: 200, currency: 'NPR' },
    visitDurationMinutes: 90,
    bestTimeToVisit: 'Sunrise for best views',
    nearbyArea: 'Swayambhu',
    imageUrls: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'],
    tags: ['buddhism', 'stupa', 'UNESCO', 'viewpoint'],
    priorityScore: 90,
  },
  {
    destinationId: pokhara._id,
    name: 'Phewa Lake',
    category: 'lake',
    description: 'The second largest lake in Nepal, with stunning reflections of the Annapurna range.',
    location: { lat: 28.2141, lng: 83.9603 },
    openHours: 'Open 24 hours',
    entryFeeRange: { min: 0, max: 0, currency: 'NPR' },
    visitDurationMinutes: 120,
    bestTimeToVisit: 'Morning for mountain reflections',
    nearbyArea: 'Lakeside',
    imageUrls: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800'],
    tags: ['lake', 'mountains', 'boating', 'photography'],
    priorityScore: 92,
  },
  {
    destinationId: pokhara._id,
    name: 'Sarangkot Viewpoint',
    category: 'viewpoint',
    description: 'Famous sunrise viewpoint with spectacular views of the Annapurna Himalayan range.',
    location: { lat: 28.2459, lng: 83.9497 },
    openHours: 'Always open',
    entryFeeRange: { min: 0, max: 0, currency: 'NPR' },
    visitDurationMinutes: 120,
    bestTimeToVisit: 'Pre-dawn for sunrise over Annapurna',
    nearbyArea: 'Sarangkot',
    imageUrls: ['https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800'],
    tags: ['sunrise', 'viewpoint', 'himalaya', 'photography'],
    priorityScore: 88,
  },
  {
    destinationId: chitwan._id,
    name: 'Chitwan National Park',
    category: 'park',
    description: 'UNESCO World Heritage Site hosting rhinos, Bengal tigers, elephants, and gharials.',
    location: { lat: 27.5291, lng: 84.354 },
    openHours: '6:00 AM - 6:00 PM',
    entryFeeRange: { min: 1500, max: 3000, currency: 'NPR' },
    visitDurationMinutes: 480,
    bestTimeToVisit: 'October to March for best wildlife sightings',
    nearbyArea: 'Sauraha',
    imageUrls: ['https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800'],
    tags: ['wildlife', 'national-park', 'UNESCO', 'safari'],
    priorityScore: 96,
  },
  {
    destinationId: bhaktapur._id,
    name: 'Bhaktapur Durbar Square',
    category: 'heritage',
    description: 'A UNESCO World Heritage Site featuring remarkable medieval Newari architecture.',
    location: { lat: 27.6722, lng: 85.4298 },
    openHours: '7:00 AM - 7:00 PM',
    entryFeeRange: { min: 1500, max: 1500, currency: 'NPR' },
    visitDurationMinutes: 180,
    bestTimeToVisit: 'Morning on weekdays',
    nearbyArea: 'Bhaktapur City Center',
    imageUrls: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'],
    tags: ['heritage', 'UNESCO', 'newari', 'architecture', 'history'],
    priorityScore: 91,
  },
]);
log(`Places created (${places.length})`);

const [pashupatinath, boudhanath, swayambhu, phewaLake, sarangkot, chitwanPark, bhaktapurSquare] = places;

/* ─── 7. Activities ───────────────────────────────────────── */
const activities = await Activity.insertMany([
  {
    destinationId: pokhara._id,
    name: 'Paragliding over Pokhara',
    subCategory: 'adventure',
    description: 'Soar over Phewa Lake with stunning Himalayan views. One of the best paragliding spots in Asia.',
    difficulty: 'easy',
    durationHours: 1.5,
    bestSeason: 'September to May',
    priceRange: { min: 7000, max: 10000, currency: 'NPR' },
    suitableFor: ['beginners', 'families', 'solo travellers'],
    location: { lat: 28.2459, lng: 83.9497 },
    imageUrls: ['https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=800'],
    tags: ['paragliding', 'adventure', 'aerial', 'views'],
  },
  {
    destinationId: pokhara._id,
    name: 'Annapurna Base Camp Trek',
    subCategory: 'short_trek',
    description: 'A classic 7-day trek through rhododendron forests and Gurung villages to the Annapurna Sanctuary.',
    difficulty: 'moderate',
    durationHours: 168,
    bestSeason: 'October to November, March to April',
    priceRange: { min: 15000, max: 35000, currency: 'NPR' },
    suitableFor: ['moderate trekkers', 'nature lovers', 'photography enthusiasts'],
    location: { lat: 28.5312, lng: 83.8773 },
    imageUrls: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800'],
    tags: ['trekking', 'himalaya', 'annapurna', 'mountain'],
  },
  {
    destinationId: chitwan._id,
    name: 'Jeep Safari in Chitwan',
    subCategory: 'wildlife_tour',
    description: 'Exciting jeep safari through Chitwan National Park to spot rhinos, deer, and if lucky, Bengal tigers.',
    difficulty: 'easy',
    durationHours: 4,
    bestSeason: 'October to March',
    priceRange: { min: 2500, max: 4500, currency: 'NPR' },
    suitableFor: ['families', 'wildlife lovers', 'photographers'],
    location: { lat: 27.5291, lng: 84.354 },
    imageUrls: ['https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800'],
    tags: ['safari', 'wildlife', 'jeep', 'national-park'],
  },
  {
    destinationId: chitwan._id,
    name: 'Trishuli River Rafting',
    subCategory: 'rafting',
    description: 'Thrilling white-water rafting on the Trishuli River with Grade III-IV rapids.',
    difficulty: 'moderate',
    durationHours: 6,
    bestSeason: 'September to November, February to May',
    priceRange: { min: 3000, max: 6000, currency: 'NPR' },
    suitableFor: ['adventure seekers', 'groups', 'teens and adults'],
    location: { lat: 27.7565, lng: 84.818 },
    imageUrls: ['https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=800'],
    tags: ['rafting', 'river', 'adventure', 'whitewater'],
  },
  {
    destinationId: kathmandu._id,
    name: 'Helicopter Tour to Everest Base Camp',
    subCategory: 'helicopter_ride',
    description: 'Breathtaking helicopter flight to Everest Base Camp (5364m) with a mountain landing.',
    difficulty: 'easy',
    durationHours: 4,
    bestSeason: 'Year-round (best October-May)',
    priceRange: { min: 35000, max: 60000, currency: 'NPR' },
    suitableFor: ['luxury travellers', 'elderly', 'families with children'],
    location: { lat: 28.0026, lng: 86.8528 },
    imageUrls: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'],
    tags: ['helicopter', 'everest', 'luxury', 'aerial'],
  },
  {
    destinationId: kathmandu._id,
    name: 'Cultural Photography Walk in Kathmandu',
    subCategory: 'photography',
    description: 'Guided photography walk through hidden alleys, morning markets, and ancient temples of Kathmandu.',
    difficulty: 'easy',
    durationHours: 4,
    bestSeason: 'Year-round',
    priceRange: { min: 2000, max: 4000, currency: 'NPR' },
    suitableFor: ['photographers', 'culture enthusiasts', 'solo travellers'],
    location: { lat: 27.7172, lng: 85.324 },
    imageUrls: ['https://images.unsplash.com/photo-1609947017136-9daf32a5e0ba?w=800'],
    tags: ['photography', 'culture', 'walking-tour', 'heritage'],
  },
]);
log(`Activities created (${activities.length})`);

const [paragliding, abcTrek, jeepSafari, rafting, helicopterTour, photoWalk] = activities;

/* ─── 8. Accommodations ───────────────────────────────────── */
const hotels = await Accommodation.insertMany([
  {
    destinationId: kathmandu._id,
    name: 'Hotel Yak & Yeti',
    starRating: 5,
    type: 'hotel',
    priceRangePerNight: { min: 12000, max: 25000, currency: 'NPR' },
    amenities: ['Pool', 'Spa', 'WiFi', 'Restaurant', 'Bar', 'Gym', 'Airport Shuttle'],
    location: { lat: 27.7151, lng: 85.3129 },
    nearbyPlaces: ['Thamel', 'Royal Palace', 'Garden of Dreams'],
    imageUrls: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'],
    checkInTime: '14:00',
    checkOutTime: '12:00',
    tags: ['luxury', '5-star', 'heritage', 'central'],
  },
  {
    destinationId: kathmandu._id,
    name: 'Thamel Eco Resort',
    starRating: 3,
    type: 'resort',
    priceRangePerNight: { min: 3500, max: 6000, currency: 'NPR' },
    amenities: ['Garden', 'WiFi', 'Restaurant', 'Rooftop'],
    location: { lat: 27.7178, lng: 85.3131 },
    nearbyPlaces: ['Thamel', 'Swayambhunath'],
    imageUrls: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'],
    checkInTime: '14:00',
    checkOutTime: '11:00',
    tags: ['eco', 'budget-friendly', 'thamel', 'backpacker'],
  },
  {
    destinationId: pokhara._id,
    name: 'Temple Tree Resort & Spa',
    starRating: 5,
    type: 'resort',
    priceRangePerNight: { min: 18000, max: 40000, currency: 'NPR' },
    amenities: ['Pool', 'Spa', 'WiFi', 'Restaurant', 'Lakeside Garden', 'Yoga'],
    location: { lat: 28.2141, lng: 83.9557 },
    nearbyPlaces: ['Phewa Lake', 'Lakeside Market'],
    imageUrls: ['https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=800'],
    checkInTime: '15:00',
    checkOutTime: '12:00',
    tags: ['luxury', 'lakeside', 'spa', 'romantic'],
  },
  {
    destinationId: pokhara._id,
    name: 'Lakeside Guesthouse',
    starRating: 3,
    type: 'guesthouse',
    priceRangePerNight: { min: 1500, max: 3000, currency: 'NPR' },
    amenities: ['WiFi', 'Hot Shower', 'Common Room', 'Breakfast'],
    location: { lat: 28.2087, lng: 83.9569 },
    nearbyPlaces: ['Phewa Lake', 'Barahi Temple'],
    imageUrls: ['https://images.unsplash.com/photo-1518733057094-95b53143d2a7?w=800'],
    checkInTime: '12:00',
    checkOutTime: '10:00',
    tags: ['budget', 'guesthouse', 'lakeside', 'backpacker'],
  },
  {
    destinationId: chitwan._id,
    name: 'Kasara Resort Chitwan',
    starRating: 4,
    type: 'resort',
    priceRangePerNight: { min: 10000, max: 20000, currency: 'NPR' },
    amenities: ['Pool', 'WiFi', 'Restaurant', 'Jungle View', 'Safari Desk'],
    location: { lat: 27.5178, lng: 84.3682 },
    nearbyPlaces: ['Chitwan National Park', 'Elephant Breeding Centre'],
    imageUrls: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'],
    checkInTime: '14:00',
    checkOutTime: '12:00',
    tags: ['jungle', 'wildlife', '4-star', 'safari'],
  },
  {
    destinationId: mustang._id,
    name: 'Hotel Mustang Holiday Inn',
    starRating: 3,
    type: 'lodge',
    priceRangePerNight: { min: 5000, max: 9000, currency: 'NPR' },
    amenities: ['WiFi', 'Restaurant', 'Heating', 'Mountain Views'],
    location: { lat: 28.9954, lng: 83.8489 },
    nearbyPlaces: ['Lo Manthang Palace', 'Mustang Cave'],
    imageUrls: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'],
    checkInTime: '13:00',
    checkOutTime: '11:00',
    tags: ['lodge', 'remote', 'mountain', 'tibetan'],
  },
]);
log(`Accommodations created (${hotels.length})`);

const [yakYeti, thamelEco, templeTree, lakesideGuest, kasara, mustangHotel] = hotels;

/* ─── 9. Restaurants ──────────────────────────────────────── */
const restaurants = await Restaurant.insertMany([
  {
    destinationId: kathmandu._id,
    name: 'Krishnarpan Restaurant',
    cuisineType: 'Nepali',
    mealTypes: ['lunch', 'dinner'],
    priceRange: { min: 3000, max: 8000, currency: 'NPR' },
    vegetarianFriendly: true,
    location: { lat: 27.7141, lng: 85.3113 },
    openingHours: '12:00 PM - 10:00 PM',
    popularDishes: ['Dal Bhat', 'Newari Set', 'Sekuwa', 'Momos'],
    imageUrls: ['https://images.unsplash.com/photo-1567529684892-09290a1b2d05?w=800'],
    tags: ['fine-dining', 'nepali', 'cultural', 'heritage'],
  },
  {
    destinationId: kathmandu._id,
    name: 'OR2K Restaurant',
    cuisineType: 'Middle Eastern / Vegetarian',
    mealTypes: ['breakfast', 'lunch', 'dinner'],
    priceRange: { min: 800, max: 2000, currency: 'NPR' },
    vegetarianFriendly: true,
    location: { lat: 27.7164, lng: 85.3138 },
    openingHours: '8:00 AM - 11:00 PM',
    popularDishes: ['Shakshuka', 'Falafel Wrap', 'Hummus Platter'],
    imageUrls: ['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800'],
    tags: ['vegetarian', 'thamel', 'budget', 'popular'],
  },
  {
    destinationId: pokhara._id,
    name: 'Moondance Restaurant',
    cuisineType: 'International / Nepali',
    mealTypes: ['breakfast', 'lunch', 'dinner'],
    priceRange: { min: 600, max: 2500, currency: 'NPR' },
    vegetarianFriendly: true,
    location: { lat: 28.2091, lng: 83.9573 },
    openingHours: '7:30 AM - 10:30 PM',
    popularDishes: ['Pancakes', 'Apple Pie', 'Dal Bhat', 'Pasta'],
    imageUrls: ['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800'],
    tags: ['lakeside', 'popular', 'breakfast', 'backpacker'],
  },
  {
    destinationId: pokhara._id,
    name: 'Beam Beam Restaurant',
    cuisineType: 'Tibetan / Nepali',
    mealTypes: ['breakfast', 'lunch', 'dinner'],
    priceRange: { min: 400, max: 1200, currency: 'NPR' },
    vegetarianFriendly: true,
    location: { lat: 28.2098, lng: 83.9565 },
    openingHours: '7:00 AM - 9:00 PM',
    popularDishes: ['Tibetan Bread', 'Thukpa', 'Buff Momos', 'Tongba'],
    imageUrls: ['https://images.unsplash.com/photo-1567529684892-09290a1b2d05?w=800'],
    tags: ['tibetan', 'budget', 'authentic', 'local'],
  },
  {
    destinationId: chitwan._id,
    name: 'KC Restaurant Sauraha',
    cuisineType: 'Nepali / Indian',
    mealTypes: ['breakfast', 'lunch', 'dinner'],
    priceRange: { min: 500, max: 1500, currency: 'NPR' },
    vegetarianFriendly: true,
    location: { lat: 27.5648, lng: 84.4945 },
    openingHours: '7:00 AM - 9:30 PM',
    popularDishes: ['Dal Bhat', 'Chicken Curry', 'Jungle Fish', 'Sel Roti'],
    imageUrls: ['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800'],
    tags: ['local', 'budget', 'nepali', 'sauraha'],
  },
]);
log(`Restaurants created (${restaurants.length})`);

const [krishnarpan, or2k, moondance, beamBeam, kcRestaurant] = restaurants;

/* ─── 10. Tour Packages ───────────────────────────────────── */
await TourPackage.insertMany([
  {
    title: 'Kathmandu–Pokhara–Chitwan Classic Tour',
    slug: 'kathmandu-pokhara-chitwan-classic',
    routeType: 'tour',
    durationDays: 9,
    destinations: [kathmandu._id, pokhara._id, chitwan._id],
    summary:
      'Nepal\'s most popular cultural triangle — explore ancient temples in Kathmandu, relax by Phewa Lake in Pokhara, and thrill in Chitwan\'s jungle safari.',
    tripDifficulty: 'easy',
    bestTimeToVisit: 'October to April',
    budgetRange: { min: 800, max: 2000, currency: 'USD' },
    accommodationLevels: ['3-star', '4-star'],
    highlights: [
      'Pashupatinath & Boudhanath temples',
      'Boating on Phewa Lake',
      'Paragliding in Pokhara',
      'Jeep safari in Chitwan National Park',
      'Elephant breeding centre visit',
    ],
    isGuidedOnly: false,
    imageUrls: ['https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800'],
    days: [
      {
        dayNumber: 1,
        baseDestination: 'Kathmandu',
        morningPlan: 'Arrival at Tribhuvan International Airport, hotel check-in',
        afternoonPlan: 'Explore Thamel market and orientation walk',
        eveningPlan: 'Welcome dinner at Krishnarpan Restaurant',
        overnightStayArea: 'Thamel, Kathmandu',
        placeRefs: [],
        activityRefs: [],
        hotelSuggestions: [yakYeti._id, thamelEco._id],
        restaurantSuggestions: [krishnarpan._id],
        travelNotes: 'Rest well after flight. Drink water to acclimatize.',
      },
      {
        dayNumber: 2,
        baseDestination: 'Kathmandu',
        morningPlan: 'Visit Pashupatinath Temple and Boudhanath Stupa',
        afternoonPlan: 'Visit Swayambhunath (Monkey Temple)',
        eveningPlan: 'Street food in Thamel, photography walk',
        overnightStayArea: 'Thamel, Kathmandu',
        placeRefs: [pashupatinath._id, boudhanath._id, swayambhu._id],
        activityRefs: [photoWalk._id],
        hotelSuggestions: [yakYeti._id, thamelEco._id],
        restaurantSuggestions: [or2k._id],
        travelNotes: 'Wear modest clothing for temples.',
      },
      {
        dayNumber: 3,
        baseDestination: 'Kathmandu → Pokhara',
        morningPlan: 'Drive or fly to Pokhara (200km / 45min flight)',
        afternoonPlan: 'Lakeside walk, boat ride on Phewa Lake',
        eveningPlan: 'Sunset view from lakeside, dinner at Moondance',
        overnightStayArea: 'Lakeside, Pokhara',
        placeRefs: [phewaLake._id],
        activityRefs: [],
        hotelSuggestions: [templeTree._id, lakesideGuest._id],
        restaurantSuggestions: [moondance._id],
        travelNotes: 'Tourist bus takes 7 hours. Flight is 45 minutes.',
      },
      {
        dayNumber: 4,
        baseDestination: 'Pokhara',
        morningPlan: 'Sunrise at Sarangkot, early morning Annapurna views',
        afternoonPlan: 'Paragliding over Phewa Lake',
        eveningPlan: 'Rest and explore lakeside restaurants',
        overnightStayArea: 'Lakeside, Pokhara',
        placeRefs: [sarangkot._id],
        activityRefs: [paragliding._id],
        hotelSuggestions: [templeTree._id, lakesideGuest._id],
        restaurantSuggestions: [beamBeam._id],
        travelNotes: 'Paragliding season is Sep-May. Book in advance.',
      },
      {
        dayNumber: 5,
        baseDestination: 'Pokhara → Chitwan',
        morningPlan: 'Early breakfast, drive to Chitwan (4-5 hours)',
        afternoonPlan: 'Check-in and elephant breeding centre visit',
        eveningPlan: 'Cultural Tharu dance show',
        overnightStayArea: 'Sauraha, Chitwan',
        placeRefs: [],
        activityRefs: [],
        hotelSuggestions: [kasara._id],
        restaurantSuggestions: [kcRestaurant._id],
        travelNotes: 'Bring light cotton clothes. Avoid bright colors in jungle.',
      },
      {
        dayNumber: 6,
        baseDestination: 'Chitwan',
        morningPlan: 'Morning jeep safari in Chitwan National Park',
        afternoonPlan: 'Canoe ride on Rapti River',
        eveningPlan: 'Campfire and jungle stories',
        overnightStayArea: 'Sauraha, Chitwan',
        placeRefs: [chitwanPark._id],
        activityRefs: [jeepSafari._id],
        hotelSuggestions: [kasara._id],
        restaurantSuggestions: [kcRestaurant._id],
        travelNotes: 'Best time for rhino and tiger sightings is 6-9 AM.',
      },
      {
        dayNumber: 7,
        baseDestination: 'Chitwan → Kathmandu',
        morningPlan: 'Final nature walk, check-out',
        afternoonPlan: 'Drive back to Kathmandu (5 hours)',
        eveningPlan: 'Souvenir shopping in Thamel',
        overnightStayArea: 'Thamel, Kathmandu',
        placeRefs: [],
        activityRefs: [],
        hotelSuggestions: [yakYeti._id],
        restaurantSuggestions: [krishnarpan._id],
        travelNotes: 'Consider overnight bus to save a day.',
      },
      {
        dayNumber: 8,
        baseDestination: 'Kathmandu',
        morningPlan: 'Visit Bhaktapur Durbar Square (day trip, 13km)',
        afternoonPlan: 'Pottery workshop in Bhaktapur',
        eveningPlan: 'Farewell dinner at fine-dining restaurant',
        overnightStayArea: 'Thamel, Kathmandu',
        placeRefs: [bhaktapurSquare._id],
        activityRefs: [],
        hotelSuggestions: [yakYeti._id],
        restaurantSuggestions: [krishnarpan._id],
        travelNotes: 'Bhaktapur entry fee is NPR 1500 for foreigners.',
      },
      {
        dayNumber: 9,
        baseDestination: 'Kathmandu',
        morningPlan: 'Final packing, last-minute shopping',
        afternoonPlan: 'Transfer to Tribhuvan International Airport',
        eveningPlan: 'Departure',
        overnightStayArea: '',
        placeRefs: [],
        activityRefs: [],
        hotelSuggestions: [],
        restaurantSuggestions: [],
        travelNotes: 'Reach airport 3 hours before international flight.',
      },
    ],
  },
  {
    title: 'Annapurna Base Camp Trek',
    slug: 'annapurna-base-camp-trek',
    routeType: 'trek',
    durationDays: 10,
    destinations: [kathmandu._id, pokhara._id, annapurna._id],
    summary:
      'A spectacular trek through diverse landscapes — rhododendron forests, Gurung villages, and the breathtaking Annapurna Sanctuary at 4130m.',
    tripDifficulty: 'moderate',
    bestTimeToVisit: 'October–November, March–April',
    budgetRange: { min: 1200, max: 2800, currency: 'USD' },
    accommodationLevels: ['teahouse', 'guesthouse', '3-star'],
    highlights: [
      'Annapurna Base Camp at 4130m',
      'Machapuchare (Fishtail Mountain) views',
      'Trek through Gurung heritage villages',
      'Hot spring at Jhinu Danda',
      'Sunrise over Annapurna I',
    ],
    isGuidedOnly: false,
    imageUrls: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800'],
    days: [
      {
        dayNumber: 1,
        baseDestination: 'Kathmandu',
        morningPlan: 'Arrival in Kathmandu, trek preparation',
        afternoonPlan: 'Gear check and briefing',
        eveningPlan: 'Rest',
        overnightStayArea: 'Kathmandu',
        placeRefs: [],
        activityRefs: [],
        hotelSuggestions: [thamelEco._id],
        restaurantSuggestions: [or2k._id],
        travelNotes: 'Obtain ACAP and TIMS permits in Kathmandu.',
      },
      {
        dayNumber: 2,
        baseDestination: 'Kathmandu → Pokhara',
        morningPlan: 'Fly to Pokhara (45 min)',
        afternoonPlan: 'Lakeside exploration and gear shopping',
        eveningPlan: 'Trek briefing dinner',
        overnightStayArea: 'Pokhara Lakeside',
        placeRefs: [phewaLake._id],
        activityRefs: [],
        hotelSuggestions: [lakesideGuest._id],
        restaurantSuggestions: [moondance._id],
        travelNotes: 'Buy last-minute trekking supplies in Pokhara.',
      },
      {
        dayNumber: 3,
        baseDestination: 'Pokhara → Tikhedhunga (1540m)',
        morningPlan: 'Drive to Nayapul (1.5 hrs), trek to Tikhedhunga',
        afternoonPlan: 'Riverside walk, arrival at teahouse',
        eveningPlan: 'Rest and acclimatize',
        overnightStayArea: 'Tikhedhunga',
        placeRefs: [],
        activityRefs: [abcTrek._id],
        hotelSuggestions: [],
        restaurantSuggestions: [],
        travelNotes: 'Trek distance: ~12km, 5-6 hours.',
      },
    ],
  },
]);
log('Tour Packages created (2)');

/* ─── 11. AI Chat Sessions & Messages ─────────────────────── */
const session1 = await AIChatSession.create({
  userId: user1._id,
  sessionTitle: 'Planning 10-Day Nepal Trip',
  initialBudget: 1200,
  initialDays: 10,
  selectedDestination: 'Pokhara',
  status: 'active',
});

await AIChatMessage.insertMany([
  {
    sessionId: session1._id,
    role: 'user',
    message: 'I want to plan a 10-day adventure trip to Nepal with a budget of $1200. I love trekking and wildlife.',
    structuredResponse: null,
  },
  {
    sessionId: session1._id,
    role: 'assistant',
    message:
      'Great choices! For a 10-day adventure trip with $1200, I recommend: Kathmandu (3 days) → Pokhara + Annapurna Short Trek (5 days) → Chitwan Safari (2 days). This perfectly balances culture, trekking, and wildlife.',
    structuredResponse: {
      suggestedRoute: ['Kathmandu', 'Pokhara', 'ABC Trek', 'Chitwan'],
      estimatedCost: { accommodation: 350, food: 200, activities: 400, transport: 150 },
      difficulty: 'moderate',
    },
  },
  {
    sessionId: session1._id,
    role: 'user',
    message: 'Sounds great! Can you include the Annapurna Base Camp trek?',
    structuredResponse: null,
  },
  {
    sessionId: session1._id,
    role: 'assistant',
    message:
      'Absolutely! The Annapurna Base Camp trek is 7-8 days on its own. I\'d suggest extending your trip to 14 days or opting for the Poon Hill 3-day trek as a shorter but equally spectacular option.',
    structuredResponse: {
      options: [
        { name: 'Extend to 14 days', cost: 1800, difficulty: 'moderate' },
        { name: 'Poon Hill (3-day) instead', cost: 1200, difficulty: 'easy' },
      ],
    },
  },
]);
log('AIChatSession + Messages created');

/* ─── 12. Trips (user saved trips) ───────────────────────── */
await Trip.insertMany([
  {
    title: 'My Nepal Adventure 2025',
    description: 'Dream trip to Nepal — Kathmandu, Pokhara, and Chitwan',
    user: user1._id,
    destinations: [kathmandu._id, pokhara._id, chitwan._id],
    startDate: new Date('2025-10-15'),
    endDate: new Date('2025-10-24'),
    budget: 1400,
    status: 'upcoming',
    isPublic: true,
    notes: 'Need to book paragliding and jeep safari in advance.',
  },
  {
    title: 'Luxury Mustang Expedition',
    description: 'Exploring the forbidden kingdom with luxury lodges',
    user: user2._id,
    destinations: [kathmandu._id, mustang._id],
    startDate: new Date('2025-06-01'),
    endDate: new Date('2025-06-12'),
    budget: 4500,
    status: 'planning',
    isPublic: false,
    notes: 'Restricted Area Permit required. Apply 3 months in advance.',
  },
]);
log('Trips created (2)');

/* ─── Done ────────────────────────────────────────────────── */
console.log('\n🎉  Seed complete! Summary:');
console.log('   👤  Users              : 3  (admin@travellers.com / Test@1234)');
console.log('   ⚙️   Trip Preferences   : 2');
console.log('   📍  Destinations       : 6  (Kathmandu, Pokhara, Chitwan, Annapurna, Bhaktapur, Mustang)');
console.log('   🗺️   Places             : 7');
console.log('   🏃  Activities         : 6');
console.log('   🏨  Accommodations     : 6');
console.log('   🍽️   Restaurants        : 5');
console.log('   📦  Tour Packages      : 2');
console.log('   🤖  AI Chat Sessions   : 1  (4 messages)');
console.log('   🧳  Trips              : 2');
console.log('\n   Database: travellers  (mongodb://localhost:27017)');
console.log('\n');

await mongoose.disconnect();
process.exit(0);
