import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import {  addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase/config'; // Firebase configuration setup


export default function ContactUs() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Initialize Firestore


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      // Add message to Firestore
      await addDoc(collection(db, 'messages'), {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: new Date(),
      });

      setIsSubmitting(false);
      setSuccessMessage('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting message: ', error);
      setIsSubmitting(false);
      setErrorMessage('Failed to send the message. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen bg-[#DDD0C8] text-[#323232]">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center text-bg-[#323232]"
        >
          Contact Us
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#D2D6C2D0] shadow-lg rounded-lg p-6"
          >
            <h2 className="text-2xl font-semibold mb-4 text-[#323232]">Get in Touch</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <FaEnvelope className="text-[#323232] mr-4" />
                <span>legalempowerment.bd.org@gmail.com</span>
              </div>
              <div className="flex items-center">
                <FaPhone className="text-[#323232] mr-4" />
                <span>+880 18757 68338</span>
              </div>
              <div className="flex items-center">
                <FaMapMarkerAlt className="text-[#323232] mr-4" />
                <span>Ababil Villa, Kulgaon H/S, Jalalabad, Chattogram</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-[#D2D6C2D0] shadow-lg rounded-lg p-6"
          >
            <h2 className="text-2xl font-semibold mb-4 text-bg-[#323232]">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-1 text-gray-700">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-1 text-gray-700">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label htmlFor="message" className="block mb-1 text-gray-700">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`bg-[#323232] text-white px-4 py-2 rounded hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
              {successMessage && <p className="text-green-600 mt-2">{successMessage}</p>}
              {errorMessage && <p className="text-red-600 mt-2">{errorMessage}</p>}
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
