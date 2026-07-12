import { useState, useEffect } from 'react';
import { Plus, Users, Trash2, ClipboardList, Award } from 'lucide-react';
import DashboardShell from '../../components/DashboardShell';
import { internshipService, categoryService } from '../../services/internshipService';
import { applicationService } from '../../services/applicationService';
import { taskService } from '../../services/taskService';
import { certificateService } from '../../services/certificateService';

const TABS = [
  { key: 'listings', label: 'My Internships' },
  { key: 'post', label: 'Post New' },
];

const STATUS_STYLES = {
  applied: 'bg-slate-100 text-slate-600',
  shortlisted: 'bg-amber-100 text-amber-700',
  accepted: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-600',
  withdrawn: 'bg-slate-100 text-slate-400',
  completed: 'bg-indigo-100 text-indigo-700',
};

function PostInternshipTab({ onCreated }) {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    workMode: 'onsite',
    city: '',
    durationValue: 3,
    durationUnit: 'months',
    isPaid: false,
    amount: '',
    openings: 1,
    applicationDeadline: '',
    requiredSkills: '',
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    categoryService.getAll().then(({ data }) => setCategories(data.data)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await internshipService.create({
        title: form.title,
        category: form.category,
        description: form.description,
        workMode: form.workMode,
        location: { city: form.city },
        duration: { value: Number(form.durationValue), unit: form.durationUnit },
        stipend: { isPaid: form.isPaid, amount: form.isPaid ? Number(form.amount) : 0 },
        openings: Number(form.openings),
        applicationDeadline: form.applicationDeadline,
        requiredSkills: form.requiredSkills.split(',').map((s) => s.trim()).filter(Boolean),
      });
      setMessage('Internship posted successfully!');
      setForm({ ...form, title: '', description: '', requiredSkills: '' });
      onCreated?.();
    } catch (err) {
      setMessage(err.response?.data?.error || 'Could not post internship');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <h2 className="font-display font-bold text-lg mb-4">Post a new internship</h2>
      {message && <div className="bg-indigo-50 text-indigo-700 text-sm px-3 py-2 rounded-lg mb-4">{message}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-slate-700 mb-1 block">Title</label>
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            placeholder="e.g. MERN Stack Developer Intern"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">Category</label>
            <select
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">Work mode</label>
            <select
              value={form.workMode}
              onChange={(e) => setForm({ ...form, workMode: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            >
              <option value="onsite">Onsite</option>
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 mb-1 block">Description</label>
          <textarea
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={4}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            placeholder="Describe the role and responsibilities..."
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 mb-1 block">Required skills (comma-separated)</label>
          <input
            value={form.requiredSkills}
            onChange={(e) => setForm({ ...form, requiredSkills: e.target.value })}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            placeholder="React, Node.js, MongoDB"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">City</label>
            <input
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
              placeholder="e.g. Lahore"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">Duration</label>
            <div className="flex gap-2">
              <input
                type="number"
                min="1"
                value={form.durationValue}
                onChange={(e) => setForm({ ...form, durationValue: e.target.value })}
                className="w-16 border border-slate-300 rounded-lg px-2 py-2 text-sm outline-none focus:border-indigo-500"
              />
              <select
                value={form.durationUnit}
                onChange={(e) => setForm({ ...form, durationUnit: e.target.value })}
                className="flex-1 border border-slate-300 rounded-lg px-2 py-2 text-sm outline-none focus:border-indigo-500"
              >
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">Openings</label>
            <input
              type="number"
              min="1"
              value={form.openings}
              onChange={(e) => setForm({ ...form, openings: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 items-end">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.isPaid}
              onChange={(e) => setForm({ ...form, isPaid: e.target.checked })}
            />
            Paid internship
          </label>
          {form.isPaid && (
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">Monthly stipend (PKR)</label>
              <input
                type="number"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                placeholder="25000"
              />
            </div>
          )}
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">Application deadline</label>
            <input
              type="date"
              required
              value={form.applicationDeadline}
              onChange={(e) => setForm({ ...form, applicationDeadline: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-indigo-600 text-white font-semibold text-sm px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-60 flex items-center gap-1.5"
        >
          <Plus size={16} />
          {saving ? 'Posting...' : 'Post Internship'}
        </button>
      </form>
    </div>
  );
}

function AssignTaskForm({ applicationId, onDone }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAssign = async () => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      await taskService.create({ applicationId, title, description, dueDate: dueDate || undefined });
      setTitle('');
      setDescription('');
      setDueDate('');
      onDone?.();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-slate-50 rounded-lg p-3 mt-2 space-y-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-indigo-500"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Task description"
        rows={2}
        className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-indigo-500"
      />
      <div className="flex items-center gap-2">
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-indigo-500"
        />
        <button
          onClick={handleAssign}
          disabled={saving || !title.trim()}
          className="bg-indigo-600 text-white text-sm font-medium px-4 py-1.5 rounded-lg hover:bg-indigo-700 disabled:opacity-60"
        >
          {saving ? 'Assigning...' : 'Assign Task'}
        </button>
      </div>
    </div>
  );
}

function ApplicantsPanel({ internshipId, onClose }) {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationService
      .getApplicantsForInternship(internshipId)
      .then(({ data }) => setApplicants(data.data))
      .finally(() => setLoading(false));
  }, [internshipId]);

  const handleStatusChange = async (appId, status) => {
    await applicationService.updateStatus(appId, status);
    setApplicants(applicants.map((a) => (a._id === appId ? { ...a, status } : a)));
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 mt-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold">Applicants</h3>
        <button onClick={onClose} className="text-xs text-slate-400 hover:text-slate-600">Close</button>
      </div>

      {loading && <p className="text-slate-400 text-sm">Loading applicants...</p>}
      {!loading && applicants.length === 0 && <p className="text-slate-400 text-sm">No applicants yet.</p>}

      <div className="space-y-3">
        {applicants.map((app) => (
          <ApplicantRow key={app._id} app={app} onStatusChange={handleStatusChange} />
        ))}
      </div>
    </div>
  );
}

function ApplicantRow({ app, onStatusChange }) {
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [certIssued, setCertIssued] = useState(false);
  const [issuing, setIssuing] = useState(false);

  const handleIssueCertificate = async () => {
    setIssuing(true);
    try {
      await certificateService.issue(app._id);
      setCertIssued(true);
    } finally {
      setIssuing(false);
    }
  };

  return (
    <div className="border border-slate-200 rounded-lg p-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="font-semibold text-sm">{app.student?.user?.name}</p>
          <p className="text-xs text-slate-400">{app.student?.user?.email}</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${STATUS_STYLES[app.status] || 'bg-slate-100 text-slate-600'}`}>
            {app.status}
          </span>
          <select
            value=""
            onChange={(e) => e.target.value && onStatusChange(app._id, e.target.value)}
            className="text-xs border border-slate-300 rounded-lg px-2 py-1 outline-none"
          >
            <option value="">Change status</option>
            <option value="shortlisted">Shortlist</option>
            <option value="accepted">Accept</option>
            <option value="rejected">Reject</option>
            <option value="completed">Mark completed</option>
          </select>

          {app.status === 'accepted' && (
            <button
              onClick={() => setShowTaskForm(!showTaskForm)}
              className="text-indigo-600 text-xs font-medium flex items-center gap-1 hover:underline"
            >
              <ClipboardList size={13} /> Assign task
            </button>
          )}

          {app.status === 'completed' && (
            <button
              onClick={handleIssueCertificate}
              disabled={issuing || certIssued}
              className="text-amber-600 text-xs font-medium flex items-center gap-1 hover:underline disabled:opacity-60"
            >
              <Award size={13} /> {certIssued ? 'Certificate issued' : issuing ? 'Issuing...' : 'Issue certificate'}
            </button>
          )}
        </div>
      </div>

      {showTaskForm && (
        <AssignTaskForm applicationId={app._id} onDone={() => setShowTaskForm(false)} />
      )}
    </div>
  );
}

function ListingsTab() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewingApplicantsFor, setViewingApplicantsFor] = useState(null);

  const load = () => {
    setLoading(true);
    internshipService.getMine().then(({ data }) => setInternships(data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this internship listing?')) return;
    await internshipService.remove(id);
    setInternships(internships.filter((i) => i._id !== id));
  };

  if (loading) return <p className="text-slate-400 text-sm">Loading your internships...</p>;

  if (internships.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="text-slate-500 text-sm">You haven't posted any internships yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {internships.map((i) => (
        <div key={i._id}>
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <p className="font-semibold text-sm">{i.title}</p>
              <p className="text-xs text-slate-400 capitalize">
                {i.category?.name} · {i.workMode} · {i.applicantsCount} applicant{i.applicantsCount !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-green-100 text-green-700 capitalize">
                {i.status}
              </span>
              <button
                onClick={() => setViewingApplicantsFor(viewingApplicantsFor === i._id ? null : i._id)}
                className="text-indigo-600 text-sm font-medium flex items-center gap-1 hover:underline"
              >
                <Users size={14} /> Applicants
              </button>
              <button onClick={() => handleDelete(i._id)} className="text-slate-400 hover:text-red-500">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          {viewingApplicantsFor === i._id && (
            <ApplicantsPanel internshipId={i._id} onClose={() => setViewingApplicantsFor(null)} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function CompanyDashboardPage() {
  const [activeTab, setActiveTab] = useState('listings');

  return (
    <DashboardShell tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'listings' && <ListingsTab />}
      {activeTab === 'post' && <PostInternshipTab onCreated={() => setActiveTab('listings')} />}
    </DashboardShell>
  );
}
