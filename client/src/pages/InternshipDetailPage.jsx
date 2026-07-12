import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Clock, Wallet, Users, CheckCircle2, ArrowLeft } from 'lucide-react';
import { internshipService } from '../services/internshipService';
import { applicationService } from '../services/applicationService';
import { useAuth } from '../context/AuthContext';

export default function InternshipDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [applyError, setApplyError] = useState('');
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    internshipService
      .getById(id)
      .then(({ data }) => setInternship(data.data))
      .catch(() => setInternship(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setApplying(true);
    setApplyError('');
    try {
      await applicationService.apply(id, coverLetter);
      setApplied(true);
    } catch (err) {
      setApplyError(err.response?.data?.error || 'Could not submit application');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 text-sm">Loading...</div>;
  }

  if (!internship) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3">
        <p className="text-slate-500">Internship not found.</p>
        <Link to="/internships" className="text-indigo-600 text-sm font-medium">Back to internships</Link>
      </div>
    );
  }

  return (
    <div className="font-body min-h-screen bg-[#FAFAF9] py-10 px-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/internships" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600 mb-6">
          <ArrowLeft size={16} /> Back to internships
        </Link>

        <div className="bg-white border border-slate-200 rounded-xl p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-lg bg-amber-100 text-amber-700 font-display font-bold text-xl flex items-center justify-center">
                {internship.company?.companyName?.charAt(0) || '?'}
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold">{internship.title}</h1>
                <p className="text-slate-500 text-sm mt-0.5">{internship.company?.companyName}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin size={16} className="text-indigo-500" />
              <span className="capitalize">{internship.location?.city || 'Remote'} · {internship.workMode}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Clock size={16} className="text-indigo-500" />
              <span>{internship.duration?.value} {internship.duration?.unit}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Wallet size={16} className="text-indigo-500" />
              <span>{internship.stipend?.isPaid ? `${internship.stipend.currency} ${internship.stipend.amount}/mo` : 'Unpaid'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Users size={16} className="text-indigo-500" />
              <span>{internship.openings} opening{internship.openings > 1 ? 's' : ''}</span>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="font-display font-bold mb-2">About this internship</h2>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">{internship.description}</p>
          </div>

          {internship.requiredSkills?.length > 0 && (
            <div className="mb-6">
              <h2 className="font-display font-bold mb-2">Required skills</h2>
              <div className="flex flex-wrap gap-2">
                {internship.requiredSkills.map((s) => (
                  <span key={s} className="bg-indigo-50 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          <p className="text-xs text-slate-400">
            Application deadline: {new Date(internship.applicationDeadline).toLocaleDateString()}
          </p>
        </div>

        {/* Apply box */}
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          {applied ? (
            <div className="flex items-center gap-2 text-green-600 font-medium text-sm">
              <CheckCircle2 size={18} />
              Application submitted successfully!
            </div>
          ) : user?.role === 'student' ? (
            <>
              <h2 className="font-display font-bold mb-3">Apply to this internship</h2>
              {applyError && (
                <div className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-lg mb-3">{applyError}</div>
              )}
              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={4}
                placeholder="Write a short cover letter (optional)..."
                className="w-full border border-slate-300 rounded-lg p-3 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 mb-3"
              />
              <button
                onClick={handleApply}
                disabled={applying}
                className="bg-indigo-600 text-white font-semibold text-sm px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-60"
              >
                {applying ? 'Submitting...' : 'Submit Application'}
              </button>
              <p className="text-xs text-slate-400 mt-2">
                Make sure you've uploaded your resume in your profile before applying.
              </p>
            </>
          ) : !user ? (
            <div className="text-center">
              <p className="text-slate-600 text-sm mb-3">Log in as a student to apply to this internship.</p>
              <Link to="/login" className="text-indigo-600 font-semibold text-sm hover:underline">
                Log in to apply →
              </Link>
            </div>
          ) : (
            <p className="text-slate-500 text-sm">Only student accounts can apply to internships.</p>
          )}
        </div>
      </div>
    </div>
  );
}
