import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
    { to: '/scan', icon: '🔍', label: 'Scan' },
    { to: '/login', icon: '🔑', label: 'Login' },
    { to: '/register', icon: '📝', label: 'Register' },
  ];

  // set activePath based on current location
  const activePath = location.pathname;
  const activeIndex = navItems.findIndex(item => item.to === activePath);
  const translate = activeIndex * (100 / navItems.length);

  const handleItemClick = (path) => {
    navigate(path); // change route
  };

  return (
    <nav className="fixed top-4 right-4 z-50">
      <div className="relative p-2.5 rounded-full backdrop-blur-md bg-blue-950/70 shadow-lg border border-blue-900/40 flex space-x-2">

        {/* Glow effect */}
        <div
          className="absolute z-0 rounded-full transition-transform duration-300 ease-in-out"
          style={{
            transform: `translateX(${translate}%)`,
            width: `${100 / navItems.length}%`,
            height: '100%',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.6), rgba(236,72,153,0.6))',
            filter: 'blur(20px)',
            top: 0,
            left: 0,
          }}
        />

        {/* Nav buttons */}
        {navItems.map((item) => (
          <button
            key={item.to}
            onClick={() => handleItemClick(item.to)}
            className={`relative z-10 flex flex-col items-center justify-center w-24 h-14 rounded-full transition-colors duration-200 ${
              activePath === item.to ? 'text-white' : 'text-blue-200 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-xs font-medium mt-1">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
