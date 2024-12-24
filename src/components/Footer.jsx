import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaEnvelope, FaInstagram } from 'react-icons/fa';
import logo from "../assets/logo/logo.jpg";

export default function Footer() {
  return (
    <footer className="bg-[#373435] text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center mb-4">
              <img
                src={logo}
                alt="Logo"
                className="w-12 h-12 mr-2 rounded-3xl"
              />
              <h3 className="text-xl font-semibold">Legal Empowerment Bangladesh</h3>
            </Link>
            <p className="text-sm">
              Empowering communities through legal knowledge and resources.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/home" className="hover:text-green-200">Home</Link></li>
              <li><Link to="/about-us" className="hover:text-green-200">About Us</Link></li>
              <li><Link to="/vision-mission" className="hover:text-green-200">Vision & Mission</Link></li>
              <li><Link to="/teams" className="hover:text-green-200">Our Teams</Link></li>
              <li><Link to="/contact-us" className="hover:text-green-200">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><Link to="/journals" className="hover:text-green-200">Journals</Link></li>
              <li><Link to="/upcoming-events" className="hover:text-green-200">Upcoming Events</Link></li>
              <li><Link to="/gallery" className="hover:text-green-200">Gallery</Link></li>
              <li><Link to="/guest-facilitators" className="hover:text-green-200">Guest Facilitators</Link></li>
              <li><Link to="/expected-attendees" className="hover:text-green-200">Expected Attendees</Link></li>
              <li><Link to="/blogs" className="hover:text-green-200">Blogs</Link></li> {/* Added Blogs link */}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Team</h4>
            <ul className="space-y-2">
              <li><Link to="/advisor" className="hover:text-green-200">Advisor</Link></li>
              <li><Link to="/cofounder" className="hover:text-green-200">Founders</Link></li>
              <li><Link to="/governingboard" className="hover:text-green-200">Governing Board</Link></li>
              <li><Link to="/boardofdirector" className="hover:text-green-200">Board of Directors</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Legal Empowerment Bangladesh
             deveoloped by <a href='https://www.linkedin.com/in/eftekher-ali-efte-589a82299/' className='no-underline' target='_blank'>Efte</a>.All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a
              href="https://www.facebook.com/profile.php?id=100085053355357"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-200"
              aria-label="Facebook"
            >
              <FaFacebook size={24} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-200"
              aria-label="Twitter"
            >
              <FaTwitter size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/legal-empowerment-bangladesh-leb-40b8412a7"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-200"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={24} />
            </a>
            <a href="https://www.instagram.com/legal_empowerment_bd/" target="_blank" rel="noopener noreferrer" className="hover:text-green-200" aria-label="Instagram">
              <FaInstagram size={24} />
            </a>
            <a href="mailto:legalempowerment.bd.org@gmail.com" className="hover:text-green-200" aria-label="Email">
              <FaEnvelope size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
