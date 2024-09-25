import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';

export default function Journal() {
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJournals = async () => {
      try {
        const journalCollection = collection(db, 'journals');
        const journalSnapshot = await getDocs(journalCollection);
        const journalData = journalSnapshot.docs.map(doc => doc.data());

        if (journalData.length > 0) {
          setJournals([...journalData]);
        }
      } catch (error) {
        console.error('Error fetching journal data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJournals();
  }, []);

  return (
    <div className="min-h-screen bg-[#DDD0C8] text-[#323232]">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center"
        >
          Journals
        </motion.h1>

        {loading ? (
          <p className="text-center">Loading journals...</p>
        ) : (
          <div className="grid grid-cols-1 gap-8">
            {journals.map((journal, index) => (
              <motion.div
                key={journal.title || index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white shadow-lg rounded-lg p-6"
              >
                <h2 className="text-2xl font-semibold">{journal.title}</h2>
                <p className="mt-4">{journal.description}</p>
                <p className="text-sm text-gray-500 mt-2">Published on: {new Date(journal.publishedDate).toLocaleDateString()}</p>

                {journal.paperLink && (
                  <a
                    href={journal.paperLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#323232] hover:text-[#555555] mt-4 underline block transition-colors duration-200"
                  >
                    View Full Paper
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
