import React from 'react';
import { HelpCircle, Mail, Phone, Clock, FileQuestion } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppLayout, PageIntro } from '../../_shared/AppLayout';

export function Support() {
  return (
    <AppLayout>
      <PageIntro
        eyebrow="Help & Assistance"
        title="We're here to help you study without friction."
        copy="Questions regarding an exam paper download, payment confirmation, or accessing notes? Browse common answers or reach out directly."
      />
      <main className="py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <div className="space-y-6">
            <h2 className="serif text-2xl font-semibold text-[#102a43] flex items-center gap-2">
              <FileQuestion className="text-[#1769aa]" size={22} />
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {[
                [
                  'How do I access my purchased PDFs?',
                  'Once an order is completed, visit your "My PDFs" shelf from your account menu to download high-resolution PDF copies anytime.',
                ],
                [
                  'Can I practice with previous year papers offline?',
                  'Yes! All downloaded papers and revision guides can be saved to your mobile, tablet, or PC for offline study sessions.',
                ],
                [
                  'What payment methods are supported?',
                  'We support Google Pay, UPI, Debit/Credit cards, and Net Banking through trusted secure payment gateways.',
                ],
                [
                  'What if a download fails or a file is corrupted?',
                  'Reach out to our student helpline with your order reference and we will promptly re-issue your download link within 24 hours.',
                ],
              ].map(([q, a]) => (
                <div
                  key={q}
                  className="rounded-[24px] border border-[#c6dbea] bg-white/70 p-6 shadow-xs"
                >
                  <h3 className="serif text-lg font-semibold text-[#102a43]">{q}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5d7287]">{a}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-[28px] border border-[#c6dbea] bg-[#d8ebfb] p-6 shadow-xs">
              <HelpCircle className="text-[#1769aa]" size={26} />
              <h3 className="serif mt-6 text-xl font-semibold text-[#102a43]">Direct Support Desk</h3>
              <p className="mt-2 text-sm text-[#5d7287]">
                We reply to student inquiries within one business day.
              </p>

              <div className="mt-6 space-y-3 text-sm font-semibold text-[#102a43]">
                <div className="flex items-center gap-2.5">
                  <Mail size={16} className="text-[#1769aa]" />
                  <a href="mailto:support.epdf@gmail.com" className="hover:underline">
                    support.epdf@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone size={16} className="text-[#1769aa]" />
                  <span>+91-9770702945</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#5d7287]">
                  <Clock size={16} className="text-[#1769aa]" />
                  <span>Mon - Fri, 9:00 AM - 6:00 PM IST</span>
                </div>
              </div>

              <Link
                to="/contact-us"
                className="mt-6 inline-block w-full rounded-full bg-[#183b3b] py-3 text-center text-xs font-bold text-white transition hover:bg-[#1769aa]"
              >
                Send Us a Note
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </AppLayout>
  );
}

export default Support;