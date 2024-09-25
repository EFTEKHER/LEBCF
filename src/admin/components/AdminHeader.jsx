import React from 'react';
import { Link } from 'react-router-dom';

const AdminHeader = () => {
  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <Link to="/admin/dashboard" className="hover:underline">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/admin/manage-events" className="hover:underline">
                Manage Events
              </Link>
            </li>
            <li>
              <Link to="/admin/manage-users" className="hover:underline">
                Manage Users
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:underline">
                Logout
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default AdminHeader;
