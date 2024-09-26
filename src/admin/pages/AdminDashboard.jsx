import React from 'react';
import EventComponent from '../EventComponent.jsx';
import JournalComponent from '../JournalComponent.jsx';
import GalleryComponent from '../GalleryComponent';
import TeamComponent from '../TeamComponent';
import CoFounderComponent from '../CoFounderComponent.jsx';
// import GoverningBoardComponent from '../GoverningBoardComponent.jsx';
import PartnersComponent from '../PartnersComponent.jsx';
import BoardofDirectorComponent from './../BoardofDirectorComponent';
import ArticlesComponent from '../ArticlesComponent.jsx';
import NoticeComponent from '../NoticeComponent.jsx';
import BlogComponent from '../BlogComponent.jsx';
export default function AdminDashboard() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold">Admin Dashboard</h1>
      {
        console.log("admin dashboard")
      }
      {/* Manage Events */}
      <EventComponent />

      {/* Manage Journals */}
      <JournalComponent />

      {/* Manage Gallery */}
      <GalleryComponent />
       {/* cofounder */}
        <CoFounderComponent />
      {/* Manage Teams */}
      <TeamComponent />
        
        {/* Manage Governing Board */}
      <BoardofDirectorComponent/>
      <PartnersComponent />
      <NoticeComponent />
      <ArticlesComponent />
      <BlogComponent />

    </div>
  );
}
