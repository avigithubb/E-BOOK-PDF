import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, AlertCircle, FileText } from 'lucide-react';
import { AppLayout, PageIntro } from '../_shared/AppLayout';
import { Field } from '../_shared/PageBits';

export function PdfUpload() {
  const [formData, setFormData] = useState({
    pdf_name: '',
    category: 'sem-ppr',
    price: '49',
    pdf_description: '',
  });

  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', msg: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      setFeedback({ type: 'error', msg: 'Please select a valid PDF document.' });
      return;
    }

    setIsSubmitting(true);
    setFeedback({ type: '', msg: '' });

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const res = await fetch('https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/add-pdf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            pdf_name: formData.pdf_name,
            pdf_file: reader.result,
            pdf_description: formData.pdf_description,
            price: formData.price,
            category: formData.category,
          }),
        });

        const data = await res.json();
        if (data?.message === 'success' || data?.status === 'success') {
          setFeedback({ type: 'success', msg: 'Document uploaded successfully to the library shelf!' });
          setFormData({ pdf_name: '', category: 'sem-ppr', price: '49', pdf_description: '' });
          setFile(null);
        } else {
          setFeedback({ type: 'error', msg: data?.message || 'Could not upload PDF. Please try again.' });
        }
      } catch (err) {
        setFeedback({ type: 'error', msg: 'Upload request failed. Please check your network.' });
      } finally {
        setIsSubmitting(false);
      }
    };
  };

  return (
    <AppLayout>
      <PageIntro
        eyebrow="Community Shelf"
        title="Contribute a study resource or paper."
        copy="Share previous year question papers, high-yield notes, or music reference materials to assist fellow RDVV learners."
      />
      <main className="py-10 sm:py-14">
        <div className="max-w-2xl mx-auto rounded-[30px] border border-[#c6dbea] bg-white/70 p-6 sm:p-10 shadow-[0_18px_40px_rgba(16,42,67,.06)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h2 className="serif text-2xl font-semibold text-[#102a43]">Upload Academic PDF</h2>
              <p className="mt-1 text-xs text-[#5d7287]">Fill in document details and upload your PDF file.</p>
            </div>

            {feedback.msg && (
              <div
                className={`flex items-center gap-2 rounded-2xl p-4 text-xs font-semibold ${
                  feedback.type === 'success'
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border border-rose-200 bg-rose-50 text-rose-800'
                }`}
              >
                {feedback.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                {feedback.msg}
              </div>
            )}

            <Field
              label="Resource Title"
              name="pdf_name"
              placeholder="e.g. B.Sc. Mathematics — Semester IV Question Paper"
              value={formData.pdf_name}
              onChange={handleChange}
              required
            />

            <label className="block text-sm font-semibold text-[#365a78]">
              Shelf Category
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="focus mt-2 w-full rounded-2xl border border-[#b9d3e7] bg-[#f9fcff] px-4 py-3.5 text-sm font-medium text-[#102a43] outline-none transition focus:border-[#1769aa] focus:ring-4 focus:ring-[#d8ebfb]"
              >
                <option value="prev-ppr">Previous Year Papers (prev-ppr)</option>
                <option value="sem-ppr">Semester Notes (sem-ppr)</option>
                <option value="music-pdf">Music Notes (music-pdf)</option>
                <option value="full-ebook">Full E-Books (full-ebook)</option>
              </select>
            </label>

            <Field
              label="Suggested Price (₹)"
              name="price"
              type="number"
              placeholder="49"
              value={formData.price}
              onChange={handleChange}
              required
            />

            <label className="block text-sm font-semibold text-[#365a78]">
              Short Description
              <textarea
                name="pdf_description"
                rows={3}
                placeholder="Brief summary of what topics or chapters are covered..."
                value={formData.pdf_description}
                onChange={handleChange}
                required
                className="focus mt-2 w-full rounded-2xl border border-[#b9d3e7] bg-[#f9fcff] px-4 py-3.5 text-sm font-normal text-[#102a43] outline-none transition focus:border-[#1769aa] focus:ring-4 focus:ring-[#d8ebfb]"
              />
            </label>

            <div>
              <label className="block text-sm font-semibold text-[#365a78]">
                PDF Document File
              </label>
              <div className="mt-2 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#b9d3e7] bg-[#f9fcff] p-6 text-center transition hover:border-[#1769aa]">
                <FileText className="text-[#1769aa]" size={32} />
                <p className="mt-2 text-xs font-semibold text-[#102a43]">
                  {file ? file.name : 'Select or drop a PDF file here'}
                </p>
                <p className="text-[11px] text-[#5d7287]">Supported format: .pdf (up to 25MB)</p>
                <input
                  type="file"
                  id="pdf_file"
                  name="pdf_file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  required
                  className="mt-3 block w-full text-xs text-[#5d7287] file:mr-3 file:rounded-full file:border-0 file:bg-[#d8ebfb] file:px-4 file:py-2 file:text-xs file:font-bold file:text-[#1769aa] hover:file:bg-[#b9dcf5]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="focus mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#183b3b] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1769aa] disabled:opacity-60"
            >
              <UploadCloud size={16} />
              {isSubmitting ? 'Uploading PDF...' : 'Publish to Library Shelf'}
            </button>
          </form>
        </div>
      </main>
    </AppLayout>
  );
}

export default PdfUpload;