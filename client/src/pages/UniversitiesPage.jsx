import { Link } from 'react-router-dom';
import { ArrowLeft, GraduationCap, ClipboardCheck, LineChart, ShieldCheck } from 'lucide-react';

const benefits = [
  {
    icon: ClipboardCheck,
    title: 'Approve internships',
    desc: 'Review and approve internship placements before your students accept them, so every opportunity meets your standards.',
  },
  {
    icon: LineChart,
    title: 'Track performance',
    desc: 'Monitor attendance, task completion, and outcomes for every student through one dashboard.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified certificates',
    desc: 'Every completed internship generates a verifiable certificate your students can add to their transcript or LinkedIn.',
  },
];

export default function UniversitiesPage() {
  return (
    <div className="font-body min-h-screen bg-[#FAFAF9]">
      <div className="bg-indigo-950 py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-1.5 text-indigo-200 text-sm mb-4 hover:text-white transition-colors">
            <ArrowLeft size={16} /> Back home
          </Link>
          <h1 className="font-display text-2xl font-bold text-white mb-2">For universities</h1>
          <p className="text-indigo-200 text-sm max-w-xl">
            Partner with OIMS to give your students access to verified internships, and get full visibility into
            their placements — from application to certification.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {benefits.map((b) => (
            <div key={b.title} className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                <b.icon size={20} />
              </div>
              <p className="font-display font-bold text-slate-900 mb-1.5">{b.title}</p>
              <p className="text-sm text-slate-500 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-indigo-950 rounded-2xl p-10 text-center">
          <GraduationCap className="mx-auto text-indigo-300 mb-4" size={32} />
          <h2 className="font-display text-xl font-bold text-white mb-2">
            Is your university already registered on OIMS?
          </h2>
          <p className="text-indigo-200 text-sm mb-6 max-w-lg mx-auto">
            University coordinators can sign up for an account to start approving internships and tracking
            students right away.
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-indigo-950 font-semibold text-sm px-6 py-2.5 rounded-lg hover:bg-indigo-100 transition-colors"
          >
            Register your university
          </Link>
        </div>
      </div>
    </div>
  );
}
