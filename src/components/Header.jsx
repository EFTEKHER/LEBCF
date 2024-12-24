import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';
import logo from "../assets/logo/logo.jpg"; // Ensure the logo path is correct

export default function Header() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [membersOpen, setMembersOpen] = useState(false); // State for Members dropdown
  const [papersOpen, setPapersOpen] = useState(false); // State for Papers and Others dropdown

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleMembers = () => setMembersOpen(!membersOpen); // Function to toggle Members dropdown
  const togglePapers = () => setPapersOpen(!papersOpen); // Function to toggle Papers and Others dropdown

  const closeMenu = () => {
    setMenuOpen(false);
    setMembersOpen(false); // Close members dropdown when menu closes
    setPapersOpen(false); // Close Papers dropdown when menu closes
  };

  // Function to handle both logout and closing the menu
  const handleLogoutAndClose = async () => {
    try {
      await logout(); // Call the logout function
      closeMenu(); // Close the menu
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className="bg-[#373435] text-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between bg-[#373435]">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="md:text-2xl text-xl font-bold"
          >
            <img
              src={logo}
              alt="Logo"
              className="w-12 h-12 mr-2 rounded"
            />
          </motion.div>

          {/* Hamburger Menu Icon for Mobile */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-2xl">
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {/* Desktop Menu (Only visible on medium and larger screens) */}
          <motion.ul
            className={`hidden md:flex md:space-x-4 md:items-center space-y-4 md:space-y-0 w-full md:w-auto`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <li>
              <Link to="/home" className="hover:text-[#DDD0C8] py-2">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about-us" className="hover:text-[#DDD0C8] py-2">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/vision-mission" className="hover:text-[#DDD0C8] py-2">
                Vision & Mission
              </Link>
            </li>

            {/* Papers and Others Dropdown for Desktop */}
            <li className="relative group">
              <button className="hover:text-[#DDD0C8] py-2">
                Papers and Others
              </button>
              <ul className="absolute left-0 bg-[#373435] hidden group-hover:block text-white rounded-md shadow-md space-y-1 z-50">
                <li>
                  <Link to="/journals" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Journals
                  </Link>
                </li>
                <li>
                  <Link to="/articles" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Articles
                  </Link>
                </li>
                <li>
                  <Link to="/notice" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Notice
                  </Link>
                </li>
                <li>
                  <Link to="/partner" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Partners
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/blogs" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Blogs
                  </Link>
                </li>
              </ul>
            </li>

            {/* Members Dropdown for Desktop */}
            <li className="relative group">
              <button className="hover:text-[#DDD0C8] py-2">
                Members
              </button>
              <ul className="absolute left-0 bg-[#373435] hidden group-hover:block text-white rounded-md shadow-md space-y-1 z-50">
                <li>
                  <Link to="/advisor" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Advisor
                  </Link>
                </li>
                <li>
                  <Link to="/cofounder" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Co-Founders
                  </Link>
                </li>
                <li>
                  <Link to="/campusambassadors" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Campus Ambassadors
                  </Link>
                </li>
                <li>
                  <Link to="/guest-facilitators" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Guest Facilitators
                  </Link>
                </li>
                <li>
                  <Link to="/governingboard" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Governing Board
                  </Link>
                </li>
                <li>
                  <Link to="/boardofdirector" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Board of Directors
                  </Link>
                </li>
                
                <li>
                  <Link to="/teams" className="block px-4 py-2 hover:text-[#DDD0C8]">
                    Our Team
                  </Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/upcoming-events" className="hover:text-[#DDD0C8] py-2">
                Events
              </Link>
            </li>
            <li>
              <Link to="/contact-us" className="hover:text-[#DDD0C8] py-2">
                Contact
              </Link>
            </li>
            <li>
              {user ? (
                <button 
                  onClick={handleLogoutAndClose}
                  className="block bg-[#323232] hover:bg-[#323242] text-white font-bold py-2 px-4 rounded transition duration-200"
                >
                  Logout
                </button>
              ) : (
                <Link to="/login" className="bg-[#323232] hover:bg-[#323242] text-white font-bold py-2 px-4 rounded transition duration-200">
                  Login
                </Link>
              )}
            </li>
            <li>
              <Link to="/signup" className="bg-[#323232] hover:bg-[#323242] text-white font-bold py-2 px-4 rounded transition duration-200">
                Sign Up
              </Link>
            </li>
          </motion.ul>

          {/* Mobile Menu (Only visible on small screens) */}
          {menuOpen && (
            <div className="fixed top-0 left-0 w-full h-screen bg-[#373435] z-50 flex flex-col items-center justify-between">
              {/* Logo at the top */}
              <motion.div
                className="mt-8"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <img src={logo} alt="Logo" className="w-16 h-16" />
              </motion.div>

              {/* Menu links */}
              <motion.ul
                className="flex-1 flex flex-col items-center justify-center space-y-6 text-lg text-white"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <li>
                  <Link to="/home" onClick={closeMenu} className="hover:text-[#DDD0C8]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about-us" onClick={closeMenu} className="hover:text-[#DDD0C8]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/vision-mission" onClick={closeMenu} className="hover:text-[#DDD0C8]">
                    Vision & Mission
                  </Link>
                </li>

                {/* Mobile Papers and Others Dropdown */}
                <li>
                  <button onClick={togglePapers} className="hover:text-[#DDD0C8]">
                    Papers and Others
                  </button>
                  {papersOpen && (
                    <ul className="bg-[#5A5859] text-white rounded-md shadow-md mt-2 space-y-1 z-50">
                      <li>
                        <Link to="/journals" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Journals
                        </Link>
                      </li>
                      <li>
                        <Link to="/articles" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Articles
                        </Link>
                      </li>
                      <li>
                        <Link to="/notice" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Notice
                        </Link>
                      </li>
                      <li>
                        <Link to="/partner" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Partner
                        </Link>
                      </li>
                      <li>
                        <Link to="/gallery" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Gallery
                        </Link>
                      </li>
                      <li>
                        <Link to="/blogs" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Blogs
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>

                {/* Mobile Members Dropdown */}
                <li>
                  <button onClick={toggleMembers} className="hover:text-[#DDD0C8]">
                    Members
                  </button>
                  {membersOpen && (
                    <ul className="bg-[#5A5859] text-white rounded-md shadow-md mt-2 space-y-1 z-50">
                      <li>
                        <Link to="/advisor" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Advisors
                        </Link>
                      </li>
                      <li>
                        <Link to="/cofounder" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Co-Founders
                        </Link>
                      </li>
                      <li>
                        <Link to="/guest-facilitators" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Guest Facilitators
                        </Link>
                      </li>
                      <li>
                        <Link to="/governingboard" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Governing Board
                        </Link>
                      </li>
                      <li>
                        <Link to="/boardofdirector" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Board of Directors
                        </Link>
                      </li>
                      <li>
                        <Link to="/campusambassadors" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Campus Ambassadors
                        </Link>
                      </li>
                      <li>
                        <Link to="/teams" onClick={closeMenu} className="block px-4 py-2 hover:text-[#DDD0C8]">
                          Our Team
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>

                <li>
                  <Link to="/upcoming-events" onClick={closeMenu} className="hover:text-[#DDD0C8]">
                    Events
                  </Link>
                </li>
                <li>
                  <Link to="/contact-us" onClick={closeMenu} className="hover:text-[#DDD0C8]">
                    Contact
                  </Link>
                </li>
                <li>
                  {user ? (
                    <button 
                      onClick={handleLogoutAndClose}
                      className="block bg-[#323232] hover:bg-[#323242] text-white font-bold py-2 px-4 rounded transition duration-200"
                    >
                      Logout
                    </button>
                  ) : (
                    <Link to="/login" onClick={closeMenu} className="bg-[#323232] hover:bg-[#323242] text-white font-bold py-2 px-4 rounded transition duration-200">
                      Login
                    </Link>
                  )}
                </li>
                <li>
                  <Link to="/signup" onClick={closeMenu} className="bg-[#323232] hover:bg-[#323242] text-white font-bold py-2 px-4 rounded transition duration-200">
                    Sign Up
                  </Link>
                </li>
              </motion.ul>

              {/* Close menu icon */}
              <div className="mb-8">
                <button onClick={toggleMenu} className="text-2xl">
                  {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
