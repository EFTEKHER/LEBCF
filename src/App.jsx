import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import VisionMission from './pages/VisionMission';
import AboutUs from './pages/AboutUs.jsx';
import Advisor from './pages/Advisor.jsx';

import Teams from './pages/Teams.jsx';
import UpcomingEvents from './pages/UpcomingEvents.jsx';
import Journals from './pages/Journals.jsx';
import GuestFacilitators from './pages/GuestFacilitators.jsx';
import ExpectedAttendees from './pages/ExpectedAttendees.jsx';
import ContactUs from './pages/ContactUs.jsx';
import SignUp from './pages/SignUp.jsx';
import Login from './pages/Login.jsx';
import Gallery from './pages/Gallery.jsx';
import ProtectedRoute from '../src/admin/ProtectedRoutes.jsx';
import AdminDashboard from './admin/pages/AdminDashboard.jsx';  // Admin-specific page
import CoFounder from './pages/CoFounder.jsx';
import GoverningBoard from './pages/GoverningBoard.jsx';
import BoardOfDirectors from './pages/BoardOfDirectors.jsx';
import Notices from './pages/Notice.jsx';
import Articles from './pages/Articles.jsx';
import Partners from './pages/Partners.jsx';
import Blogs from "./pages/Blogs.jsx";
import NotFound from './pages/NotFound.jsx';
import BlogDetails from './pages/BlogDetails.jsx';
import CampusAmbasador from './pages/CampusAmbasador.jsx';
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/vision-mission" element={<VisionMission />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/advisor" element={<Advisor />} />
              <Route path="/board-of-directors" element={<BoardOfDirectors />} />
              <Route path="/cofounder" element={<CoFounder />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/upcoming-events" element={<UpcomingEvents />} />
              <Route path="/journals" element={<Journals />} />
              <Route path="/boardofdirector" element={<BoardOfDirectors />} />
              <Route path='/governingboard' element={<GoverningBoard />} />
              <Route path="/guest-facilitators" element={<GuestFacilitators />} />
              <Route path="/expected-attendees" element={<ExpectedAttendees />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/login" element={<Login />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/notice" element={<Notices />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/partner" element={<Partners />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/campus-ambassadors" element={<CampusAmbasador />} />

              {/* Route for the individual blog details page */}
              <Route path="/blogs/:blogId" element={<BlogDetails />} />
              {/* Protected routes */}
              <Route
                path="/user-dashboard"
                element={
                  <ProtectedRoute>
                    {/* Your user dashboard component here */}
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin-dashboard"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
