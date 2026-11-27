import { BookOpen, FileText, Headphones, Library } from 'lucide-react';
import { examPaperImg, semNotesImg, musicCoverImg, bookCoverImg } from './assets';

export interface ResourceItem {
  id?: string;
  title: string;
  category: string;
  code: string;
  description: string;
  meta: string;
  price?: number;
  icon: typeof BookOpen;
  tone: string;
  image: string;
  imageAlt: string;
}

export const resources: ResourceItem[] = [
  {
    id: 'ppr-1',
    title: 'B.Sc. Physics — Semester III',
    category: 'Previous year papers',
    code: 'prev-ppr',
    description: 'December 2023 question paper with a clean answer-key reference.',
    meta: 'PDF · 18 pages · ₹49',
    price: 49,
    icon: FileText,
    tone: 'bg-[#dceee4]',
    image: examPaperImg,
    imageAlt: 'Previous year exam paper',
  },
  {
    id: 'sem-1',
    title: 'B.A. English — Semester II Notes',
    category: 'Semester notes',
    code: 'sem-ppr',
    description: 'Handwritten revision notes covering poetry, drama, and critical terms.',
    meta: 'PDF · 42 pages · ₹39',
    price: 39,
    icon: BookOpen,
    tone: 'bg-[#e7e3f3]',
    image: semNotesImg,
    imageAlt: 'Semester study notes',
  },
  {
    id: 'mus-1',
    title: 'Introduction to Indian Classical Music',
    category: 'Music notes',
    code: 'music-pdf',
    description: 'A gentle guide to raga structure, tala, and listening practice.',
    meta: 'PDF · 76 pages · ₹79',
    price: 79,
    icon: Headphones,
    tone: 'bg-[#dceaf1]',
    image: musicCoverImg,
    imageAlt: 'Music notes cover',
  },
  {
    id: 'ebk-1',
    title: 'A History of Modern India',
    category: 'Full e-books',
    code: 'full-ebook',
    description: 'A complete reference volume for curious readers and exam preparation.',
    meta: 'PDF · 284 pages · ₹149',
    price: 149,
    icon: Library,
    tone: 'bg-[#f6e2ca]',
    image: bookCoverImg,
    imageAlt: 'Full-length e-book cover',
  },
  {
    id: 'sem-2',
    title: 'B.Com. Accounting — Semester IV',
    category: 'Semester notes',
    code: 'sem-ppr',
    description: 'Ledger, partnership, and taxation notes arranged for quick revision.',
    meta: 'PDF · 35 pages · ₹49',
    price: 49,
    icon: BookOpen,
    tone: 'bg-[#e7e3f3]',
    image: semNotesImg,
    imageAlt: 'Accounting semester notes',
  },
  {
    id: 'ppr-2',
    title: 'B.Sc. Chemistry — November 2022',
    category: 'Previous year papers',
    code: 'prev-ppr',
    description: 'A previous examination paper for timed practice with solutions.',
    meta: 'PDF · 12 pages · ₹29',
    price: 29,
    icon: FileText,
    tone: 'bg-[#dceee4]',
    image: examPaperImg,
    imageAlt: 'Chemistry exam paper',
  },
  {
    id: 'ebk-2',
    title: 'Ulysses — Critical Study Edition',
    category: 'Full e-books',
    code: 'full-ebook',
    description: 'James Joyce masterwork formatted with side annotations and reading guides.',
    meta: 'PDF · 410 pages · ₹99',
    price: 99,
    icon: Library,
    tone: 'bg-[#f6e2ca]',
    image: bookCoverImg,
    imageAlt: 'Ulysses e-book cover',
  },
  {
    id: 'mus-2',
    title: 'Hindustani Classical Vocal Foundations',
    category: 'Music notes',
    code: 'music-pdf',
    description: 'Raga Yaman, Bhairav, and Alhaiya Bilawal swar notations for students.',
    meta: 'PDF · 54 pages · ₹59',
    price: 59,
    icon: Headphones,
    tone: 'bg-[#dceaf1]',
    image: musicCoverImg,
    imageAlt: 'Vocal music notes cover',
  },
];