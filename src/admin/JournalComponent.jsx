import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';

export default function JournalComponent() {
  const [journals, setJournals] = useState([]);
  const [newJournal, setNewJournal] = useState({
    title: '',
    description: '',
    paperLink: '',
    publishedDate: ''
  });
  const [editMode, setEditMode] = useState(false);
  const [currentJournalId, setCurrentJournalId] = useState(null);

  // Fetch all journals from Firebase
  const fetchJournals = async () => {
    const journalsCollection = collection(db, 'journals');
    const journalsSnapshot = await getDocs(journalsCollection);
    const journalsList = journalsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setJournals(journalsList);
  };

  // Create a new journal
  const createJournal = async () => {
    await addDoc(collection(db, 'journals'), { ...newJournal, publishedDate: new Date().toISOString() });
    setNewJournal({ title: '', description: '', paperLink: '', publishedDate: '' });
    fetchJournals();
  };

  // Update an existing journal
  const updateJournal = async () => {
    const journalDoc = doc(db, 'journals', currentJournalId);
    await updateDoc(journalDoc, { ...newJournal, publishedDate: new Date().toISOString() });
    setNewJournal({ title: '', description: '', paperLink: '', publishedDate: '' });
    setEditMode(false);
    setCurrentJournalId(null);
    fetchJournals();
  };

  // Delete a journal
  const deleteJournal = async (id) => {
    const journalDoc = doc(db, 'journals', id);
    await deleteDoc(journalDoc);
    fetchJournals();
  };

  // Handle edit button click
  const handleEdit = (journal) => {
    setNewJournal({
      title: journal.title,
      description: journal.description,
      paperLink: journal.paperLink,
      publishedDate: journal.publishedDate
    });
    setEditMode(true);
    setCurrentJournalId(journal.id);
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  return (
    <div className="mt-8 bg-slate-900 text-white p-8 rounded-lg">
      <h2 className="text-3xl font-bold mb-6">Manage Journals</h2>

      {/* Journal Form */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Title"
          className="block w-full p-2 mb-2 text-black"
          value={newJournal.title}
          onChange={(e) => setNewJournal({ ...newJournal, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          className="block w-full p-2 mb-2 text-black"
          value={newJournal.description}
          onChange={(e) => setNewJournal({ ...newJournal, description: e.target.value })}
        />
        <input
          type="url"
          placeholder="Paper Link"
          className="block w-full p-2 mb-4 text-black"
          value={newJournal.paperLink}
          onChange={(e) => setNewJournal({ ...newJournal, paperLink: e.target.value })}
        />
        <button
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={editMode ? updateJournal : createJournal}
        >
          {editMode ? 'Update Journal' : 'Create Journal'}
        </button>
      </div>

      {/* List of Journals */}
      <ul className="space-y-4">
        {journals.map((journal) => (
          <li key={journal.id} className="p-4 bg-gray-800 rounded-lg">
            <h3 className="text-xl font-bold">{journal.title}</h3>
            <p className="mb-2">{journal.description}</p>
            <p className="text-sm text-gray-400">Published on: {new Date(journal.publishedDate).toLocaleDateString()}</p>
            <a
              href={journal.paperLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 underline mb-4"
            >
              View Paper
            </a>
            <div className="mt-4 flex space-x-4">
              <button
                className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-700 transition"
                onClick={() => handleEdit(journal)}
              >
                Edit
              </button>
              <button
                className="bg-red-500 px-4 py-2 rounded hover:bg-red-700 transition"
                onClick={() => deleteJournal(journal.id)}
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
