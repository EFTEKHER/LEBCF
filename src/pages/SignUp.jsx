import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import { auth, db } from '../firebase/config';  // import the Firebase configuration
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function SignUp() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation: check if passwords match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth, formData.email, formData.password
      );
      const user = userCredential.user;
      await setDoc(doc(db, "users", user.uid), {
        name: formData.name, email: formData.email, createdAt: new Date(),
        password: formData.password
      });
      console.log('User signed up');
    } catch (err) {
      setError("Signup failed: " + err.message);  // Better error handling
    }
    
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
          Sign Up
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-8"
        >
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block mb-1 font-medium text-[#323232]">
                <FaUser className="inline mr-2 text-[#323232]" />
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#9F805A]"
                required
              />
            </div>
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
            <div>
              <label htmlFor="confirmPassword" className="block mb-1 font-medium text-[#323232]">
                <FaLock className="inline mr-2 text-[#323232]" />
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#9F805A]"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#9F805A] text-white px-4 py-2 rounded hover:bg-[#81674C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#9F805A] focus:ring-offset-2"
            >
              Sign Up
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
