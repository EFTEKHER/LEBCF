import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';

export default function TeamComponent() {
  const [teams, setTeams] = useState([]);
  const [newTeam, setNewTeam] = useState({
    teamName: '',
    headName: '',
    headInstitution: '',
    deputyHeadName: '',
    deputyHeadInstitution: '',
  });

  // Fetch teams from Firestore
  const fetchTeams = async () => {
    const teamsCollection = collection(db, 'teams');
    const teamsSnapshot = await getDocs(teamsCollection);
    const teamsList = teamsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setTeams(teamsList);
  };

  // Add new team to Firestore
  const createTeamMember = async () => {
    await addDoc(collection(db, 'teams'), newTeam);
    fetchTeams();
    // Clear form after submission
    setNewTeam({
      teamName: '',
      headName: '',
      headInstitution: '',
      deputyHeadName: '',
      deputyHeadInstitution: '',
    });
  };

  // Update an existing team member's information
  const updateTeamMember = async (id, updatedData) => {
    const teamDoc = doc(db, 'teams', id);
    await updateDoc(teamDoc, updatedData);
    fetchTeams();
  };

  // Delete a team member from Firestore
  const deleteTeamMember = async (id) => {
    const teamDoc = doc(db, 'teams', id);
    await deleteDoc(teamDoc);
    fetchTeams();
  };

  // Fetch teams on initial load
  useEffect(() => {
    fetchTeams();
  }, []);

  return (
    <div className="mt-8 bg-slate-900 text-white p-8 rounded-lg">
      <h2 className="text-3xl font-bold mb-6">Manage Teams</h2>

      {/* Team Form */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Team Name"
          className="block w-full p-2 mb-2 text-black"
          value={newTeam.teamName}
          onChange={(e) => setNewTeam({ ...newTeam, teamName: e.target.value })}
        />
        <input
          type="text"
          placeholder="Head Name"
          className="block w-full p-2 mb-2 text-black"
          value={newTeam.headName}
          onChange={(e) => setNewTeam({ ...newTeam, headName: e.target.value })}
        />
        <input
          type="text"
          placeholder="Head Institution"
          className="block w-full p-2 mb-2 text-black"
          value={newTeam.headInstitution}
          onChange={(e) => setNewTeam({ ...newTeam, headInstitution: e.target.value })}
        />
        <input
          type="text"
          placeholder="Deputy Head Name"
          className="block w-full p-2 mb-2 text-black"
          value={newTeam.deputyHeadName}
          onChange={(e) => setNewTeam({ ...newTeam, deputyHeadName: e.target.value })}
        />
        <input
          type="text"
          placeholder="Deputy Head Institution"
          className="block w-full p-2 mb-4 text-black"
          value={newTeam.deputyHeadInstitution}
          onChange={(e) => setNewTeam({ ...newTeam, deputyHeadInstitution: e.target.value })}
        />
        <button
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={createTeamMember}
        >
          Add Team
        </button>
      </div>

      {/* List of Team Members */}
      <ul className="space-y-4">
        {teams.map(team => (
          <li key={team.id} className="p-4 bg-gray-800 rounded-lg">
            <h3 className="text-xl font-bold">{team.teamName}</h3>
            <div className="mb-4">
              <h3 className="text-lg font-medium">Head</h3>
              <p>{team.headName}</p>
              <p className="text-sm text-gray-400">{team.headInstitution}</p>
            </div>
            <div>
              <h3 className="text-lg font-medium">Deputy Head</h3>
              <p>{team.deputyHeadName}</p>
              <p className="text-sm text-gray-400">{team.deputyHeadInstitution}</p>
            </div>
            <div className="mt-4 flex space-x-4">
              <button
                className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-700 transition"
                onClick={() => updateTeamMember(team.id, {
                  teamName: 'Updated Team Name',
                  headName: 'Updated Head Name',
                  headInstitution: 'Updated Head Institution',
                  deputyHeadName: 'Updated Deputy Head Name',
                  deputyHeadInstitution: 'Updated Deputy Head Institution'
                })}
              >
                Update
              </button>
              <button
                className="bg-red-500 px-4 py-2 rounded hover:bg-red-700 transition"
                onClick={() => deleteTeamMember(team.id)}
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
