import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatBytes } from '../utils/helpers';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const storagePercentage = user.storagePercentage;
  const storageColor = storagePercentage >= 90 ? 'text-red-600' : storagePercentage >= 80 ? 'text-yellow-600' : 'text-green-600';

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">📦</span>
            <span className="text-xl font-bold text-indigo-600">SendIT</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium transition">
              Upload
            </Link>
            <Link to="/dashboard" className="text-gray-700 hover:text-indigo-600 font-medium transition">
              Dashboard
            </Link>
            {user.isAdmin && (
              <Link to="/admin" className="text-gray-700 hover:text-indigo-600 font-medium transition">
                Admin
              </Link>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center space-x-3 focus:outline-none"
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-700">{user.name}</p>
                <p className={`text-xs ${storageColor}`}>
                  {formatBytes(user.storageUsed)} / 500 MB
                </p>
              </div>
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                {user.name.charAt(0).toUpperCase()}
              </div>
            </button>

            {/* Dropdown Menu */}
            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg z-20 py-2">
                  <div className="px-4 py-3 border-b">
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                    {!user.isEmailVerified && (
                      <p className="text-xs text-red-600 mt-1">⚠️ Email not verified</p>
                    )}
                  </div>
                  
                  <Link
                    to="/dashboard"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowMenu(false)}
                  >
                    📊 Dashboard
                  </Link>
                  
                  {user.isAdmin && (
                    <Link
                      to="/admin"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowMenu(false)}
                    >
                      👑 Admin Panel
                    </Link>
                  )}
                  
                  <div className="border-t mt-2 pt-2">
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      🚪 Logout
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden border-t px-4 py-3 space-y-2">
        <Link to="/" className="block text-gray-700 hover:text-indigo-600 font-medium">
          Upload
        </Link>
        <Link to="/dashboard" className="block text-gray-700 hover:text-indigo-600 font-medium">
          Dashboard
        </Link>
        {user.isAdmin && (
          <Link to="/admin" className="block text-gray-700 hover:text-indigo-600 font-medium">
            Admin
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
