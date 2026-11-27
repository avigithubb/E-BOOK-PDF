import React, { useState } from 'react';
import { ArrowRight, BookOpen, Check, Compass, FileText, Headphones, Heart, Library, Search, Sparkles, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppLayout } from '../_shared/AppLayout';
import { resources } from '../_shared/data';
import { examPaperImg, semNotesImg, musicCoverImg, bookCoverImg } from '../_shared/assets';

const shelves = [
  {
    title: 'Previous Year Papers',
    copy: 'Semester-wise RDVV question papers with answer keys for timed revision.',
    count: '126 papers',
    href: '/prev-ppr',
    Icon: FileText,
    tone: 'bg-[#d8ebfb]',
    image: examPaperImg,
  },
  {
    title: 'Semester Notes',
    copy: 'Clear, compact revision notes for chapters that matter before exams.',
    count: '84 collections',
    href: '/semester-ppr',
    Icon: BookOpen,
    tone: 'bg-[#e5edff]',
    image: semNotesImg,
  },
  {
    title: 'Music Notes',
    copy: 'Guides for raga, tala, listening practice, and music students.',
    count: '31 guides',
    href: '/music-notes',
    Icon: Headphones,
    tone: 'bg-[#d7efff]',
    image: musicCoverImg,
  },
  {
    title: 'Full E-books',
    copy: 'Complete reference volumes and classic literature for unhurried study.',
    count: '42 titles',
    href: '/ebook',
    Icon: Library,
    tone: 'bg-[#eaf1fb]',
    image: bookCoverImg,
  },
];

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/categories');
    }
  };

  return (
    <AppLayout active="Home">
      {/* Hero Section */}
      <section className="rise border-b border-[#c6dbea] py-14 sm:py-20 relative overflow-hidden">
        {/* Ambient decorative music floating particles */}
        <div aria-hidden="true" className="absolute -top-6 -right-6 text-7xl text-[#1769aa]/10 pointer-events-none select-none animate-float-slow">
          𝄞
        </div>
        <div aria-hidden="true" className="absolute bottom-4 left-1/3 text-4xl text-[#e3a33e]/15 pointer-events-none select-none animate-float-delayed">
          ♫
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#b9d3e7] bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[.18em] text-[#1769aa] shadow-xs backdrop-blur-xs transition hover:border-[#1769aa] hover:bg-white animate-float">
              <Sparkles size={14} className="text-[#e3a33e] animate-spin-slow" /> RDVV Digital Library & Reading Room
            </div>

            <h1 className="serif mt-6 text-4xl font-semibold leading-[1.05] tracking-[-.05em] sm:text-6xl text-[#102a43]">
              A little more ease in the study routine.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#5d7287]">
              EPDF brings previous year exam papers, semester revision notes, complete e-books, and classical music guides into one calm, organized space.
            </p>

            <form onSubmit={handleSearchSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg">
              <div className="relative flex-1 group">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7195b2] transition group-focus-within:text-[#1769aa]" />
                <input
                  type="text"
                  placeholder="Search papers, notes, subjects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-[#b9d3e7] bg-white/90 px-5 py-3.5 pl-11 text-sm text-[#102a43] outline-none shadow-xs transition duration-200 focus:border-[#1769aa] focus:bg-white focus:ring-4 focus:ring-[#d8ebfb]"
                />
              </div>
              <button
                type="submit"
                className="btn-tactile focus rounded-full bg-[#183b3b] px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#1769aa]"
              >
                Browse Shelf
              </button>
            </form>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs font-semibold text-[#5d7287]">
              <span className="flex items-center gap-1.5 transition hover:text-[#1769aa]"><Check size={16} className="text-[#1769aa]" /> Verified Syllabus</span>
              <span className="flex items-center gap-1.5 transition hover:text-[#1769aa]"><Check size={16} className="text-[#1769aa]" /> Direct PDF Downloads</span>
              <span className="flex items-center gap-1.5 transition hover:text-[#1769aa]"><Check size={16} className="text-[#1769aa]" /> Free & Affordable</span>
            </div>
          </div>

          <div className="relative">
            <div className="shimmer-container hover-lift overflow-hidden rounded-[32px] border border-[#c6dbea] bg-gradient-to-br from-[#d8ebfb] to-[#eaf1fb] p-8 shadow-[0_20px_50px_rgba(16,42,67,.08)]">
              <div className="flex items-center justify-between border-b border-[#b9d3e7] pb-5">
                <span className="text-xs font-bold uppercase tracking-[.2em] text-[#1769aa] flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#1769aa] animate-ping" /> Library Stats
                </span>
                <span className="text-xs font-medium text-[#5d7287]">Jabalpur Edition</span>
              </div>

              <div className="grid grid-cols-2 gap-4 py-6">
                <div className="rounded-2xl border border-[#c6dbea] bg-white/80 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#1769aa]/40 hover:shadow-md">
                  <b className="serif text-3xl font-bold text-[#102a43]">126+</b>
                  <p className="mt-1 text-xs font-medium text-[#5d7287]">Past Exam Papers</p>
                </div>
                <div className="rounded-2xl border border-[#c6dbea] bg-white/80 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#1769aa]/40 hover:shadow-md">
                  <b className="serif text-3xl font-bold text-[#102a43]">84+</b>
                  <p className="mt-1 text-xs font-medium text-[#5d7287]">Semester Notes</p>
                </div>
                <div className="rounded-2xl border border-[#c6dbea] bg-white/80 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#1769aa]/40 hover:shadow-md">
                  <b className="serif text-3xl font-bold text-[#102a43]">42+</b>
                  <p className="mt-1 text-xs font-medium text-[#5d7287]">Full E-books</p>
                </div>
                <div className="rounded-2xl border border-[#c6dbea] bg-white/80 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#1769aa]/40 hover:shadow-md">
                  <b className="serif text-3xl font-bold text-[#102a43]">31+</b>
                  <p className="mt-1 text-xs font-medium text-[#5d7287]">Music Guides</p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#123b66] p-4 text-[#f9fcff] transition duration-300 hover:bg-[#0f2e50] shadow-sm">
                <p className="text-xs font-medium text-[#d8ebfb] flex items-center justify-between">
                  <span>Featured Student Pick</span>
                  <span className="text-sm">♪ ♫</span>
                </p>
                <h4 className="serif mt-1 text-base font-semibold">B.Sc. Physics & Math Semester Sets</h4>
                <Link to="/prev-ppr" className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#e3a33e] transition hover:translate-x-1 hover:underline">
                  Open shelf <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shelves Section */}
      <section className="py-14 sm:py-18">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#1769aa]">Explore the Collection</p>
            <h2 className="serif mt-2 text-3xl font-semibold sm:text-4xl text-[#102a43]">
              Start with the kind of help you need.
            </h2>
          </div>
          <Link
            to="/categories"
            className="group inline-flex items-center gap-2 text-sm font-bold text-[#1769aa] hover:underline"
          >
            All Shelves <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shelves.map(({ title, copy, count, href, Icon, tone, image }, i) => (
            <Link
              key={title}
              to={href}
              className={`group hover-lift relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[28px] ${tone} p-6 border border-[#c6dbea]/60 transition`}
            >
              <img
                src={image}
                alt=""
                className="absolute bottom-0 right-0 h-40 w-32 object-cover opacity-25 mix-blend-multiply transition duration-500 group-hover:scale-110 group-hover:opacity-40"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="relative flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/85 text-[#1769aa] shadow-xs transition duration-300 group-hover:scale-110 group-hover:bg-white group-hover:shadow-md">
                  <Icon size={20} className="transition group-hover:rotate-6" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[.14em] text-[#5d7287]">
                  0{i + 1}
                </span>
              </div>

              <div className="relative my-4">
                <h3 className="serif text-2xl font-semibold leading-tight text-[#102a43] transition group-hover:text-[#1769aa]">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#5d7287]">{copy}</p>
              </div>

              <div className="relative flex items-center justify-between text-xs font-bold text-[#1769aa]">
                <span>{count}</span>
                <span className="flex items-center gap-1.5 transition group-hover:translate-x-1.5">
                  Explore <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Curated Recommendations */}
      <section className="border-t border-[#c6dbea] py-14 sm:py-18">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#1769aa]">Popular Right Now</p>
            <h2 className="serif mt-2 text-3xl font-semibold text-[#102a43]">Recommended by peers.</h2>
          </div>
          <Link to="/categories" className="group inline-flex items-center gap-1 text-sm font-bold text-[#1769aa] hover:underline">
            View all <ArrowRight size={14} className="transition group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {resources.slice(0, 4).map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id || idx}
                className="group hover-lift flex flex-col justify-between rounded-[24px] border border-[#c6dbea] bg-white/70 p-5 transition hover:bg-white hover:border-[#1769aa]/40"
              >
                <div>
                  <div className={`relative h-32 w-full overflow-hidden rounded-2xl ${item.tone} mb-4`}>
                    <img
                      src={item.image || examPaperImg}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.src = examPaperImg;
                      }}
                    />
                    <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#1769aa] shadow-xs transition group-hover:scale-110">
                      <Icon size={14} />
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[.14em] text-[#1769aa]">
                    {item.meta}
                  </span>
                  <h4 className="serif mt-1 text-base font-semibold text-[#102a43] line-clamp-2 transition group-hover:text-[#1769aa]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#5d7287] line-clamp-2">{item.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#c6dbea]/60 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#102a43]">₹{item.price || 49}</span>
                  <Link
                    to={item.code === 'prev-ppr' ? '/prev-ppr' : item.code === 'sem-ppr' ? '/semester-ppr' : item.code === 'music-pdf' ? '/music-notes' : '/ebook'}
                    className="btn-tactile rounded-full bg-[#123b66] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#1769aa]"
                  >
                    View
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Community Contribution Banner */}
      <section className="my-8 rounded-[30px] border border-[#c6dbea] bg-gradient-to-r from-[#183b3b] via-[#153f4c] to-[#123b66] p-8 text-white sm:p-12 relative overflow-hidden shadow-lg">
        <div aria-hidden="true" className="absolute -right-8 -bottom-8 text-9xl text-white/5 pointer-events-none select-none animate-float-slow">
          ♬
        </div>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between relative z-10">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.2em] text-[#e3a33e]">
              <Sparkles size={13} /> Student-Powered Reading Room
            </span>
            <h3 className="serif mt-2 text-3xl font-semibold sm:text-4xl text-white">
              Have notes from your semester?
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#d8ebfb]">
              Help the next cohort of RDVV learners by contributing previous papers, class summaries, or study material you have permission to share.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/upload-pdf"
              className="btn-tactile focus rounded-full bg-[#e3a33e] px-6 py-3 text-sm font-bold text-[#102a43] shadow-md hover:bg-[#f6c26b]"
            >
              Upload a PDF
            </Link>
            <Link
              to="/about"
              className="btn-tactile focus rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 hover:border-white"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </AppLayout>
  );
};

export default Home;
