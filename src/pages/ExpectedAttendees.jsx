import React from 'react';
import { motion } from 'framer-motion';
import { FaUserGraduate, FaBalanceScale, FaUniversity, FaUsers } from 'react-icons/fa';

const attendeeGroups = [
  {
    name: "Law Students",
    icon: FaUserGraduate,
    description: "Undergraduate and postgraduate law students from various universities across Bangladesh."
  },
  {
    name: "Legal Professionals",
    icon: FaBalanceScale,
    description: "Practicing lawyers, judges, and legal consultants interested in legal empowerment initiatives."
  },
  {
    name: "Academics",
    icon: FaUniversity,
    description: "Professors and researchers in the field of law, social sciences, and related disciplines."
  },
  {
    name: "NGO Representatives",
    icon: FaUsers,
    description: "Representatives from non-governmental organizations working in the field of legal aid and human rights."
  }
];

export default function ExpectedAttendees() {
  return (
    <div className="min-h-screen bg-[#DDD0C8]">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center text-[#323232]"
        >
          Expected Attendees
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center text-xl mb-12 text-[#323232]"
        >
          Our events attract a diverse group of participants interested in legal empowerment and social justice.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {attendeeGroups.map((group, index) => (
            <motion.div
              key={group.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white shadow-lg rounded-lg p-6"
            >
              <div className="flex items-center mb-4">
                <group.icon className="text-4xl text-[#323232] mr-4" />
                <h2 className="text-2xl font-semibold text-[#323232]">{group.name}</h2>
              </div>
              <p className="text-[#323232]">{group.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
