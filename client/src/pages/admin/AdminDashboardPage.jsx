import { useState, useEffect } from 'react';
import { Users, Building2, FileText, Briefcase, ShieldCheck, Power } from 'lucide-react';
import DashboardShell from '../../components/DashboardShell';
import { adminService } from '../../services/adminService';

const TABS = [
  { key: 'overview', label: 'Overview' },
  { key: 'verify', label: 'Verify Companies' },
  { key: 'users', label: 'Manage Users' },
];

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <Icon size={20} className="text-indigo-600 mb-3" />
      <p className="text-2xl font-display font-bold">{value ?? '—'}</p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </div>
  );
}

function OverviewTab() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    adminService.getAnalytics().then(({ data }) => setStats(data.data));
  }, []);

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
      <StatCard icon={Users} label="Total students" value={stats?.totalStudents} />
      <StatCard icon={Building2} label="Total companies" value={stats?.totalCompanies} />
      <StatCard icon={FileText} label="Total applications" value={stats?.totalApplications} />
      <StatCard icon={Briefcase} label="Active internships" value={stats?.activeInternships} />
      <StatCard icon={ShieldCheck} label="Pending verifications" value={stats?.pendingVerifications} />
    </div>
  );
}

function VerifyCompaniesTab() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    adminService.getPendingCompanies().then(({ data }) => setCompanies(data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleVerify = async (id) => {
    await adminService.verifyCompany(id);
    setCompanies(companies.filter((c) => c._id !== id));
  };

  if (loading) return <p className="text-slate-400 text-sm">Loading...</p>;
  if (companies.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="text-slate-500 text-sm">No companies awaiting verification.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {companies.map((c) => (
        <div key={c._id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="font-semibold text-sm">{c.companyName}</p>
            <p className="text-xs text-slate-400">{c.user?.email} · {c.industry || 'Industry not set'}</p>
          </div>
          <button
            onClick={() => handleVerify(c._id)}
            className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-1.5"
          >
            <ShieldCheck size={14} /> Verify
          </button>
        </div>
      ))}
    </div>
  );
}

function ManageUsersTab() {
  const [users, setUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    adminService
      .getUsers(roleFilter ? { role: roleFilter } : {})
      .then(({ data }) => setUsers(data.data))
      .finally(() => setLoading(false));
  };

  useEffect(load, [roleFilter]);

  const handleToggleStatus = async (user) => {
    await adminService.updateUserStatus(user._id, !user.isActive);
    setUsers(users.map((u) => (u._id === user._id ? { ...u, isActive: !u.isActive } : u)));
  };

  return (
    <div>
      <div className="flex gap-2 mb-4">
        {['', 'student', 'company', 'university', 'admin'].map((r) => (
          <button
            key={r}
            onClick={() => setRoleFilter(r)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full capitalize transition-colors ${
              roleFilter === r ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {r || 'All'}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-slate-400 text-sm">Loading users...</p>
      ) : (
        <div className="space-y-2">
          {users.map((u) => (
            <div key={u._id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="font-semibold text-sm">{u.name}</p>
                <p className="text-xs text-slate-400">{u.email} · <span className="capitalize">{u.role}</span></p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-medium px-3 py-1 rounded-full ${u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                  {u.isActive ? 'Active' : 'Deactivated'}
                </span>
                <button
                  onClick={() => handleToggleStatus(u)}
                  className="text-slate-400 hover:text-red-600 transition-colors"
                  title={u.isActive ? 'Deactivate' : 'Activate'}
                >
                  <Power size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <DashboardShell tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'overview' && <OverviewTab />}
      {activeTab === 'verify' && <VerifyCompaniesTab />}
      {activeTab === 'users' && <ManageUsersTab />}
    </DashboardShell>
  );
}
