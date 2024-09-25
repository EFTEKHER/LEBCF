import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';

export default function EventComponent() {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ title: '', date: '', location: '', attendees: 0, FormLink: '' });

  const fetchEvents = async () => {
    const eventsCollection = collection(db, 'events');
    const eventsSnapshot = await getDocs(eventsCollection);
    const eventsList = eventsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setEvents(eventsList);
  };

  const createEvent = async () => {
    await addDoc(collection(db, 'events'), newEvent);
    fetchEvents();
  };

  const updateEvent = async (id, updatedData) => {
    const eventDoc = doc(db, 'events', id);
    await updateDoc(eventDoc, updatedData);
    fetchEvents();
  };

  const deleteEvent = async (id) => {
    const eventDoc = doc(db, 'events', id);
    await deleteDoc(eventDoc);
    fetchEvents();
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="mt-8 bg-slate-900 text-white p-8 rounded-lg">
      <h2 className="text-3xl font-bold mb-6">Manage Events</h2>
      
      {/* Event Form */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Title"
          className="block w-full p-2 mb-2 text-black"
          value={newEvent.title}
          onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
        />
        <input
          type="date"
          className="block w-full p-2 mb-2 text-black"
          value={newEvent.date}
          onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
        />
        <input
          type="text"
          placeholder="Location"
          className="block w-full p-2 mb-2 text-black"
          value={newEvent.location}
          onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
        />
        <input
          type="text"
          placeholder="FormLink"
          className="block w-full p-2 mb-4 text-black"
          value={newEvent.FormLink}
          onChange={(e) => setNewEvent({ ...newEvent, FormLink: e.target.value })}
        />
        <input
          type="number"
          placeholder="Attendees"
          className="block w-full p-2 mb-4 text-black"
          value={newEvent.attendees}
          onChange={(e) => setNewEvent({ ...newEvent, attendees: Number(e.target.value) })}
        />
        <button
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={createEvent}
        >
          Create Event
        </button>
      </div>

      {/* List of Events */}
      <ul className="space-y-4">
        {events.map(event => (
          <li key={event.id} className="p-4 bg-gray-800 rounded-lg">
            <h3 className="text-xl font-bold">{event.title}</h3>
            <p>{event.date} at {event.location}</p>
            <p>Attendees: {event.attendees}</p>
            <p>Form Link: <a href={event.FormLink} className="text-blue-400 underline">{event.FormLink}</a></p>
            <div className="mt-4 flex space-x-4">
              <button
                className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-700 transition"
                onClick={() => updateEvent(event.id, { title: 'Updated Title' })}
              >
                Update
              </button>
              <button
                className="bg-red-500 px-4 py-2 rounded hover:bg-red-700 transition"
                onClick={() => deleteEvent(event.id)}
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
