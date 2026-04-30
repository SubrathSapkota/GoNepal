import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import NavbarLayout from './layouts/NavbarLayout';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

import Home          from './pages/Home';
import Login         from './pages/Login';
import Register      from './pages/Register';
import TripPreferences from './pages/TripPreferences';
import Explore       from './pages/Explore';
import About         from './pages/About';
import Preparations  from './pages/Preparations';
import Profile       from './pages/Profile';
import Chat          from './pages/Chat';
import NotFound      from './pages/NotFound';

// Detail pages
import DestinationDetail   from './pages/detail/DestinationDetail';
import PlaceDetail         from './pages/detail/PlaceDetail';
import ActivityDetail      from './pages/detail/ActivityDetail';
import AccommodationDetail from './pages/detail/AccommodationDetail';
import RestaurantDetail    from './pages/detail/RestaurantDetail';
import TourPackageDetail   from './pages/detail/TourPackageDetail';

function Protected({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          {/* Auth pages — no navbar/footer */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Chat — full-screen with navbar but no footer */}
          <Route element={<NavbarLayout />}>
            <Route path="/chat" element={<Protected><Chat /></Protected>} />
          </Route>

          {/* Main layout (with Navbar + Footer) */}
          <Route element={<MainLayout />}>
            <Route path="/"            element={<Home />} />
            <Route path="/about"       element={<About />} />
            <Route path="/preparations" element={<Preparations />} />
            <Route path="/explore"     element={<Explore />} />

            {/* Item detail pages */}
            <Route path="/explore/destinations/:id"  element={<DestinationDetail />} />
            <Route path="/explore/places/:id"        element={<PlaceDetail />} />
            <Route path="/explore/activities/:id"    element={<ActivityDetail />} />
            <Route path="/explore/stays/:id"         element={<AccommodationDetail />} />
            <Route path="/explore/restaurants/:id"   element={<RestaurantDetail />} />
            <Route path="/explore/packages/:slug"    element={<TourPackageDetail />} />

            {/* Protected */}
            <Route path="/preferences" element={<Protected><TripPreferences /></Protected>} />
            <Route path="/profile"     element={<Protected><Profile /></Protected>} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
