import React, { useState } from 'react';
import { ArrowRight, BookOpen, FileText, Headphones, Library } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppLayout, PageIntro } from '../_shared/AppLayout';
import { examPaperImg, semNotesImg, musicCoverImg, bookCoverImg } from '../_shared/assets';

const shelves = [
  {
    title: 'Previous Year Papers',
    copy: 'Semester-wise question papers with answer-key references for timed practice.',
    count: '126 papers',
    href: '/prev-ppr',
    Icon: FileText,
    tone: 'bg-[#dceee4]',
    image: examPaperImg,
  },
  {
    title: 'Semester Notes',
    copy: 'Clear, compact notes for the chapters that matter before an exam.',
    count: '84 collections',
    href: '/semester-ppr',
    Icon: BookOpen,
    tone: 'bg-[#e7e3f3]',
    image: semNotesImg,
  },
  {
    title: 'Music Notes',
    copy: 'Guides for raga, tala, listening practice, and music students.',
    count: '31 guides',
    href: '/music-notes',
    Icon: Headphones,
    tone: 'bg-[#dceaf1]',
    image: musicCoverImg,
  },
  {
    title: 'Full E-books',
    copy: 'Long-form references for going deeper than the syllabus.',
    count: '42 titles',
    href: '/ebook',
    Icon: Library,
    tone: 'bg-[#f6e2ca]',
    image: bookCoverImg,
  },
];

export function Categories() {
  const [notice, setNotice] = useState('');
  return (
    <AppLayout active="Categories">
      <PageIntro
        eyebrow="The EPDF shelves"
        title="Start with the kind of help you need."
        copy="Four calm corners of the library, arranged around the way students actually study: practice, revise, explore, and listen."
      />
      <main className="grid gap-5 py-10 sm:grid-cols-2 sm:py-14">
        {shelves.map(({ title, copy, count, href, Icon, tone, image }, i) => (
          <Link
            key={title}
            to={href}
            onClick={() => {
              setNotice(`${title} shelf opened`);
              setTimeout(() => setNotice(''), 2500);
            }}
            className={`group hover-lift relative min-h-[280px] overflow-hidden rounded-[28px] ${tone} p-6 border border-[#c6dbea]/60 transition flex flex-col justify-between`}
          >
            <img
              src={image}
              alt=""
              className="absolute bottom-0 right-0 h-44 w-36 object-cover opacity-25 mix-blend-multiply transition duration-500 group-hover:scale-110 group-hover:opacity-40"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="relative flex items-start justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/75 text-[#1e6460] shadow-xs transition duration-300 group-hover:scale-110 group-hover:bg-white group-hover:shadow-md">
                <Icon size={22} className="transition group-hover:rotate-6" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[.14em] text-[#557275]">
                0{i + 1}
              </span>
            </div>
            <div className="relative my-4 max-w-[80%]">
              <h2 className="serif text-3xl font-semibold leading-none tracking-[-.05em] text-[#173f43] transition group-hover:text-[#1769aa]">
                {title}
              </h2>
              <p className="mt-3 max-w-xs text-sm leading-6 text-[#506871]">{copy}</p>
            </div>
            <div className="relative flex items-center justify-between text-sm font-bold text-[#1e6460]">
              <span>{count}</span>
              <span className="flex items-center gap-1.5 transition group-hover:translate-x-1.5">
                Browse <ArrowRight size={17} />
              </span>
            </div>
          </Link>
        ))}
        {notice && (
          <p className="col-span-full text-center text-sm font-semibold text-[#2f7f78] animate-in fade-in slide-in-from-bottom-2">{notice}</p>
        )}
      </main>
    </AppLayout>
  );
}

export default Categories;