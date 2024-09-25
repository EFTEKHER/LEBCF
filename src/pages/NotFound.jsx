
// src/pages/NotFound.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#DDD0C8] text-[#323232]">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="mt-4 text-2xl">Page Not Found</p>
      <p className="mt-2">Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="mt-4 text-black hover:underline">Go back to Home</Link>
    </div>
  );
};

export default NotFound;
