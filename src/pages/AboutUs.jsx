import React from 'react';
import { motion } from 'framer-motion';
import { FaBalanceScale, FaUsers, FaHandshake } from 'react-icons/fa';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-[#DDD0C8]">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center text-[#323232]"
        >
          About Us
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12 text-center"
        >
          <p className="text-xl text-[#323232]">
            Legal Empowerment Bangladesh - LEB is a non-profit, non-political organization dedicated to promoting legal awareness, facilitating access to legal services, and empowering individuals to understand their legal rights and responsibilities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white shadow-lg rounded-lg p-6 text-center"
          >
            <FaBalanceScale className="text-5xl text-[#323232] mb-4 mx-auto" />
            <h2 className="text-2xl font-semibold mb-2">Legal Research</h2>
            <p className="text-[#323232]">Conducting in-depth research on legal issues affecting our communities.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white shadow-lg rounded-lg p-6 text-center"
          >
            <FaUsers className="text-5xl text-[#323232] mb-4 mx-auto" />
            <h2 className="text-2xl font-semibold mb-2">Legal Education</h2>
            <p className="text-gray-700">Providing educational programs to raise legal awareness among citizens.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="bg-white shadow-lg rounded-lg p-6 text-center"
          >
            <FaHandshake className="text-5xl text-[#323232] mb-4 mx-auto" />
            <h2 className="text-2xl font-semibold mb-2">Community Empowerment</h2>
            <p className="text-gray-700">Empowering communities through legal knowledge and resources.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
