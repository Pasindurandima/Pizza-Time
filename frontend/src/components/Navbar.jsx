import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(3); // Example cart count
  const [activeItem, setActiveItem] = useState('Home');
  const { user, isAuthenticated, logout } = useAuth();

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Menu', href: '#menu-pricing' },
    { name: 'Categories', href: '#categories' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
    { name: '🛒', href: '#cart' },
  ];

  const handleNavClick = (itemName, e) => {
    e.preventDefault();
    setActiveItem(itemName);
    setIsMenuOpen(false);
    const target = document.querySelector(
      navItems.find((item) => item.name === itemName)?.href
    );
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isActiveLink = (name) => activeItem === name;

  return (
    <nav className="bg-slate-900 shadow-xl sticky top-0 z-50 border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-white text-xl font-bold">🍕 Pizza Time</div>

        {/* ✅ Centered nav items */}
        <div className="hidden md:flex space-x-4 mx-auto">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(item.name, e)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-slate-800 hover:scale-105 ${
                isActiveLink(item.name)
                  ? 'bg-orange-500 text-white shadow-lg transform scale-105'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* ✅ Auth Section */}
        <div className="hidden md:flex space-x-2">
          {isAuthenticated ? (
            <>
              <span className="px-4 py-2 text-slate-300 text-sm">
                👤 {user?.firstName || 'User'}
              </span>
              <button
                onClick={logout}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-slate-800 hover:scale-105 text-slate-300 hover:text-white"
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setActiveItem('Login')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-slate-800 hover:scale-105 ${
                  isActiveLink('Login')
                    ? 'bg-orange-500 text-white shadow-lg transform scale-105'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                👤 Login
              </Link>
              <Link
                to="/register"
                onClick={() => setActiveItem('Register')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-slate-800 hover:scale-105 ${
                  isActiveLink('Register')
                    ? 'bg-orange-500 text-white shadow-lg transform scale-105'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                📝 Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white ml-4"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* ✅ Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(item.name, e)}
              className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-slate-800 ${
                isActiveLink(item.name)
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.name}
            </a>
          ))}

          {isAuthenticated ? (
            <>
              <div className="block px-4 py-2 text-slate-300 text-sm">
                👤 {user?.firstName || 'User'}
              </div>
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-slate-800 text-slate-300 hover:text-white"
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => {
                  setActiveItem('Login');
                  setIsMenuOpen(false);
                }}
                className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-slate-800 ${
                  isActiveLink('Login')
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                👤 Login
              </Link>
              <Link
                to="/register"
                onClick={() => {
                  setActiveItem('Register');
                  setIsMenuOpen(false);
                }}
                className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-slate-800 ${
                  isActiveLink('Register')
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                📝 Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
