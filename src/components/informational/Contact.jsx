import React, { useState } from 'react';
import { Mail, MapPin, Send, Phone } from 'lucide-react';
import { AppLayout, Notice, PageIntro } from '../../_shared/AppLayout';
import { Field } from '../../_shared/PageBits';

export function Contact() {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <AppLayout active="Contact">
      <PageIntro
        eyebrow="A note is always welcome"
        title="Tell us what would make EPDF more useful."
        copy="Questions about a resource, an idea for the library, or a problem worth fixing? Write to the team behind the reading room."
      />
      <main className="grid gap-10 py-10 sm:py-14 lg:grid-cols-[.8fr_1.2fr]">
        <aside className="space-y-4">
          <div className="rounded-[26px] border border-[#c6dbea] bg-[#d8ebfb] p-6 shadow-xs">
            <Mail className="text-[#1769aa]" size={24} />
            <h3 className="serif mt-10 text-lg font-semibold text-[#102a43]">Email the team</h3>
            <p className="mt-1 text-sm font-medium text-[#5d7287]">support.epdf@gmail.com</p>
          </div>

          <div className="rounded-[26px] border border-[#c6dbea] bg-[#eaf1fb] p-6 shadow-xs">
            <MapPin className="text-[#9b6c1e]" size={24} />
            <h3 className="serif mt-10 text-lg font-semibold text-[#102a43]">Based in</h3>
            <p className="mt-1 text-sm font-medium text-[#5d7287]">
              Jabalpur, Madhya Pradesh · India
            </p>
          </div>

          <div className="rounded-[26px] border border-[#c6dbea] bg-white/70 p-6 shadow-xs">
            <Phone className="text-[#1769aa]" size={24} />
            <h3 className="serif mt-10 text-lg font-semibold text-[#102a43]">Direct Support</h3>
            <p className="mt-1 text-sm font-medium text-[#5d7287]">+91-9770702945</p>
            <p className="text-xs text-[#68829b]">Mon - Fri, 9:00 AM - 6:00 PM IST</p>
          </div>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-[30px] border border-[#c6dbea] bg-white/65 p-6 shadow-[0_18px_40px_rgba(16,42,67,.06)] sm:p-9"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Your name"
              name="name"
              placeholder="e.g. Aarav Sharma"
              value={formData.name}
              onChange={handleChange}
            />
            <Field
              label="Email address"
              name="email"
              type="email"
              placeholder="you@university.edu"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <Field
            label="Subject"
            name="subject"
            placeholder="e.g. Question about Physics Semester 3 paper"
            value={formData.subject}
            onChange={handleChange}
          />

          <label className="block text-sm font-semibold text-[#365a78]">
            Message
            <textarea
              required
              rows={5}
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write a little context so we can help you best..."
              className="focus mt-2 w-full rounded-2xl border border-[#b9d3e7] bg-[#f9fcff] px-4 py-3.5 text-sm font-normal text-[#102a43] outline-none transition placeholder:text-[#8aa0b4] focus:border-[#1769aa] focus:ring-4 focus:ring-[#d8ebfb]"
            />
          </label>

          <button
            type="submit"
            className="focus inline-flex items-center gap-2 rounded-full bg-[#183b3b] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1769aa]"
          >
            Send message <Send size={15} />
          </button>

          {sent && (
            <Notice text="Thanks for writing to us! Your message has been received." />
          )}
        </form>
      </main>
    </AppLayout>
  );
}

export default Contact;