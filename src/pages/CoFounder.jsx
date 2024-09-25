import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import rabby from "../assets/founder/rabbi.jpg"
import bayejid from "../assets/founder/bayezid.jpg"
import rakib from "../assets/founder/rakib.jpg"
import khairul from "../assets/founder/kairul.jpg"
const coFounders = [
    {
      name: "Rabby Tawhid",
      quote: "With this new role comes new responsibilities. We are optimistic about achieving our goals and elevating LEB to the desired position.",
      photoURL: rabby // remove curly braces around rabby
    },
    {
      name: "Md Rakibul Hoque",
      quote: "I envision a society where legal knowledge empowers every individual.",
      photoURL: rakib // remove curly braces around rakib
    },
    {
      name: "Bayejid Hossain",
      quote: "I'll be turning those into reality.",
      photoURL: bayejid // remove curly braces around bayejid
    },
    {
      name: "Md. Khairul Islam",
      quote: "Enhance internal systems and foster an innovative culture.",
      photoURL: khairul // remove curly braces around khairul
    }
  ];
  

const legalQuotes = [
  "Justice delayed is justice denied.",
  "The law is reason, free from passion.",
  "It is not wisdom but authority that makes a law.",
  "The safety of the people shall be the highest law.",
  "Laws are spider webs through which the big flies pass and the little ones get caught."
];

export default function CoFounders() {
  const [selectedFounder, setSelectedFounder] = useState(null);
  const [currentQuote, setCurrentQuote] = useState(legalQuotes[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote(prevQuote => {
        const currentIndex = legalQuotes.indexOf(prevQuote);
        return legalQuotes[(currentIndex + 1) % legalQuotes.length];
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#DDD0C8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold text-center text-[#323232] mb-12"
        >
          Our Visionary Founders
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-12"
        >
          <p className="text-xl font-semibold text-[#323232] italic">"{currentQuote}"</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coFounders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105"
              onClick={() => setSelectedFounder(founder)}
            >
              <img
                src={founder.photoURL}
                alt={founder.name}
                className="w-full h-80 object-fill"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-[#323232] mb-2">{founder.name}</h3>
                <p className="text-[#323232] text-sm line-clamp-3">{founder.quote}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {selectedFounder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
            onClick={() => setSelectedFounder(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-lg p-6 max-w-2xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={selectedFounder.photoURL}
                alt={selectedFounder.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h2 className="text-2xl font-bold text-center text-[#323232] mb-4">{selectedFounder.name}</h2>
              <p className="text-[#323232] text-center">{selectedFounder.quote}</p>
              <button
                className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition duration-300"
                onClick={() => setSelectedFounder(null)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
