import examPaperImg from '../assets/exam_paper.webp';
import semNotesImg from '../assets/semester_notes.webp';
import musicCoverImg from '../assets/music_cover_lata_mangeshkar.webp';
import bookCoverImg from '../assets/book-cover-1.jpg';
import readingImg from '../assets/reading.webp';
import emptyCartImg from '../assets/empty-cart.webp';
import emptyShelfImg from '../assets/empty-shelf.webp';
import userIconImg from '../assets/user-icon.webp';
import logoImg from '../assets/E-pdf-logo.png';
import pdfImg from '../assets/pdf_img.png';
import readingSpaceImg from '../assets/Reading_space.png';

export {
  examPaperImg,
  semNotesImg,
  musicCoverImg,
  bookCoverImg,
  readingImg,
  emptyCartImg,
  emptyShelfImg,
  userIconImg,
  logoImg,
  pdfImg,
  readingSpaceImg,
};

export const getCategoryImage = (categoryCode?: string): string => {
  switch (categoryCode) {
    case 'music-pdf':
      return musicCoverImg;
    case 'sem-ppr':
      return semNotesImg;
    case 'full-ebook':
      return bookCoverImg;
    case 'prev-ppr':
    default:
      return examPaperImg;
  }
};

export default {
  examPaperImg,
  semNotesImg,
  musicCoverImg,
  bookCoverImg,
  readingImg,
  emptyCartImg,
  emptyShelfImg,
  userIconImg,
  logoImg,
  pdfImg,
  readingSpaceImg,
  getCategoryImage,
};
