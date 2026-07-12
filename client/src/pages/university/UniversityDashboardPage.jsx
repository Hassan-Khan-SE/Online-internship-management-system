import { useState, useEffect } from 'react';
import { FileCheck, TrendingUp } from 'lucide-react';
import DashboardShell from '../../components/DashboardShell';
import { universityService } from '../../services/universityService';

const TABS = [
  { key: 'students', label: 'My Students' },
  { key: 'approvals', label: 'Internship Approvals' },
  { key: 'analytics', label: 'Analytics' },
];

function StudentsTab() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    universityService.getMyStudents().then(({ data }) => setStudents(data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-slate-400 text-sm">Loading students...</p>;
  if (students.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="text-slate-500 text-sm">
          No students are linked to your university account yet. Students select their university when completing their profile.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {students.map((s) => (
        <div key={s._id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 font-display font-bold flex items-center justify-center">
              {s.user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-sm">{s.user?.name}</p>
              <p className="text-xs text-slate-400">{s.user?.email}</p>
            </div>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Profile: {s.profileCompletion || 0}% complete
          </span>
        </div>
      ))}
    </div>
  );
}

function ApprovalsTab() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    universityService.getPendingInternships().then(({ data }) => setInternships(data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleApprove = async (id) => {
    await universityService.approveInternship(id);
    setInternships(internships.filter((i) => i._id !== id));
  };

  if (loading) return <p className="text-slate-400 text-sm">Loading...</p>;
  if (internships.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="text-slate-500 text-sm">No internships pending approval.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {internships.map((i) => (
        <div key={i._id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="font-semibold text-sm">{i.title}</p>
            <p className="text-xs text-slate-400">{i.company?.companyName} · {i.category?.name}</p>
          </div>
          <button
            onClick={() => handleApprove(i._id)}
            className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-1.5"
          >
            <FileCheck size={14} /> Approve
          </button>
        </div>
      ))}
    </div>
  );
}

function AnalyticsTab() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    universityService.getAnalytics().then(({ data }) => setStats(data.data));
  }, []);

  const cards = [
    { label: 'Total students', value: stats?.totalStudents },
    { label: 'Total applications', value: stats?.totalApplications },
    { label: 'Active internships', value: stats?.activeInternships },
    { label: 'Completed internships', value: stats?.completedInternships },
  ];

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {cards.map((c) => (
        <div key={c.label} className="bg-white border border-slate-200 rounded-xl p-5">
          <TrendingUp size={20} className="text-indigo-600 mb-3" />
          <p className="text-2xl font-display font-bold">{c.value ?? '—'}</p>
          <p className="text-sm text-slate-500 mt-1">{c.label}</p>
        </div>
      ))}
    </div>
  );
}

export default function UniversityDashboardPage() {
  const [activeTab, setActiveTab] = useState('students');

  return (
    <DashboardShell tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'students' && <StudentsTab />}
      {activeTab === 'approvals' && <ApprovalsTab />}
      {activeTab === 'analytics' && <AnalyticsTab />}
    </DashboardShell>
  );
}
