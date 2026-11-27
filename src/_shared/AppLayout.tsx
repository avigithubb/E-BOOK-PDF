import React, { useState } from 'react';
import { Menu, Music2, Music4, X, ShoppingCart, User, LogOut, BookOpen, UserCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { logoImg, readingImg } from './assets';
import '../_group.css';

export function AppLayout({ children, active = 'Home' }: { children: React.ReactNode; active?: string }) {
  const [open, setOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const { token, logout } = useAuth?.() || { token: null, logout: () => {} };
  const navigate = useNavigate();

  const nav = [
    { label: 'Home', path: '/' },
    { label: 'Categories', path: '/categories' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact-us' },
  ];

  const handleLogout = () => {
    setUserDropdown(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="epdf-pages noise min-h-screen">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <header className="relative z-20 border-b border-[#c6dbea] py-5">
          <div className="flex items-center justify-between">
            <Link to="/" className="group flex items-center gap-3 focus">
              <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-[14px] bg-white border border-[#b9d3e7] shadow-[3px_3px_0_#e3a33e] transition duration-300 group-hover:scale-105 group-hover:shadow-[3px_3px_0_#1769aa] p-0.5">
                <img
                  src={logoImg}
                  alt="EPDF logo"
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
              {nav.map(({ label, path }) => (
                <Link
                  className={`nav-link-anim focus py-1 ${
                    active === label ? 'font-bold text-[#1769aa] active' : 'hover:text-[#1769aa]'
                  }`}
                  key={label}
                  to={path}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              {token ? (
                <div className="flex items-center gap-3">
                  <Link
                    to="/cart"
                    className="btn-tactile focus flex h-10 w-10 items-center justify-center rounded-full border border-[#b9d3e7] bg-white/80 text-[#102a43] shadow-xs hover:border-[#1769aa] hover:bg-white hover:text-[#1769aa]"
                    title="Cart"
                  >
                    <ShoppingCart size={18} />
                  </Link>

                  <div className="relative">
                    <button
                      onClick={() => setUserDropdown(!userDropdown)}
                      className="btn-tactile focus flex items-center gap-2 rounded-full border border-[#b9d3e7] bg-white/90 px-3.5 py-1.5 text-sm font-semibold text-[#102a43] shadow-xs hover:border-[#1769aa] hover:bg-white"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#183b3b] text-white">
                        <User size={15} />
                      </span>
                      <span>Account</span>
                    </button>

                    {userDropdown && (
                      <div className="absolute right-0 top-12 z-50 w-48 rounded-2xl border border-[#c6dbea] bg-[#f9fcff] p-2 shadow-2xl animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200">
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
                        <Link
                          to="/upload-pdf"
                          onClick={() => setUserDropdown(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#102a43] transition hover:bg-[#e8f4ff] hover:text-[#1769aa]"
                        >
                          <span className="text-xs font-bold text-[#e3a33e]">+</span> Upload PDF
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
                  <Link
                    to="/login"
                    className="focus rounded-full px-4 py-2 text-sm font-semibold text-[#38545a] transition hover:bg-white/80 hover:text-[#1769aa]"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/signup"
                    className="btn-tactile focus rounded-full bg-[#183b3b] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#1769aa]"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>

            <button
              className="btn-tactile focus rounded-full bg-white p-2 text-[#102a43] shadow-xs md:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>

            {open && (
              <div className="absolute right-0 top-[76px] z-50 w-60 rounded-2xl border border-[#c6dbea] bg-[#f9fcff] p-3 shadow-2xl animate-in fade-in zoom-in-95 md:hidden">
                {nav.map(({ label, path }) => (
                  <Link
                    onClick={() => setOpen(false)}
                    className="focus block rounded-xl px-4 py-3 text-sm font-semibold transition hover:bg-[#e8f4ff] hover:text-[#1769aa]"
                    key={label}
                    to={path}
                  >
                    {label}
                  </Link>
                ))}
                <hr className="my-2 border-[#c6dbea]" />
                {token ? (
                  <>
                    <Link
                      onClick={() => setOpen(false)}
                      to="/cart"
                      className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-[#102a43] transition hover:bg-[#e8f4ff]"
                    >
                      Cart
                    </Link>
                    <Link
                      onClick={() => setOpen(false)}
                      to="/mypdfs"
                      className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-[#102a43] transition hover:bg-[#e8f4ff]"
                    >
                      My PDFs
                    </Link>
                    <Link
                      onClick={() => setOpen(false)}
                      to="/profile"
                      className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-[#102a43] transition hover:bg-[#e8f4ff]"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => {
                        setOpen(false);
                        handleLogout();
                      }}
                      className="mt-1 block w-full rounded-xl bg-rose-50 px-4 py-2.5 text-left text-sm font-bold text-rose-600 transition hover:bg-rose-100"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      onClick={() => setOpen(false)}
                      to="/login"
                      className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-[#102a43] transition hover:bg-[#e8f4ff]"
                    >
                      Log in
                    </Link>
                    <Link
                      onClick={() => setOpen(false)}
                      to="/signup"
                      className="mt-2 block rounded-xl bg-[#183b3b] px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-[#1769aa]"
                    >
                      Sign up
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="relative mt-4 h-[66px] overflow-hidden rounded-[20px] border border-[#b9d3e7] bg-[#d8ebfb] shadow-xs group">
            <img
              src={readingImg}
              alt=""
              className="absolute inset-x-0 bottom-0 h-full w-full object-cover opacity-30 mix-blend-multiply transition duration-700 group-hover:scale-105"
              style={{ filter: 'hue-rotate(155deg) saturate(.65) brightness(1.25)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#d8ebfb]/95 via-[#d8ebfb]/55 to-[#b9dff6]/75" />
            <div className="relative flex h-full items-center justify-between px-4 sm:px-6">
              <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.2em] text-[#20547a]">
                <Music2 size={16} className="animate-float" /> A shelf for study, sound, and stories
              </span>
              <span className="hidden items-center gap-3 text-[#1769aa] sm:flex select-none">
                <Music4 size={17} className="animate-float-delayed" />
                <span className="text-lg tracking-[.35em] inline-flex items-center gap-1">
                  <span className="animate-float inline-block">♪</span>
                  <span className="animate-float-delayed inline-block">♫</span>
                  <span className="animate-float inline-block">♩</span>
                  <span className="animate-float-slow inline-block">♬</span>
                </span>
              </span>
            </div>
          </div>
        </header>

        {children}

        <Footer />
      </div>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-14 border-t border-[#c6dbea] py-10 text-sm text-[#68829b]">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 group">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#b9d3e7] p-0.5 shadow-xs transition duration-300 group-hover:scale-105 group-hover:shadow-md">
              <img
                src={logoImg}
                alt="EPDF"
                className="h-full w-full object-contain"
                onError={(e) => {
                  e.currentTarget.src = '/E-pdf-logo.png';
                }}
              />
            </span>
            <b className="serif text-xl text-[#102a43] transition group-hover:text-[#1769aa]">EPDF</b>
          </div>
          <p className="mt-3 text-sm leading-6 text-[#5d7287]">
            A thoughtful home for academic PDFs, RDVV notes, and the next study session.
          </p>
        </div>

        <div>
          <h3 className="serif text-base font-semibold text-[#102a43]">Quick Links</h3>
          <div className="mt-3 flex flex-col gap-2 font-medium">
            <Link to="/" className="transition hover:translate-x-1 hover:text-[#1769aa]">Home</Link>
            <Link to="/categories" className="transition hover:translate-x-1 hover:text-[#1769aa]">Browse Shelves</Link>
            <Link to="/about" className="transition hover:translate-x-1 hover:text-[#1769aa]">About EPDF</Link>
            <Link to="/privacy-policy" className="transition hover:translate-x-1 hover:text-[#1769aa]">Privacy Policy</Link>
            <Link to="/licence" className="transition hover:translate-x-1 hover:text-[#1769aa]">License Agreement</Link>
          </div>
        </div>

        <div>
          <h3 className="serif text-base font-semibold text-[#102a43]">General & Help</h3>
          <div className="mt-3 flex flex-col gap-2 font-medium">
            <Link to="/contact-us" className="transition hover:translate-x-1 hover:text-[#1769aa]">Contact Us</Link>
            <Link to="/support" className="transition hover:translate-x-1 hover:text-[#1769aa]">Customer Support</Link>
            <a href="mailto:support.epdf@gmail.com" className="transition hover:translate-x-1 hover:text-[#1769aa]">support.epdf@gmail.com</a>
            <span className="text-xs text-[#5d7287]">📞 +91-9770702945</span>
          </div>
        </div>

        <div>
          <h3 className="serif text-base font-semibold text-[#102a43]">Reading Room</h3>
          <p className="mt-3 text-sm text-[#5d7287]">
            Rani Durgavati Vishwavidyalaya (RDVV) area<br />
            Jabalpur, Madhya Pradesh, India
          </p>
          <p className="mt-4 text-xs text-[#8bb9d9] select-none inline-flex items-center gap-1.5">
            <span className="animate-float inline-block">♪</span>
            <span className="animate-float-delayed inline-block">·</span>
            <span className="animate-float inline-block">♫</span>
            <span className="animate-float-slow inline-block">·</span>
            <span className="animate-float-delayed inline-block">♩</span>
            <span className="animate-float inline-block">·</span>
            <span className="animate-float-slow inline-block">♬</span>
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between border-t border-[#c6dbea]/60 pt-6 text-xs sm:flex-row">
        <p>© {year} EPDF · All rights reserved.</p>
        <p className="mt-2 sm:mt-0">Curated for students and lifelong learners.</p>
      </div>
    </footer>
  );
}

export function PageIntro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="rise border-b border-[#c6dbea] py-12 sm:py-16 relative overflow-hidden">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-[#1769aa]">
        <Music2 size={15} className="animate-float" />
        {eyebrow}
      </p>
      <h1 className="serif mt-3 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-.05em] sm:text-5xl lg:text-6xl text-[#102a43]">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-[#5d7287]">
        {copy}
      </p>
      <p className="mt-6 text-sm font-semibold tracking-[.35em] text-[#8bb9d9] select-none inline-flex items-center gap-1">
        <span className="animate-float inline-block">♪</span>
        <span className="animate-float-delayed inline-block">·</span>
        <span className="animate-float-slow inline-block">♫</span>
        <span className="animate-float inline-block">·</span>
        <span className="animate-float-delayed inline-block">♩</span>
        <span className="animate-float-slow inline-block">·</span>
        <span className="animate-float inline-block">♬</span>
      </p>
    </section>
  );
}

export function Notice({ text }: { text: string }) {
  return (
    <p className="mt-5 rounded-2xl bg-[#d8ebfb] px-5 py-3.5 text-sm font-semibold text-[#20547a] animate-in fade-in">
      {text}
    </p>
  );
}