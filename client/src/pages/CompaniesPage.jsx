import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, BadgeCheck, ArrowLeft } from 'lucide-react';
import { companyService } from '../services/companyService';

export default function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    companyService
      .getAll()
      .then(({ data }) => setCompanies(data.data))
      .catch(() => setError('Could not load companies. Please make sure the backend server is running.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="font-body min-h-screen bg-[#FAFAF9]">
      <div className="bg-indigo-950 py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-1.5 text-indigo-200 text-sm mb-4 hover:text-white transition-colors">
            <ArrowLeft size={16} /> Back home
          </Link>
          <h1 className="font-display text-2xl font-bold text-white mb-2">Verified companies</h1>
          <p className="text-indigo-200 text-sm">Browse companies hiring interns across Pakistan.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {loading && <p className="text-slate-400 text-sm">Loading companies...</p>}

        {!loading && error && (
          <div className="bg-amber-50 text-amber-700 text-sm px-4 py-3 rounded-lg">{error}</div>
        )}

        {!loading && !error && companies.length === 0 && (
          <div className="text-center py-16">
            <Building2 className="mx-auto text-slate-300 mb-3" size={40} />
            <p className="text-slate-500">No verified companies yet. Check back soon.</p>
          </div>
        )}

        {!loading && !error && companies.length > 0 && (
          <div className="grid md:grid-cols-3 gap-5">
            {companies.map((c) => (
              <div
                key={c._id}
                className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md hover:border-indigo-200 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  {c.logo ? (
                    <img src={c.logo} alt={c.companyName} className="w-10 h-10 rounded-lg object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 font-display font-bold flex items-center justify-center">
                      {c.companyName?.charAt(0) || '?'}
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <p className="font-semibold text-sm">{c.companyName}</p>
                    <BadgeCheck size={15} className="text-indigo-600" />
                  </div>
                </div>
                <p className="text-xs text-slate-400 mb-3">{c.industry || 'Industry not specified'}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-1">
                    <MapPin size={14} /> {c.address?.city || 'Pakistan'}
                  </span>
                  <span className="text-xs text-slate-400">{c.companySize || ''}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
