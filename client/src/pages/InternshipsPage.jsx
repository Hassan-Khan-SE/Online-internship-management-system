import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Briefcase } from 'lucide-react';
import { internshipService, categoryService } from '../services/internshipService';

export default function InternshipsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [internships, setInternships] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });

  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [workMode, setWorkMode] = useState(searchParams.get('workMode') || '');

  const fetchInternships = useCallback(async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 9 };
      if (keyword) params.keyword = keyword;
      if (city) params.city = city;
      if (category) params.category = category;
      if (workMode) params.workMode = workMode;

      const { data } = await internshipService.getAll(params);
      setInternships(data.data);
      setPagination({ page: data.page, totalPages: data.totalPages, total: data.total });
    } catch (err) {
      setError('Could not load internships. Please make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyword, city, category, workMode]);

  useEffect(() => {
    categoryService.getAll().then(({ data }) => setCategories(data.data)).catch(() => {});
  }, []);

  useEffect(() => {
    fetchInternships(1);
  }, [fetchInternships]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({ keyword, city, category, workMode });
    fetchInternships(1);
  };

  return (
    <div className="font-body min-h-screen bg-[#FAFAF9]">
      {/* Header / search bar */}
      <div className="bg-indigo-950 py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-display text-2xl font-bold text-white mb-6">Browse internships</h1>
          <form onSubmit={handleSearch} className="bg-white rounded-xl p-2 flex flex-col md:flex-row gap-2">
            <div className="flex items-center gap-2 flex-1 px-3 py-2">
              <Search size={18} className="text-slate-400 shrink-0" />
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                type="text"
                placeholder="Job title or skill"
                className="w-full outline-none text-sm"
              />
            </div>
            <div className="flex items-center gap-2 px-3 py-2 border-t md:border-t-0 md:border-l border-slate-200">
              <MapPin size={18} className="text-slate-400 shrink-0" />
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                type="text"
                placeholder="City"
                className="w-28 outline-none text-sm"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2 border-t md:border-t-0 md:border-l border-slate-200 outline-none text-sm text-slate-600 bg-white"
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
            <select
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value)}
              className="px-3 py-2 border-t md:border-t-0 md:border-l border-slate-200 outline-none text-sm text-slate-600 bg-white"
            >
              <option value="">Any work mode</option>
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
              <option value="onsite">Onsite</option>
            </select>
            <button
              type="submit"
              className="bg-indigo-600 text-white font-semibold text-sm px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        {loading && <p className="text-slate-400 text-sm">Loading internships...</p>}

        {!loading && error && (
          <div className="bg-amber-50 text-amber-700 text-sm px-4 py-3 rounded-lg">{error}</div>
        )}

        {!loading && !error && internships.length === 0 && (
          <div className="text-center py-16">
            <Briefcase className="mx-auto text-slate-300 mb-3" size={40} />
            <p className="text-slate-500">No internships found. Try adjusting your filters.</p>
          </div>
        )}

        {!loading && !error && internships.length > 0 && (
          <>
            <p className="text-sm text-slate-500 mb-4">{pagination.total} internships found</p>
            <div className="grid md:grid-cols-3 gap-5">
              {internships.map((i) => (
                <Link
                  key={i._id}
                  to={`/internships/${i._id}`}
                  className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md hover:border-indigo-200 transition-all block"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 font-display font-bold flex items-center justify-center">
                      {i.company?.companyName?.charAt(0) || '?'}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{i.company?.companyName}</p>
                      <p className="text-xs text-slate-400 capitalize">
                        {i.location?.city || 'Remote'} · {i.workMode}
                      </p>
                    </div>
                  </div>
                  <p className="font-display font-bold text-slate-900 mb-1">{i.title}</p>
                  <p className="text-xs text-slate-400 mb-3">{i.category?.name}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">
                      {i.duration?.value} {i.duration?.unit}
                    </span>
                    <span className="font-semibold text-indigo-600">
                      {i.stipend?.isPaid ? `${i.stipend.currency} ${i.stipend.amount}/mo` : 'Unpaid'}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                {Array.from({ length: pagination.totalPages }, (_, idx) => idx + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => fetchInternships(p)}
                    className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                      p === pagination.page
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-indigo-300'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
