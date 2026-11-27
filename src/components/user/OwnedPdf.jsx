import React, { useState } from 'react';
import { Download, FileText, Loader2, CheckCircle2 } from 'lucide-react';

const OwnedPdf = (props) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    const reformed_name = (props.pdf_name || '').replaceAll(' ', '_');
    fetch(`https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/download-pdf?file_name=${reformed_name}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.message) {
          window.open(data.message, '_blank');
        } else {
          alert('Download link currently unavailable. Please check again shortly.');
        }
      })
      .catch(() => {
        alert('Could not download PDF. Please check your network.');
      })
      .finally(() => {
        setDownloading(false);
      });
  };

  return (
    <article className="group flex flex-col gap-4 rounded-[26px] border border-[#c6dbea] bg-white/70 p-5 shadow-xs transition hover:bg-white hover:shadow-md sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#d8ebfb] text-[#1769aa]">
          <FileText size={26} />
        </div>
        <div className="text-left">
          <span className="rounded-full bg-[#eaf1fb] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#9b6c1e]">
            {props.category || 'Purchased Resource'}
          </span>
          <h3 className="serif mt-1 text-lg font-semibold text-[#102a43]">{props.pdf_name}</h3>
          <p className="text-xs text-[#5d7287]">Lifetime Access Verified</p>
        </div>
      </div>

      <button
        onClick={handleDownload}
        disabled={downloading}
        className="focus inline-flex items-center justify-center gap-2 rounded-full bg-[#183b3b] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1769aa] disabled:opacity-60"
      >
        {downloading ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <Download size={14} />
        )}
        {downloading ? 'Preparing...' : 'Download PDF'}
      </button>
    </article>
  );
};

export default OwnedPdf;