import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { db } from '../firebase/config'; // Adjust the import according to your Firebase setup
import { collection, getDocs } from 'firebase/firestore';

// Static Directors Data
const staticDirectors = [
  {
    name: "Md Rakibul Hoque",
    role: " Executive Director",
    department: "Department of Law, University of Chittagong",
    quote: "I envision a society where legal knowledge empowers every individual. I am committed to promote legal awareness through impactful programs."
  },
  {
    name: "Fazle Rabby Tawhid",
    role: "Director of Programmes",
    department: "Department of Law, University of Chittagong",
    quote: "With this new role comes new responsibilities. We are optimistic about achieving our goals and elevating LEB to the desired position."
  },
  
  {
    name: "Bayejid Hossain",
    role: "Director of Human Resources",
    department: "Department of Law, University of Chittagong",
    quote: "As the Director of Human Resources at Legal Empowerment Bangladesh (LEB), I'm not just dreaming big; I'll be turning those into reality."
  },
  {
    name: "Md. Khairul Islam",
    role: "Director of Organizational Development",
    department: "Department of Law, University of Chittagong",
    quote: "As Director of Organizational Development at LEB in Bangladesh, I aim to enhance internal systems, implement effective strategies, and foster an innovative culture."
  }
];

export default function BoardOfDirectors() {
  const [fetchedDirectors, setFetchedDirectors] = useState([]);

  // Fetch directors from Firestore
  useEffect(() => {
    const fetchDirectors = async () => {
      const directorsCollection = collection(db, 'boardOfDirectors');
      const directorsSnapshot = await getDocs(directorsCollection);
      const directorsList = directorsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setFetchedDirectors(directorsList);
    };

    fetchDirectors();
  }, []);

  return (
    <div className="min-h-screen bg-[#DDD0C8]">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center text-[#323232]"
        >
          Board of Directors
        </motion.h1>

        {/* Render Static Directors */}
        <div className="grid md:grid-cols-2 gap-8">
          {staticDirectors.map((director, index) => (
            <motion.div
              key={director.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white shadow-lg rounded-lg overflow-hidden"
            >
              <div className="p-6">
                <h2 className="text-2xl font-semibold mb-2 text-[#323232] hover:text-[#DDD0C8]">{director.name}</h2>
                <p className="text-[#323232] font-medium mb-2">{director.role}</p>
                <p className="text-[#323232] mb-4">{director.department}</p>
                <p className="text-[#323232] italic">{director.quote}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Render Fetched Directors */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {fetchedDirectors.map((director, index) => (
            <motion.div
              key={director.id} // Assuming each director has a unique ID
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white shadow-lg rounded-lg overflow-hidden"
            >
              <div className="p-6">
                <h2 className="text-2xl font-semibold mb-2 text-[#323232] hover:text-[#DDD0C8]">{director.name}</h2>
                <p className="text-[#323232] font-medium mb-2">{director.role}</p>
                <p className="text-[#323232] mb-4">{director.department}</p>
                <p className="text-[#323232] italic">{director.quote}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
