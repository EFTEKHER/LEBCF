import React from 'react';
import { motion } from 'framer-motion';
import kamal from "../assets/gf/kamal.png";
import panna from "../assets/gf/panna.webp";
import sara from  "../assets/gf/sara.jpg";
import mizan from "../assets/gf/mizan.jpg"
const facilitators = [
  {
    name: "Dr. Kamal Hossain",
    role: "Senior Advocate, Supreme Court of Bangladesh",
    expertise: "Constitutional Law",
    image: kamal
  },
  {
    name: "Barrister Sara Hossain",
    role: "Executive Director, Bangladesh Legal Aid and Services Trust (BLAST)",
    expertise: "Human Rights Law",
    image: sara
  },
  {
    name: "Professor Dr. Mizanur Rahman",
    role: "Former Chairman, National Human Rights Commission",
    expertise: "Human Rights and International Law",
    image: mizan
  },
  {
    name: "Advocate Z I Khan Panna",
    role: "Member, Bangladesh Bar Council",
    expertise: "Criminal Law",
    image: panna
  }
];

export default function GuestFacilitators() {
  return (
    <div className="min-h-screen bg-[#DDD0C8] text-[#323232]"> {/* Updated background and text color */}
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center"
        >
          Guest Facilitators
        </motion.h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilitators.map((facilitator, index) => (
            <motion.div
              key={facilitator.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={facilitator.image}
                alt={facilitator.name}
                width={300}
                height={300}
                className="w-full h-64 object-fill"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{facilitator.name}</h2>
                <p className="text-gray-600 mb-2">{facilitator.role}</p>
                <p className="font-medium">Expertise: {facilitator.expertise}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
