import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      const noticesCollection = collection(db, 'notices');
      const noticesSnapshot = await getDocs(noticesCollection);
      const noticesList = noticesSnapshot.docs.map(doc => doc.data());
      setNotices(noticesList);
      setLoading(false);
    };
    fetchNotices();
  }, []);

  return (
    <div className="min-h-screen bg-[#DDD0C8] text-[#323232]" >{
        <div className="container mx-auto px-4 py-12 ">
      <h1 className="text-4xl font-bold mb-8 text-center">Notices</h1>
      {loading ? (
        <p>Loading notices...</p>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {notices.map((notice, index) => (
            <div key={index} className="bg-white shadow-lg rounded-lg p-6">
              <h2 className="text-2xl font-semibold">{notice.title}</h2>
              <p className="mt-4">{notice.description}</p>
              <a
                    href={notice.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#323232] hover:text-[#555555] mt-4 underline block transition-colors duration-200"
                  >
                    View Full notice
                  </a>
            </div>
          ))}
        </div>
      )}
    </div>
    }</div>
    
  );
}
