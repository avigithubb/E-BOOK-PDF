import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { examPaperImg } from '../_shared/assets';

const Cards = (props) => {
  return (
    <div className="group hover-lift relative flex flex-col justify-between rounded-[24px] border border-[#c6dbea] bg-white/80 p-5 shadow-xs transition hover:bg-white hover:border-[#1769aa]/40 cursor-pointer">
      <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-[#d8ebfb] mb-4">
        <img
          src={props.image || examPaperImg}
          alt={props.title || 'Resource cover'}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src = examPaperImg;
          }}
        />
        <div className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#1769aa] shadow-xs transition duration-300 group-hover:scale-110 group-hover:bg-white">
          <BookOpen size={14} className="transition group-hover:rotate-6" />
        </div>
      </div>
      <div>
        <h3 className="serif text-xl font-semibold tracking-[-.03em] text-[#102a43] group-hover:text-[#1769aa] transition duration-200">
          {props.title}
        </h3>
        <p className="mt-1.5 text-xs leading-5 text-[#5d7287] line-clamp-2">
          {props.description}
        </p>
      </div>
      <div className="mt-4 pt-3 border-t border-[#c6dbea]/60 flex items-center justify-between text-xs font-bold text-[#1769aa]">
        <span>Explore</span>
        <ArrowRight size={14} className="group-hover:translate-x-1.5 transition duration-200" />
      </div>
    </div>
  );
};

export default Cards;