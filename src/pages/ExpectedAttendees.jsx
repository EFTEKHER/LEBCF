import React from 'react';
import { motion } from 'framer-motion';
import { FaUserGraduate, FaBalanceScale, FaUniversity, FaUsers, FaPeopleArrows, FaBuilding, FaNewspaper, FaMicrophone } from 'react-icons/fa';

const attendeeGroups = [
  {
    name: "Students of All Backgrounds",
    icon: FaUserGraduate,
    description: "Students from diverse fields and educational backgrounds seeking knowledge in legal empowerment."
  },
  {
    name: "Legal Professionals",
    icon: FaBalanceScale,
    description: "Practicing lawyers, judges, and legal consultants interested in legal empowerment initiatives."
  },
  {
    name: "Academicians and Researchers",
    icon: FaUniversity,
    description: "Professors and researchers in the field of law, social sciences, and related disciplines."
  },
  {
    name: "Governmental Organisations",
    icon: FaBuilding,
    description: "Officials and representatives from government bodies working in legal and social sectors."
  },
  {
    name: "Non-Governmental Organisations",
    icon: FaUsers,
    description: "Representatives from non-governmental organizations working in the field of legal aid and human rights."
  },
  {
    name: "Community Leaders and Activists",
    icon: FaPeopleArrows,
    description: "Local leaders and activists advocating for social justice and legal reform."
  },
  {
    name: "Media and Journalists",
    icon: FaNewspaper,
    description: "Media representatives covering legal issues and social justice initiatives."
  },
  {
    name: "Speakers and Facilitators",
    icon: FaMicrophone,
    description: "Experts and speakers sharing insights and knowledge on legal empowerment topics."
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
