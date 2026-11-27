import React, { useState, useEffect } from 'react';
import { BookOpen, ArrowRight, Library, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppLayout, PageIntro } from '../../_shared/AppLayout';
import { useAuth } from '../AuthContext';
import OwnedPdf from './OwnedPdf';
import { emptyShelfImg } from '../../_shared/assets';

export function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { token } = useAuth?.() || { token: null };
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    fetch('https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/get-orders', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.message)) {
          setOrders(data.message);
        } else {
          setOrders([]);
        }
      })
      .catch(() => {
        setOrders([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token, navigate]);

  const filteredOrders = orders.filter((item) =>
    !search || (item.pdf_name && item.pdf_name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <AppLayout>
      <PageIntro
        eyebrow="My Personal Shelf"
        title="Your library of owned PDF documents."
        copy="Access and download your purchased examination papers, subject notes, and textbooks anytime for offline preparation."
      />
      <main className="py-10 sm:py-14">
        {loading ? (
          <div className="py-16 text-center text-sm font-semibold text-[#1769aa]">
            Loading your personal shelf...
          </div>
        ) : orders.length > 0 ? (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#c6dbea] pb-4">
              <div>
                <p className="text-sm font-semibold text-[#102a43]">
                  {orders.length} Document{orders.length === 1 ? '' : 's'} in your library
                </p>
                <p className="text-xs text-[#5d7287]">Available for unlimited lifetime downloads</p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7195b2]" />
                <input
                  type="text"
                  placeholder="Filter your PDFs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-full border border-[#b9d3e7] bg-white/70 py-2.5 pl-10 pr-4 text-xs outline-none focus:border-[#1769aa] focus:bg-white"
                />
              </div>
            </div>

            <div className="space-y-3">
              {filteredOrders.map((item, index) => (
                <OwnedPdf
                  key={item._id || item.id || index}
                  pdf={item.pdf_url}
                  pdf_name={item.pdf_name}
                  category={item.category}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-xl mx-auto rounded-[30px] border border-dashed border-[#b9d3e7] bg-white/50 p-10 sm:p-16 text-center">
            <img
              src={emptyShelfImg}
              alt="Empty shelf"
              className="mx-auto h-32 w-44 object-contain opacity-80"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <h3 className="serif mt-6 text-2xl font-semibold text-[#102a43]">
              No documents in your shelf yet
            </h3>
            <p className="mt-2 text-sm text-[#5d7287]">
              Browse our course collection and add previous year papers or notes to start studying.
            </p>
            <Link
              to="/categories"
              className="focus mt-6 inline-flex items-center gap-2 rounded-full bg-[#183b3b] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1769aa]"
            >
              <Library size={16} /> Explore Catalog <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </main>
    </AppLayout>
  );
}

export default MyOrders;