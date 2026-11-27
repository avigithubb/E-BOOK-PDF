import React from 'react';
import { Lock, Eye, CheckCircle2 } from 'lucide-react';
import { AppLayout, PageIntro } from '../../_shared/AppLayout';

export function Policy() {
  const date = new Date();
  const year = date.getFullYear();

  return (
    <AppLayout>
      <PageIntro
        eyebrow="Privacy & Data Protection"
        title="Your privacy matters in our reading room."
        copy={`Effective Date: January ${year}. We are committed to transparency and safeguarding your personal study records.`}
      />
      <main className="py-10 sm:py-14">
        <div className="rounded-[30px] border border-[#c6dbea] bg-white/70 p-6 sm:p-10 shadow-[0_18px_40px_rgba(16,42,67,.06)] space-y-8 max-w-4xl">
          <section>
            <h2 className="serif text-2xl font-semibold text-[#102a43] flex items-center gap-2">
              <Eye className="text-[#1769aa]" size={22} />
              Information We Collect
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-7 text-[#5d7287]">
              <p>
                <strong>Personal Data:</strong> Name, email address, and authentication credentials needed to maintain your student bookshelf and purchase records.
              </p>
              <p>
                <strong>Usage Metrics:</strong> Anonymous browsing logs, shelf preferences, and search queries used purely to improve our digital catalog.
              </p>
            </div>
          </section>

          <section>
            <h2 className="serif text-2xl font-semibold text-[#102a43] flex items-center gap-2">
              <Lock className="text-[#1769aa]" size={22} />
              How We Protect & Use Your Data
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-7 text-[#5d7287]">
              <p>• To process transactions and securely grant download access to ordered PDFs.</p>
              <p>• We do not sell or share student contact details with third-party advertisers.</p>
              <p>• All communication is encrypted and securely authenticated.</p>
            </div>
          </section>

          <section>
            <h2 className="serif text-2xl font-semibold text-[#102a43] flex items-center gap-2">
              <CheckCircle2 className="text-[#1769aa]" size={22} />
              Your Rights as a Student Learner
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#5d7287]">
              You have the right to request a complete copy of your registered profile, modify saved email details, or request account deletion at any time by contacting our support team.
            </p>
          </section>

          <section className="rounded-2xl bg-[#eaf1fb] p-6 border border-[#c6dbea]">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-[#9b6c1e]">Need Help?</p>
            <p className="mt-1 text-sm text-[#5d7287]">
              For privacy inquiries, write to <a href="mailto:support.epdf@gmail.com" className="font-bold underline text-[#1769aa]">support.epdf@gmail.com</a>.
            </p>
          </section>
        </div>
      </main>
    </AppLayout>
  );
}

export default Policy;