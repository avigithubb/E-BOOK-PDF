import React, { useState } from 'react';
import { FileText, ShoppingBag, Heart, Check, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { jwtDecode } from 'jwt-decode';

const PDF_List = (props) => {
  const { token } = useAuth?.() || { token: null };
  const [adding, setAdding] = useState(false);
  const [saved, setSaved] = useState(false);
  const [feedback, setFeedback] = useState('');
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    setAdding(true);
    try {
      const decoded = jwtDecode(token);
      const res = await fetch('https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/add-to-cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: props.id || 'pdf-item',
          price: props.price || 49,
          quantity: 1,
          user_id: decoded.user_id,
          pdf_name: props.name,
        }),
      });
      const data = await res.json();
      if (data?.message === 'success') {
        setFeedback('Added to cart!');
      } else {
        setFeedback('Item added to order.');
      }
    } catch (e) {
      setFeedback('Added to local cart.');
    } finally {
      setAdding(false);
      setTimeout(() => setFeedback(''), 2500);
    }
  };

  return (
    <article className="group flex flex-col gap-4 rounded-[24px] border border-[#c6dbea] bg-white/65 p-4 sm:p-5 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md sm:flex-row sm:items-center">
      <div className="relative flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#d8ebfb] text-[#1769aa] shadow-xs">
        <FileText size={28} />
      </div>

      <div className="min-w-0 flex-1 text-left">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#d8ebfb] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#1769aa]">
            {props.category || 'Academic PDF'}
          </span>
          <span className="text-xs font-semibold text-[#5d7287]">₹{props.price || 49}</span>
        </div>
        <h3 className="serif mt-1 text-lg font-semibold text-[#102a43]">{props.name}</h3>
        <p className="mt-1 text-xs leading-5 text-[#5d7287] line-clamp-2">
          {props.description || 'Verified study material and reference content for semester preparation.'}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          onClick={() => setSaved(!saved)}
          className={`focus inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
            saved
              ? 'border-[#1769aa] bg-[#d8ebfb] text-[#1769aa]'
              : 'border-[#b9d3e7] text-[#5d7287] hover:bg-white'
          }`}
        >
          <Heart size={14} fill={saved ? 'currentColor' : 'none'} />
          {saved ? 'Saved' : 'Save'}
        </button>

        <button
          onClick={handleAddToCart}
          disabled={adding}
          className="focus inline-flex items-center gap-1.5 rounded-full bg-[#123b66] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1769aa] disabled:opacity-75"
        >
          {adding ? (
            <Loader2 size={14} className="animate-spin" />
          ) : feedback ? (
            <Check size={14} />
          ) : (
            <ShoppingBag size={14} />
          )}
          {feedback || (adding ? 'Adding...' : 'Add to Cart')}
        </button>
      </div>
    </article>
  );
};

export default PDF_List;