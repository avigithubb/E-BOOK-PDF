import React, { useMemo, useState, useEffect } from 'react';
import { Check, FileText, Heart, Search, ShoppingBag, BookOpen, Headphones, Library, Loader2, Music2, Music4 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppLayout, Notice, PageIntro } from './AppLayout';
import { resources, ResourceItem } from './data';
import { useAuth } from '../components/AuthContext';
import { jwtDecode } from 'jwt-decode';
import { getCategoryImage, emptyShelfImg, emptyCartImg, userIconImg, examPaperImg } from './assets';

export function Field({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = true,
  accept,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  accept?: string;
}) {
  return (
    <label className="block text-sm font-semibold text-[#365a78]">
      {label}
      <input
        name={name}
        id={name}
        type={type}
        accept={accept}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="focus mt-2 w-full rounded-2xl border border-[#b9d3e7] bg-[#f9fcff] px-4 py-3.5 text-sm font-normal text-[#102a43] outline-none transition placeholder:text-[#8aa0b4] focus:border-[#1769aa] focus:ring-4 focus:ring-[#d8ebfb]"
      />
    </label>
  );
}

export function CollectionPage({
  title,
  eyebrow,
  copy,
  category,
  categoryCode,
  accent = 'bg-[#d8ebfb]',
}: {
  title: string;
  eyebrow: string;
  copy: string;
  category: string;
  categoryCode?: string;
  accent?: string;
}) {
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('epdf_saved_items');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [notice, setNotice] = useState('');
  const [apiItems, setApiItems] = useState<ResourceItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { token } = useAuth?.() || { token: null };
  const navigate = useNavigate();

  // Resolve category code mapping
  const code = categoryCode || (
    category.toLowerCase().includes('prev') ? 'prev-ppr' :
    category.toLowerCase().includes('sem') ? 'sem-ppr' :
    category.toLowerCase().includes('music') ? 'music-pdf' :
    'full-ebook'
  );

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetch('https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/get-pdfs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category: code }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (!isMounted) return;
        const list = Array.isArray(data?.message) ? data.message : [];
        if (list.length > 0) {
          const mapped: ResourceItem[] = list.map((item: any, idx: number) => ({
            id: item._id || item.id || `api-${idx}`,
            title: item.pdf_name,
            category: category,
            code: item.category || code,
            description: item.pdf_description || 'Student study resource and syllabus reference.',
            meta: `PDF · ₹${item.price || 49}`,
            price: Number(item.price) || 49,
            icon: code === 'music-pdf' ? Headphones : code === 'full-ebook' ? Library : code === 'sem-ppr' ? BookOpen : FileText,
            tone: accent,
            image: getCategoryImage(code),
            imageAlt: item.pdf_name,
          }));
          setApiItems(mapped);
        }
      })
      .catch((err) => {
        console.warn('Could not load live API items:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [code, category, accent]);

  const allItems = useMemo(() => {
    // Combine API items with curated mock resources for this category
    const defaultForCategory = resources.filter(
      (item) =>
        item.category.toLowerCase() === category.toLowerCase() ||
        item.code === code
    );
    
    // Deduplicate by title
    const seen = new Set<string>();
    const combined: ResourceItem[] = [];

    for (const it of [...apiItems, ...defaultForCategory]) {
      const lower = it.title.toLowerCase().trim();
      if (!seen.has(lower)) {
        seen.add(lower);
        combined.push(it);
      }
    }
    return combined;
  }, [apiItems, category, code]);

  const items = useMemo(() => {
    return allItems.filter(
      (item) =>
        !query ||
        `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase())
    );
  }, [allItems, query]);

  const act = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3000);
  };

  const handleToggleSave = (itemTitle: string) => {
    let nextSaved: string[];
    const isSaved = saved.includes(itemTitle);
    if (isSaved) {
      nextSaved = saved.filter((x) => x !== itemTitle);
      act('Removed from your saved reading shelf.');
    } else {
      nextSaved = [...saved, itemTitle];
      act('Saved to your reading room shelf.');
    }
    setSaved(nextSaved);
    try {
      localStorage.setItem('epdf_saved_items', JSON.stringify(nextSaved));
    } catch {}
  };

  const handleAddToCart = async (item: ResourceItem) => {
    if (!token) {
      act('Please log in to add items to your cart.');
      setTimeout(() => navigate('/login'), 1200);
      return;
    }

    try {
      const decoded: any = jwtDecode(token);
      const res = await fetch('https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/add-to-cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: item.id || 'prod-1',
          price: item.price || 49,
          quantity: 1,
          user_id: decoded.user_id,
          pdf_name: item.title,
        }),
      });
      const data = await res.json();
      if (data?.message === 'success') {
        act(`"${item.title}" added to cart!`);
      } else {
        act(`Added to your reading order.`);
      }
    } catch (e) {
      act(`Added "${item.title}" to study list.`);
    }
  };

  return (
    <AppLayout active="Categories">
      <PageIntro eyebrow={eyebrow} title={title} copy={copy} />
      <main className="py-10 sm:py-14">
        <div className="flex flex-col gap-4 border-b border-[#c6dbea] pb-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#365a78]">
              {items.length} resource{items.length === 1 ? '' : 's'} in this shelf
            </p>
            <p className="mt-1 text-xs text-[#68829b]">Curated for a focused study session</p>
          </div>
          <div className="relative w-full sm:max-w-xs">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7195b2]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search this shelf..."
              className="w-full rounded-full border border-[#b9d3e7] bg-white/65 py-3 pl-11 pr-4 text-sm outline-none focus:border-[#1769aa] focus:bg-white"
            />
          </div>
        </div>

        {loading && apiItems.length === 0 && (
          <div className="my-8 flex items-center justify-center gap-2 text-sm text-[#1769aa]">
            <Loader2 className="animate-spin" size={18} />
            <span>Loading shelf resources...</span>
          </div>
        )}

        <div className="mt-7 space-y-4">
          {items.map((item, i) => {
            const Icon = item.icon || FileText;
            const isSaved = saved.includes(item.title);
            return (
              <article
                key={item.id || item.title + i}
                className="group hover-lift flex flex-col gap-4 rounded-[24px] border border-[#c6dbea] bg-white/70 p-4 transition hover:bg-white hover:border-[#1769aa]/40 sm:flex-row sm:items-center sm:p-5"
              >
                <div
                  className={`relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl ${accent} shadow-sm`}
                >
                  <img
                    src={item.image || getCategoryImage(item.code || code)}
                    alt={item.imageAlt || item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.src = getCategoryImage(item.code || code);
                    }}
                  />
                  <div className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#1769aa] shadow-xs transition group-hover:scale-110">
                    <Icon size={13} strokeWidth={2} />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[.16em] text-[#1769aa]">
                      0{i + 1} · {item.meta}
                    </span>
                    {i === 0 && (
                      <span className="rounded-full bg-[#eaf1fb] px-2.5 py-0.5 text-[10px] font-bold text-[#9b6c1e] shadow-xs">
                        Recommended
                      </span>
                    )}
                  </div>
                  <h3 className="serif mt-1 text-xl font-semibold tracking-[-.03em] text-[#102a43] transition group-hover:text-[#1769aa]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#68829b]">{item.description}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => handleToggleSave(item.title)}
                    className={`btn-tactile focus inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold shadow-xs ${
                      isSaved
                        ? 'border-[#1769aa] bg-[#d8ebfb] text-[#1769aa] heart-pop'
                        : 'border-[#b9d3e7] text-[#365a78] hover:bg-white hover:border-[#1769aa]'
                    }`}
                  >
                    <Heart size={15} fill={isSaved ? 'currentColor' : 'none'} className={isSaved ? 'heart-pop' : ''} />
                    {isSaved ? 'Saved' : 'Save'}
                  </button>

                  <button
                    onClick={() => handleAddToCart(item)}
                    className="btn-tactile focus inline-flex items-center gap-2 rounded-full bg-[#123b66] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#1769aa]"
                  >
                    <ShoppingBag size={15} />
                    Add
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {!items.length && !loading && (
          <div className="mt-8 rounded-3xl border border-dashed border-[#b9d3e7] bg-white/45 px-6 py-12 text-center">
            <img
              src={emptyShelfImg}
              alt="An empty bookshelf"
              className="mx-auto h-28 w-40 object-contain opacity-80"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <h3 className="serif mt-4 text-2xl font-semibold text-[#102a43]">This shelf is quiet</h3>
            <p className="mt-2 text-sm text-[#68829b]">Try a different search term or browse another category.</p>
          </div>
        )}

        <div className="mt-8 flex items-center gap-4 rounded-[24px] border border-[#c6dbea] bg-[#eff8ff]/80 p-4">
          <img
            src={emptyCartImg}
            alt=""
            className="h-14 w-14 rounded-xl object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#1769aa]">
              Your reading list
            </p>
            <p className="mt-1 text-sm text-[#68829b]">
              {saved.length
                ? `${saved.length} resource${saved.length === 1 ? '' : 's'} saved for your next review session.`
                : 'Save any resource with the heart button and it will wait here for your study session.'}
            </p>
          </div>
        </div>

        {notice && <Notice text={notice} />}
      </main>
    </AppLayout>
  );
}

export function FormShell({
  children,
  title,
  copy,
  eyebrow = 'Your reading room',
}: {
  children: React.ReactNode;
  title: string;
  copy: string;
  eyebrow?: string;
}) {
  return (
    <AppLayout>
      <div className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#1769aa]">{eyebrow}</p>
          <h1 className="serif mt-3 text-4xl font-semibold leading-[1.05] tracking-[-.05em] sm:text-5xl lg:text-6xl text-[#102a43]">
            {title}
          </h1>
          <p className="mt-5 max-w-sm text-base leading-7 text-[#68829b]">{copy}</p>

          <div className="mt-8 flex items-center gap-4 rounded-[24px] border border-[#c6dbea] bg-white/70 p-4 shadow-xs transition hover:bg-white hover:border-[#1769aa]/40">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#d8ebfb] via-[#eaf1fb] to-[#d8ebfb] text-[#1769aa] shadow-xs border border-[#b9d3e7]">
              <Music2 size={26} className="animate-float text-[#1769aa]" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#1769aa] flex items-center gap-1.5">
                <span>Study Routine</span>
                <span className="text-[11px] font-normal text-[#e3a33e]">♪ ♫</span>
              </p>
              <p className="mt-1 text-sm leading-6 text-[#5d7287]">
                Keep your study resources close, organized, and easy to return to anytime.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[30px] border border-[#c6dbea] bg-white/70 p-6 shadow-[0_18px_40px_rgba(16,42,67,.06)] backdrop-blur-xs sm:p-9">
          {children}
        </div>
      </div>
    </AppLayout>
  );
}

export function Success({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 flex items-center gap-2 rounded-2xl bg-[#d8ebfb] px-4 py-3 text-sm font-semibold text-[#20547a] animate-in fade-in">
      <Check size={16} />
      {children}
    </div>
  );
}