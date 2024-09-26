import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';

// Static events that will always remain
const staticEvents = [
  {
    title: "Legal Awareness Workshop",
    date: "2024-04-15",
    location: "Chittagong University",
    attendees: 200,
    description: "A workshop to raise awareness about consumer rights and legal protections.",
    FormLink: "https://example.com/form1"
  },
  {
    title: "Youth Legal Empowerment Conference",
    date: "2024-05-20",
    location: "Radisson Blu Chattogram Bay View",
    attendees: 300,
    description: "A conference focusing on empowering youth with legal knowledge and skills.",
    FormLink: "https://example.com/form2"
  },
  {
    title: "Legal Aid Clinic",
    date: "2024-06-10",
    location: "Chattogram Press Club",
    attendees: 100,
    description: "Free legal consultation and advice for underprivileged communities.",
    FormLink: "https://example.com/form3"
  }
];

export default function UpcomingEvents() {
  const [events, setEvents] = useState(staticEvents); // Initialize with static events
  const [loading, setLoading] = useState(true); // Track loading state
  const [upcomingEvents, setUpcomingEvents] = useState([]); // For upcoming events
  const [pastEvents, setPastEvents] = useState([]); // For past events

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const eventsCollection = collection(db, 'events');
        const eventsSnapshot = await getDocs(eventsCollection);
        const eventsList = eventsSnapshot.docs.map(doc => doc.data());

        // Combine Firebase events with static events
        const combinedEvents = [...eventsList, ...staticEvents];
        const currentDate = new Date();

        // Filter events into upcoming and past based on the current date
        const upcoming = combinedEvents.filter(event => new Date(event.date) >= currentDate);
        const past = combinedEvents.filter(event => new Date(event.date) < currentDate);

        setUpcomingEvents(upcoming);
        setPastEvents(past);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false); // Loading is done
      }
    };

    fetchEvents();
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
          Upcoming Events
        </motion.h1>

        {/* Upcoming Events Section */}
        <div className="space-y-8">
          {loading && <p className="text-center text-[#323232]">Loading events...</p>}
          {upcomingEvents.length === 0 && !loading && (
            <p className="text-center text-[#323232]">No upcoming events available.</p>
          )}
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white shadow-lg rounded-lg p-6"
            >
              <h2 className="text-2xl font-semibold mb-4 text-[#323232]">{event.title}</h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center">
                  <FaCalendarAlt className="text-[#323232] mr-2" />
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center">
                  <FaMapMarkerAlt className="text-[#323232] mr-2" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center">
                  <FaUsers className="text-[#323232] mr-2" />
                  <span>{event.attendees} expected attendees</span>
                </div>
              </div>
              <p className="text-[#323232] mb-4">{event.description}</p>
              {event.FormLink && (
                <a
                  href={event.FormLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#323232] underline"
                >
                  Event Registration Form
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Past Events Section */}
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl font-bold mt-4 mb-8 text-center text-[#323232] "
        >
          Past Events
        </motion.h2>
        
        <div className="space-y-8">
          {pastEvents.length === 0 && !loading && (
            <p className="text-center text-[#323232]">No past events available.</p>
          )}
          {pastEvents.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white shadow-lg rounded-lg p-6"
            >
              <h2 className="text-2xl font-semibold mb-4 text-[#323232]">{event.title}</h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center">
                  <FaCalendarAlt className="text-[#323232] mr-2" />
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center">
                  <FaMapMarkerAlt className="text-[#323232] mr-2" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center">
                  <FaUsers className="text-[#323232] mr-2" />
                  <span>{event.attendees} expected attendees</span>
                </div>
              </div>
              <p className="text-[#323232] mb-4">{event.description}</p>
              {event.FormLink && (
                <a
                  href={event.FormLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#323232] underline"
                >
                  Event Registration Form
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
