'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import QuestionnaireCard from '@/components/questionnaires/QuestionnaireCard';
import LoginModal from '@/components/modals/LoginModal';
import PaymentModal from '@/components/modals/PaymentModal';
import { useSearchParams } from 'next/navigation';

export default function QuestionnairesPage() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get('category') || '';

  const { data: session, status } = useSession();
  const router = useRouter();

  const [questionnaires, setQuestionnaires] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [filterPaid, setFilterPaid] = useState({ free: true, paid: true });

  const [showLogin, setShowLogin] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [toPaySlug, setToPaySlug] = useState('');
  const [toPayTitle, setToPayTitle] = useState('');

  const pageSize = 6;
  const totalPages = Math.ceil(total / pageSize);

  // Load categories
  useEffect(() => {
    fetch('/api/admin/categories')
      .then((res) => res.json())
      .then((j) => setCategories(j.data || []))
      .catch(console.error);
  }, []);

  // Filter by initial slug
  useEffect(() => {
    if (categories.length > 0 && categorySlug) {
      const cat = categories.find(c => c.slug === categorySlug);
      if (cat) {
        setSelectedCategories([cat.id]);
        setPage(1);
      }
    }
  }, [categories, categorySlug]);

  // Load questionnaires
  useEffect(() => {
    const params = new URLSearchParams();
    params.set('page', page);
    params.set('search', search);
    if (selectedCategories.length) params.set('categoryIds', selectedCategories.join(','));
    const paidFlags = [];
    if (filterPaid.free) paidFlags.push('free');
    if (filterPaid.paid) paidFlags.push('paid');
    if (paidFlags.length && paidFlags.length < 2) params.set('paid', paidFlags[0]);

    fetch(`/api/public/questionnaires?${params.toString()}`)
      .then((res) => res.json())
      .then(({ data, total }) => {
        setQuestionnaires(data || []);
        setTotal(total || 0);
      });
  }, [search, page, selectedCategories, filterPaid]);

  const toggleCategory = (id) => {
    setPage(1);
    setSelectedCategories(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };
  const togglePaid = (type) => { setPage(1); setFilterPaid(prev => ({ ...prev, [type]: !prev[type] })); };

  const handleClick = (q) => {
    if (status === 'loading') return;
    if (!session) {
      localStorage.setItem('redirect_after_login', `/questionnaires/${q.slug}`);
      setShowLogin(true);
      return;
    }
    if (q.isPaid) {
      setToPaySlug(q.slug);
      setToPayTitle(q.title);
      setShowPayment(true);
      return;
    }
    router.push(`/questionnaires/${q.slug}`);
  };

  const handlePay = () => {
    setShowPayment(false);
    router.push(`/questionnaires/${toPaySlug}/pay`);
  };

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">لیست پرسشنامه‌ها</h1>


      {/* جستجو */}
      <input
        type="text"
        placeholder="جستجوی عنوان..."
        className="border p-2 rounded w-full"
        value={search}
        onChange={(e) => {
          setPage(1);
          setSearch(e.target.value);
        }}
      />

      {/* فیلترها */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* دسته‌بندی */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center space-x-1">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.id)}
                onChange={() => toggleCategory(cat.id)}
              />
              <span>{cat.name}</span>
            </label>
          ))}
        </div>
        {/* پولی/رایگان */}
        <div className="flex items-center gap-4">
          <label className="flex items-center space-x-1">
            <input
              type="checkbox"
              checked={filterPaid.free}
              onChange={() => togglePaid('free')}
            />
            <span>رایگان</span>
          </label>
          <label className="flex items-center space-x-1">
            <input
              type="checkbox"
              checked={filterPaid.paid}
              onChange={() => togglePaid('paid')}
            />
            <span>پولی</span>
          </label>
        </div>
      </div>

      {/* لیست کارت‌ها */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {questionnaires.map(q => (
          <QuestionnaireCard key={q.slug} questionnaire={q} onClick={() => handleClick(q)} />
        ))}
      </div>

      {/* صفحه‌بندی */}
      <div className="flex justify-center space-x-2">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`px-4 py-2 border rounded ${page === i + 1 ? 'bg-blue-600 text-white' : ''
              }`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      {showPayment && (
        <PaymentModal title={toPayTitle} onCancel={() => setShowPayment(false)} onPay={handlePay} />
      )}
    </div>
  );
}
