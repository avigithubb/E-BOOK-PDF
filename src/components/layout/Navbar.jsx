import React, { useState } from 'react';
import { ShoppingCart, User, LogOut, BookOpen, UserCheck, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import logoImg from '../../assets/E-pdf-logo.png';

const Navbar = () => {
  const { token, logout } = useAuth?.() || { token: null, logout: () => {} };
  const [open, setOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUserDropdown(false);
    logout();
    navigate('/login');
  };

  return (
    <header className="relative z-20 border-b border-[#c6dbea] bg-[#eff7ff] py-4">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-4 sm:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-[14px] bg-white border border-[#b9d3e7] shadow-[3px_3px_0_#e3a33e] transition duration-300 group-hover:scale-105 group-hover:shadow-[3px_3px_0_#1769aa] p-0.5">
            <img
              src={logoImg}
              alt="EPDF"
              className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = '/E-pdf-logo.png';
              }}
            />
          </span>
          <span>
            <b className="serif block text-2xl tracking-[-.04em] text-[#102a43] transition group-hover:text-[#1769aa]">EPDF</b>
            <small className="hidden text-[9px] font-bold uppercase tracking-[.2em] text-[#68829b] sm:block">
              RDVV reading room
            </small>
          </span>
        </Link>

        <nav className="hidden gap-8 text-sm font-semibold text-[#53656a] md:flex">
          <Link to="/" className="nav-link-anim py-1 hover:text-[#1769aa]">Home</Link>
          <Link to="/categories" className="nav-link-anim py-1 hover:text-[#1769aa]">Categories</Link>
          <Link to="/about" className="nav-link-anim py-1 hover:text-[#1769aa]">About</Link>
          <Link to="/contact-us" className="nav-link-anim py-1 hover:text-[#1769aa]">Contact us</Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {token ? (
            <div className="flex items-center gap-3">
              <Link
                to="/cart"
                className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full border border-[#b9d3e7] bg-white/80 text-[#102a43] shadow-xs hover:bg-white hover:text-[#1769aa]"
              >
                <ShoppingCart size={18} />
              </Link>
              <div className="relative">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="btn-tactile flex items-center gap-2 rounded-full border border-[#b9d3e7] bg-white/90 px-3.5 py-1.5 text-sm font-semibold text-[#102a43] shadow-xs hover:bg-white"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#183b3b] text-white">
                    <User size={14} />
                  </span>
                  <span>Account</span>
                </button>
                {userDropdown && (
                  <div className="absolute right-0 top-12 z-50 w-48 rounded-2xl border border-[#c6dbea] bg-[#f9fcff] p-2 shadow-2xl animate-in fade-in zoom-in-95">
                    <Link
                      to="/mypdfs"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#102a43] transition hover:bg-[#e8f4ff] hover:text-[#1769aa]"
                    >
                      <BookOpen size={16} className="text-[#1769aa]" /> My PDFs
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#102a43] transition hover:bg-[#e8f4ff] hover:text-[#1769aa]"
                    >
                      <UserCheck size={16} className="text-[#1769aa]" /> Profile
                    </Link>
                    <hr className="my-1 border-[#c6dbea]" />
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="rounded-full px-4 py-2 text-sm font-semibold text-[#38545a] transition hover:bg-white hover:text-[#1769aa]">
                Log in
              </Link>
              <Link to="/signup" className="btn-tactile rounded-full bg-[#183b3b] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#1769aa]">
                Sign up
              </Link>
            </div>
          )}
        </div>

        <button
          className="rounded-full bg-white p-2 text-[#102a43] md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        {open && (
          <div className="absolute right-4 top-[64px] z-50 w-56 rounded-2xl border border-[#c6dbea] bg-[#f9fcff] p-3 shadow-xl md:hidden">
            <Link onClick={() => setOpen(false)} to="/" className="block rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-[#e8f4ff]">
              Home
            </Link>
            <Link onClick={() => setOpen(false)} to="/categories" className="block rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-[#e8f4ff]">
              Categories
            </Link>
            <Link onClick={() => setOpen(false)} to="/about" className="block rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-[#e8f4ff]">
              About
            </Link>
            <Link onClick={() => setOpen(false)} to="/contact-us" className="block rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-[#e8f4ff]">
              Contact
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;