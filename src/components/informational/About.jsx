import React from 'react';
import { BookOpen, Check, Compass, Heart } from 'lucide-react';
import { AppLayout, PageIntro } from '../../_shared/AppLayout';

export function About() {
  return (
    <AppLayout active="About">
      <PageIntro
        eyebrow="Why EPDF exists"
        title="A little more ease in the study routine."
        copy="EPDF is a student-first resource library for RDVV learners: a considered place to find the paper, note, book, or music guide you need next."
      />
      <main className="py-10 sm:py-14">
        <section className="grid gap-5 border-b border-[#c6dbea] pb-12 lg:grid-cols-[.85fr_1.15fr]">
          <div className="hover-lift flex flex-col justify-between rounded-[28px] bg-gradient-to-br from-[#123b66] to-[#183b3b] p-7 text-white sm:p-10 shadow-lg border border-[#c6dbea]/40">
            <Compass size={28} className="text-[#e3a33e] animate-float" />
            <div className="mt-16">
              <h2 className="serif text-3xl font-semibold leading-tight tracking-[-.04em] sm:text-4xl text-white">
                Make knowledge easier to reach.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-[#d8ebfb]">
                Not a noisy marketplace. A reliable reading room for the material students return to.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [
                '01',
                'Organized by need',
                'Find resources through familiar shelves, not a maze of menus.',
                BookOpen,
              ],
              [
                '02',
                'Built for return visits',
                'Save the papers and notes that deserve a second look.',
                Heart,
              ],
              [
                '03',
                'Open to contributors',
                'Help the next student by sharing work you have permission to share.',
                Check,
              ],
              [
                '04',
                'Grounded in RDVV',
                'A growing collection shaped around local university routines.',
                Compass,
              ],
            ].map(([n, t, c, IconComponent]) => {
              const Icon = IconComponent;
              return (
                <div
                  key={n}
                  className="rounded-[24px] border border-[#c6dbea] bg-white/60 p-6 shadow-xs transition hover:bg-white"
                >
                  <span className="text-xs font-bold text-[#e3a33e]">{n}</span>
                  <Icon size={20} className="mt-8 text-[#1769aa]" />
                  <h3 className="serif mt-3 text-lg font-semibold text-[#102a43]">{t}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#5d7287]">{c}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="max-w-2xl py-12">
          <h2 className="serif text-3xl font-semibold tracking-[-.04em] sm:text-4xl text-[#102a43]">
            The vision is simple.
          </h2>
          <p className="mt-5 text-base leading-8 text-[#5d7287]">
            Students should spend their attention understanding a subject, not hunting through scattered files. EPDF brings previous year papers, semester notes, full e-books, and music study material into one calm, useful place.
          </p>
        </section>
      </main>
    </AppLayout>
  );
}

export default About;