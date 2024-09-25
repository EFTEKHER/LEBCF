import React from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaBullseye } from 'react-icons/fa';

export default function VisionMission() {
  return (
    <div className="min-h-screen bg-[#DDD0C8] text-[#323232]"> {/* Updated background and text colors */}
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center"
        >
          Vision & Mission
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white shadow-lg rounded-lg p-6"
          >
            <div className="flex items-center mb-4">
              <FaEye className="text-3xl text-[#323232] mr-4" /> {/* Updated icon color */}
              <h2 className="text-2xl font-semibold">Our Vision</h2>
            </div>
            <p>
              To contribute to the creation of a more just and equitable society for all by disseminating legal knowledge among the general populace. We aspire to instigate positive transformations throughout the country, thereby paving the way for a more enlightened and just Bangladesh.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white shadow-lg rounded-lg p-6"
          >
            <div className="flex items-center mb-4">
              <FaBullseye className="text-3xl text-[#323232] mr-4" /> {/* Updated icon color */}
              <h2 className="text-2xl font-semibold">Our Mission</h2>
            </div>
            <p>
              To create a more just and equitable society for all by spreading legal knowledge among the general people. With the power of legal knowledge, we can foster positive change across the country and pave the way for a more informed and just Bangladesh.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <h3 className="text-2xl font-semibold mb-4">Our Motto</h3>
          <p className="text-xl italic">"Ignorance of the law is no excuse."</p>
        </motion.div>
      </div>
    </div>
  );
}
