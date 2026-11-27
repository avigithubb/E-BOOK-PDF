import React from 'react';
import { Link } from 'react-router-dom';

const SubNavbar = () => {
  return (
    <nav className="border-b border-[#c6dbea] bg-white/60 py-3">
      <div className="mx-auto flex max-w-[1240px] items-center justify-center px-4">
        <ul className="flex items-center space-x-8 text-sm font-semibold text-[#53656a]">
          <li>
            <Link to="/" className="hover:text-[#1769aa]">Home</Link>
          </li>
          <li>
            <Link to="/categories" className="hover:text-[#1769aa]">Categories</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-[#1769aa]">About</Link>
          </li>
          <li>
            <Link to="/contact-us" className="hover:text-[#1769aa]">Contact us</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default SubNavbar;