import React from 'react';
import { ShieldCheck, FileCheck, AlertCircle } from 'lucide-react';
import { AppLayout, PageIntro } from '../../_shared/AppLayout';

export function Licence() {
  return (
    <AppLayout>
      <PageIntro
        eyebrow="Legal & Permissions"
        title="License & Fair Use Agreement."
        copy="Clear, student-friendly terms governing digital materials, study notes, and references provided across the EPDF platform."
      />
      <main className="py-10 sm:py-14">
        <div className="rounded-[30px] border border-[#c6dbea] bg-white/70 p-6 sm:p-10 shadow-[0_18px_40px_rgba(16,42,67,.06)] space-y-8 max-w-4xl">
          <section>
            <h2 className="serif text-2xl font-semibold text-[#102a43] flex items-center gap-2">
              <ShieldCheck className="text-[#1769aa]" size={22} />
              1. Introduction & Scope
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#5d7287]">
              Welcome to EPDF. This License Agreement outlines the terms governing the use of digital academic files, including examination papers, lecture notes, textbook references, and music guides. By accessing or downloading any document, you agree to comply with these terms.
            </p>
          </section>

          <section>
            <h2 className="serif text-2xl font-semibold text-[#102a43] flex items-center gap-2">
              <FileCheck className="text-[#1769aa]" size={22} />
              2. License Grant (What You May Do)
            </h2>
            <div className="mt-3 space-y-2 text-sm text-[#5d7287]">
              <p>• Download purchased or openly shared PDFs for your own personal educational use.</p>
              <p>• Use study notes, practice questions, and music sheets for coursework, revision, and exam preparation.</p>
              <p>• Print single physical copies for personal offline study.</p>
            </div>
          </section>

          <section>
            <h2 className="serif text-2xl font-semibold text-[#102a43] flex items-center gap-2">
              <AlertCircle className="text-[#9b6c1e]" size={22} />
              3. Restrictions (What You May Not Do)
            </h2>
            <div className="mt-3 space-y-2 text-sm text-[#5d7287]">
              <p>• Redistribute, resell, mirror, or publish files to commercial third-party websites.</p>
              <p>• Remove copyright notices, author watermarks, or university syllabus attributions.</p>
              <p>• Use automated scrapers to bulk-download library archives without explicit permission.</p>
            </div>
          </section>

          <section className="rounded-2xl bg-[#d8ebfb] p-6 border border-[#b9d3e7]">
            <h3 className="serif text-lg font-semibold text-[#102a43]">Questions & Permissions</h3>
            <p className="mt-2 text-sm text-[#365a78]">
              For queries regarding academic reuse, institutional licensing, or contributor permissions, contact our student support desk at{' '}
              <a href="mailto:support.epdf@gmail.com" className="font-bold underline text-[#1769aa]">
                support.epdf@gmail.com
              </a>.
            </p>
          </section>
        </div>
      </main>
    </AppLayout>
  );
}

export default Licence;