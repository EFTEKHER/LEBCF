import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config'; // Import your Firebase configuration
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';

export default function NoticeComponent() {
  const [notices, setNotices] = useState([]);
  const [newNotice, setNewNotice] = useState({ title: '', description: '', link: '' });
  const [editMode, setEditMode] = useState(false);
  const [currentNoticeId, setCurrentNoticeId] = useState(null);

  // Fetch all notices from Firebase
  const fetchNotices = async () => {
    const noticesCollection = collection(db, 'notices');
    const noticesSnapshot = await getDocs(noticesCollection);
    const noticesList = noticesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setNotices(noticesList);
  };

  // Create a new notice
  const createNotice = async () => {
    await addDoc(collection(db, 'notices'), newNotice);
    setNewNotice({ title: '', description: '', link: '' }); // Reset all fields
    fetchNotices();
  };

  // Update an existing notice
  const updateNotice = async () => {
    const noticeDoc = doc(db, 'notices', currentNoticeId);
    await updateDoc(noticeDoc, newNotice);
    setNewNotice({ title: '', description: '', link: '' }); // Reset all fields
    setEditMode(false);
    setCurrentNoticeId(null);
    fetchNotices();
  };

  // Delete a notice
  const deleteNotice = async (id) => {
    const noticeDoc = doc(db, 'notices', id);
    await deleteDoc(noticeDoc);
    fetchNotices();
  };

  // Handle edit button click
  const handleEdit = (notice) => {
    setNewNotice({ title: notice.title, description: notice.description, link: notice.link || '' }); // Include link in the state
    setEditMode(true);
    setCurrentNoticeId(notice.id);
  };

  useEffect(() => {
    fetchNotices(); // Fetch notices on component mount
  }, []);

  return (
    <div className="mt-8 bg-slate-900 text-white p-8 rounded-lg">
      <h2 className="text-3xl font-bold mb-6">Manage Notices</h2>

      {/* Notice Form */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Title"
          className="block w-full p-2 mb-2 text-black"
          value={newNotice.title}
          onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          className="block w-full p-2 mb-2 text-black"
          value={newNotice.description}
          onChange={(e) => setNewNotice({ ...newNotice, description: e.target.value })}
        />
        <input
          type="url"
          placeholder="Link"
          className="block w-full p-2 mb-4 text-black"
          value={newNotice.link}
          onChange={(e) => setNewNotice({ ...newNotice, link: e.target.value })}
        />
        <button
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={editMode ? updateNotice : createNotice}
        >
          {editMode ? 'Update Notice' : 'Create Notice'}
        </button>
      </div>

      {/* List of Notices */}
      <ul className="space-y-4">
        {notices.map((notice) => (
          <li key={notice.id} className="p-4 bg-gray-800 rounded-lg">
            <h3 className="text-xl font-bold">{notice.title}</h3>
            <p className="mb-2">{notice.description}</p>
            {notice.link && (
              <a
                href={notice.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 underline mb-4"
              >
                View Link
              </a>
            )}
            <div className="mt-4 flex space-x-4">
              <button
                className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-700 transition"
                onClick={() => handleEdit(notice)}
              >
                Edit
              </button>
              <button
                className="bg-red-500 px-4 py-2 rounded hover:bg-red-700 transition"
                onClick={() => deleteNotice(notice.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
