import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, onSnapshot, deleteDoc, doc } from 'firebase/firestore';

const GoverningBoardComponent = () => {
  const [boardMembers, setBoardMembers] = useState([]);
  const [newMember, setNewMember] = useState({ role: '', name: '', year: '' });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'governingBoard'), (snapshot) => {
      const members = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBoardMembers(members);
    });
    return () => unsubscribe();
  }, []);

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'governingBoard'), newMember);
      setNewMember({ role: '', name: '', year: '' }); // Reset form
    } catch (error) {
      console.error("Error adding member: ", error);
    }
  };

  const handleDeleteMember = async (id) => {
    try {
      await deleteDoc(doc(db, 'governingBoard', id));
    } catch (error) {
      console.error("Error deleting member: ", error);
    }
  };

  return (
    <div>
      <h1>Admin Panel</h1>
      
      <form onSubmit={handleAddMember}>
        <input 
          type="text" 
          placeholder="Role" 
          value={newMember.role} 
          onChange={(e) => setNewMember({ ...newMember, role: e.target.value })} 
          required 
        />
        <input 
          type="text" 
          placeholder="Name" 
          value={newMember.name} 
          onChange={(e) => setNewMember({ ...newMember, name: e.target.value })} 
          required 
        />
        <input 
          type="text" 
          placeholder="Year" 
          value={newMember.year} 
          onChange={(e) => setNewMember({ ...newMember, year: e.target.value })} 
          required 
        />
        <button type="submit">Add Member</button>
      </form>

      <h2>Current Board Members</h2>
      <ul>
        {boardMembers.map(member => (
          <li key={member.id}>
            {member.role} - {member.name} ({member.year}) 
            <button onClick={() => handleDeleteMember(member.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GoverningBoardComponent;
