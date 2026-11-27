import React, { useState, useEffect } from 'react';
import { ShoppingBag, ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppLayout, PageIntro } from '../../_shared/AppLayout';
import { useAuth } from '../AuthContext';
import CartItem from './CartItem';
import { emptyCartImg } from '../../_shared/assets';

export function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth?.() || { token: null };
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    fetch('https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/get-cart', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        const parsed = data.message;
        if (parsed === 'Failure') {
          navigate('/login');
          return;
        }
        if (Array.isArray(parsed)) {
          setCartItems(parsed);
        } else {
          setCartItems([]);
        }
      })
      .catch(() => {
        setCartItems([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token, navigate]);

  const totalPrice = cartItems.reduce((acc, item) => acc + (Number(item.price) || 0), 0);

  return (
    <AppLayout>
      <PageIntro
        eyebrow="Study Checkout"
        title="Your selected reading materials."
        copy="Review your chosen exam papers, lecture notes, or e-books before completing checkout for lifetime download access."
      />
      <main className="py-10 sm:py-14">
        {loading ? (
          <div className="py-16 text-center text-sm font-semibold text-[#1769aa]">
            Loading your reading list...
          </div>
        ) : cartItems.length > 0 ? (
          <div className="grid gap-8 lg:grid-cols-[1.3fr_.7fr]">
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <CartItem
                  key={item._id || item.id || index}
                  pdf_name={item.pdf_name}
                  quantity={item.quantity}
                  category={item.category}
                  price={item.price}
                />
              ))}
            </div>

            <aside className="h-fit rounded-[30px] border border-[#c6dbea] bg-white/75 p-6 shadow-[0_18px_40px_rgba(16,42,67,.06)] space-y-5">
              <h3 className="serif text-2xl font-semibold text-[#102a43]">Order Summary</h3>

              <div className="space-y-3 text-sm text-[#5d7287] border-b border-[#c6dbea] pb-4">
                <div className="flex justify-between">
                  <span>Total Items</span>
                  <span className="font-bold text-[#102a43]">{cartItems.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Access Type</span>
                  <span className="font-semibold text-emerald-700">Lifetime PDF</span>
                </div>
                <div className="flex justify-between">
                  <span>Student Discount</span>
                  <span className="font-semibold text-[#1769aa]">Applied</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-2">
                <span className="text-base font-semibold text-[#102a43]">Subtotal</span>
                <span className="serif text-3xl font-bold text-[#102a43]">₹{totalPrice}</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#5d7287]">
                <ShieldCheck size={16} className="text-[#1769aa]" />
                <span>Instant download link issued upon successful payment.</span>
              </div>

              <Link
                to="/categories"
                className="block text-center text-xs font-bold text-[#1769aa] hover:underline pt-2"
              >
                + Add more study resources
              </Link>
            </aside>
          </div>
        ) : (
          <div className="rounded-[30px] border border-dashed border-[#b9d3e7] bg-white/50 p-10 sm:p-16 text-center max-w-xl mx-auto">
            <img
              src={emptyCartImg}
              alt="Empty cart"
              className="mx-auto h-32 w-32 object-contain opacity-80"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <h3 className="serif mt-6 text-2xl font-semibold text-[#102a43]">
              Your reading list is empty
            </h3>
            <p className="mt-2 text-sm text-[#5d7287]">
              Explore our organized shelves for previous year papers, semester notes, and books.
            </p>
            <Link
              to="/categories"
              className="focus mt-6 inline-flex items-center gap-2 rounded-full bg-[#183b3b] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1769aa]"
            >
              <BookOpen size={16} /> Browse Library Shelves <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </main>
    </AppLayout>
  );
}

export default Cart;