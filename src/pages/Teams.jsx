import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaGraduationCap, FaProjectDiagram } from 'react-icons/fa';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config'; // Firebase configuration setup

// Static data with icons for fallback while loading
const staticTeams = [
  {
    name: "Legal Research Team",
    icon: FaSearch,
    head: "Istiak Ahmed Aarian",
    headDepartment: "Department of Law, Southern University Bangladesh",
    deputyHead: "Jannatul Ma'wa Mithila",
    deputyHeadDepartment: "Department of Criminology & Police Science, University of Chittagong"
  },
  {
    name: "Legal Education Team",
    icon: FaGraduationCap,
    head: "A M Yeaser",
    headDepartment: "Department of Law, University of Chittagong",
    deputyHead: "Mustafa Kareem Chowdhury",
    deputyHeadDepartment: "Department of Law, Chittagong Independent University"
  },
  {
    name: "Media & Project Management Team",
    icon: FaProjectDiagram,
    head: "Sumaiya Sraboni",
    headDepartment: "Department of HRM, University of Chittagong",
    deputyHead: "Mustakim Faisal Shihab",
    deputyHeadDepartment: "Department of Law, University of Chittagong"
  }
];

export default function Teams() {
  const [teams, setTeams] = useState([]); // To store admin-uploaded teams
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const teamsCollection = collection(db, 'teams'); // Assuming the collection is named 'teams'
        const teamsSnapshot = await getDocs(teamsCollection);
        const teamsData = teamsSnapshot.docs.map((doc) => doc.data());
        setTeams(teamsData); // Store only admin-uploaded data
      } catch (error) {
        console.error('Error fetching teams data:', error);
      } finally {
        setLoading(false); // Stop loading regardless of success or failure
      }
    };

    fetchTeams();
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
          Our Teams
        </motion.h1>

        {/* Loading State */}
        {loading ? (
          <p className="text-center text-[#323232]">Loading teams...</p>
        ) : (
          <>
            {/* Static Teams Section (with icons) */}
            <div className="grid md:grid-cols-3 gap-8">
              {staticTeams.map((team, index) => (
                <motion.div
                  key={team.name}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="bg-white shadow-lg rounded-lg p-6"
                >
                  <div className="flex items-center mb-4">
                    <team.icon className="text-4xl text-[#323232] mr-4" /> {/* Updated color */}
                    <h2 className="text-2xl font-semibold text-[#323232]">{team.name}</h2>
                  </div>
                  <div className="mb-4">
                    <h3 className="text-lg font-medium text-[#323232]">Head</h3>
                    <p className="text-[#323232]">{team.head}</p>
                    <p className="text-gray-600 text-sm">{team.headDepartment}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-[#323232]">Deputy Head</h3>
                    <p className="text-[#323232]">{team.deputyHead}</p>
                    <p className="text-gray-600 text-sm">{team.deputyHeadDepartment}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Admin-uploaded Teams Section (no icons) */}
            {teams.length > 0 && (
              <>
                <motion.h2
                  initial={{ opacity: 0, y: -30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl font-bold mt-12 mb-8 text-center text-[#323232]"
                >
                  Newly Formed Teams
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-8">
                  {teams.map((team, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                      className="bg-white shadow-lg rounded-lg p-6"
                    >
                      <h2 className="text-2xl font-semibold text-[#323232] mb-4">{team.teamName}</h2>
                      <div className="mb-4">
                        <h3 className="text-lg font-medium text-[#323232]">Head</h3>
                        <p className="text-[#323232]">{team.headName}</p>
                        <p className="text-gray-600 text-sm">{team.headInstitution}</p>
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-[#323232]">Deputy Head</h3>
                        <p className="text-[#323232]">{team.deputyHeadName}</p>
                        <p className="text-gray-600 text-sm">{team.deputyHeadInstitution}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
