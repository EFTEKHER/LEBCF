import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Assuming you have AuthContext setup
import { getDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config'; // Assuming you have the correct Firebase configuration

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth(); // AuthContext to handle login
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
  
    try {
      // Login the user
      const userCredential = await login(formData.email, formData.password);
      const user = userCredential.user;
  
      // Fetch the user document from Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
  
        // Check if the user is an admin
        if (userData.isAdmin) {
          // Successful admin login
          console.log("Admin login successful");
          // Redirect to admin dashboard
          navigate('/admin-dashboard');
        } else {
          setError('You are not authorized as an admin.');
        }
      } else {
        setError('User data not found.');
      }
    } catch (err) {
      setError('Failed to log in. Please check your credentials.');
      console.error("Login failed:", err);  // Log the error for debugging purposes
    }
  
    setLoading(false);
  };
  

  return (
    <div className="min-h-screen bg-[#DDD0C8] flex items-center justify-center">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center text-[#323232]"
        >
           Login
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-8"
        >
          {error && <p className="text-red-600 mb-4">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block mb-1 font-medium text-[#323232]">
                <FaEnvelope className="inline mr-2 text-[#323232]" />
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#9F805A]"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block mb-1 font-medium text-[#323232]">
                <FaLock className="inline mr-2 text-[#323232]" />
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#9F805A]"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#9F805A] text-white px-4 py-2 rounded hover:bg-[#81674C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#9F805A] focus:ring-offset-2"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
