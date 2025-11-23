import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-primary-700 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/dashboard" className="text-2xl font-bold">
            ProjectHub
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/dashboard" className="hover:text-primary-200 transition">
              Dashboard
            </Link>
            <Link to="/projects" className="hover:text-primary-200 transition">
              Projects
            </Link>
            <Link to="/tasks" className="hover:text-primary-200 transition">
              My Tasks
            </Link>

            <div className="flex items-center space-x-4 border-l border-primary-600 pl-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                  <span className="text-sm font-semibold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="text-sm">
                  <div className="font-medium">{user?.name}</div>
                  <div className="text-primary-200 text-xs">{user?.role}</div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="btn bg-primary-600 hover:bg-primary-500 text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
