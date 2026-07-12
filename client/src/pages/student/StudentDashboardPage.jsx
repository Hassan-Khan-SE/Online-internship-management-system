import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Upload, FileText, ExternalLink, X, LogIn, LogOut, CheckCircle2, Award, Clock } from 'lucide-react';
import DashboardShell from '../../components/DashboardShell';
import { studentService } from '../../services/studentService';
import { applicationService } from '../../services/applicationService';
import { savedInternshipService } from '../../services/savedInternshipService';
import { taskService } from '../../services/taskService';
import { attendanceService } from '../../services/attendanceService';
import { certificateService } from '../../services/certificateService';

const TABS = [
  { key: 'profile', label: 'My Profile' },
  { key: 'applications', label: 'My Applications' },
  { key: 'workspace', label: 'My Internship' },
  { key: 'certificates', label: 'Certificates' },
  { key: 'saved', label: 'Saved Internships' },
];

const STATUS_STYLES = {
  applied: 'bg-slate-100 text-slate-600',
  shortlisted: 'bg-amber-100 text-amber-700',
  accepted: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-600',
  withdrawn: 'bg-slate-100 text-slate-400',
  completed: 'bg-indigo-100 text-indigo-700',
};

function ProfileTab() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [skillInput, setSkillInput] = useState('');
  const [eduForm, setEduForm] = useState({ degree: '', institution: '', fieldOfStudy: '', startYear: '', endYear: '' });

  useEffect(() => {
    studentService.getMyProfile().then(({ data }) => setProfile(data.data)).finally(() => setLoading(false));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const { data } = await studentService.updateMyProfile(profile);
      setProfile(data.data);
      setMessage('Profile updated successfully.');
    } catch (err) {
      setMessage(err.response?.data?.error || 'Could not update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setMessage('');
    try {
      await studentService.uploadResume(file);
      const { data } = await studentService.getMyProfile();
      setProfile(data.data);
      setMessage('Resume uploaded successfully.');
    } catch (err) {
      setMessage(err.response?.data?.error || 'Could not upload resume');
    }
  };

  const addEducation = () => {
    if (!eduForm.degree.trim() || !eduForm.institution.trim()) return;
    setProfile({
      ...profile,
      education: [
        ...(profile.education || []),
        {
          ...eduForm,
          startYear: eduForm.startYear ? Number(eduForm.startYear) : undefined,
          endYear: eduForm.endYear ? Number(eduForm.endYear) : undefined,
        },
      ],
    });
    setEduForm({ degree: '', institution: '', fieldOfStudy: '', startYear: '', endYear: '' });
  };

  const removeEducation = (index) => {
    setProfile({ ...profile, education: profile.education.filter((_, i) => i !== index) });
  };

  const addSkill = () => {
    if (!skillInput.trim()) return;
    setProfile({ ...profile, skills: [...(profile.skills || []), skillInput.trim()] });
    setSkillInput('');
  };

  const removeSkill = (skill) => {
    setProfile({ ...profile, skills: profile.skills.filter((s) => s !== skill) });
  };

  if (loading) return <p className="text-slate-400 text-sm">Loading profile...</p>;
  if (!profile) return <p className="text-slate-400 text-sm">Could not load profile.</p>;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-bold text-lg">Profile completion</h2>
        <span className="text-indigo-600 font-bold">{profile.profileCompletion || 0}%</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
        <div
          className="bg-indigo-600 h-2 rounded-full transition-all"
          style={{ width: `${profile.profileCompletion || 0}%` }}
        />
      </div>

      {message && <div className="bg-indigo-50 text-indigo-700 text-sm px-3 py-2 rounded-lg mb-4">{message}</div>}

      {/* Resume upload */}
      <div className="flex items-center justify-between border border-slate-200 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3">
          <FileText size={20} className="text-indigo-600" />
          <div>
            <p className="text-sm font-medium">Resume</p>
            <p className="text-xs text-slate-400">
              {profile.resume?.url ? 'Uploaded' : 'No resume uploaded yet'}
            </p>
          </div>
        </div>
        <label className="cursor-pointer bg-indigo-50 text-indigo-600 text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors flex items-center gap-1.5">
          <Upload size={14} />
          {profile.resume?.url ? 'Replace' : 'Upload'} PDF
          <input type="file" accept="application/pdf" onChange={handleResumeUpload} className="hidden" />
        </label>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">University</label>
            <input
              value={profile.universityName || ''}
              onChange={(e) => setProfile({ ...profile, universityName: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
              placeholder="e.g. FAST-NUCES"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">Phone</label>
            <input
              value={profile.phone || ''}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
              placeholder="03xx-xxxxxxx"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 mb-1 block">Bio</label>
          <textarea
            value={profile.bio || ''}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            rows={3}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            placeholder="Tell companies a bit about yourself..."
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 mb-1 block">Education</label>

          {(profile.education || []).length > 0 && (
            <div className="space-y-2 mb-3">
              {profile.education.map((edu, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between border border-slate-200 rounded-lg px-3 py-2"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {edu.degree}
                      {edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ''}
                    </p>
                    <p className="text-xs text-slate-400">
                      {edu.institution}
                      {(edu.startYear || edu.endYear) &&
                        ` · ${edu.startYear || ''}${edu.startYear || edu.endYear ? '–' : ''}${edu.endYear || 'present'}`}
                    </p>
                  </div>
                  <button type="button" onClick={() => removeEducation(i)}>
                    <X size={14} className="text-slate-400 hover:text-slate-600" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-2 mb-2">
            <input
              value={eduForm.degree}
              onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
              placeholder="Degree (e.g. BS Software Engineering)"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
            <input
              value={eduForm.institution}
              onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
              placeholder="Institution"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
            <input
              value={eduForm.fieldOfStudy}
              onChange={(e) => setEduForm({ ...eduForm, fieldOfStudy: e.target.value })}
              placeholder="Field of study (optional)"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
            <div className="flex gap-2">
              <input
                value={eduForm.startYear}
                onChange={(e) => setEduForm({ ...eduForm, startYear: e.target.value })}
                placeholder="Start year"
                type="number"
                className="w-1/2 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
              <input
                value={eduForm.endYear}
                onChange={(e) => setEduForm({ ...eduForm, endYear: e.target.value })}
                placeholder="End year"
                type="number"
                className="w-1/2 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={addEducation}
            className="bg-slate-100 text-sm font-medium px-4 py-2 rounded-lg"
          >
            Add education
          </button>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 mb-1 block">Skills</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {(profile.skills || []).map((s) => (
              <span key={s} className="bg-indigo-50 text-indigo-700 text-xs font-medium pl-3 pr-1.5 py-1 rounded-full flex items-center gap-1">
                {s}
                <button type="button" onClick={() => removeSkill(s)}>
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              placeholder="e.g. React"
              className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
            <button type="button" onClick={addSkill} className="bg-slate-100 text-sm font-medium px-4 rounded-lg">
              Add
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">GitHub</label>
            <input
              value={profile.portfolioLinks?.github || ''}
              onChange={(e) =>
                setProfile({ ...profile, portfolioLinks: { ...profile.portfolioLinks, github: e.target.value } })
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
              placeholder="https://github.com/..."
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">LinkedIn</label>
            <input
              value={profile.portfolioLinks?.linkedin || ''}
              onChange={(e) =>
                setProfile({ ...profile, portfolioLinks: { ...profile.portfolioLinks, linkedin: e.target.value } })
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
              placeholder="https://linkedin.com/in/..."
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-indigo-600 text-white font-semibold text-sm px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
          {message && <span className="text-sm text-indigo-700">{message}</span>}
        </div>
      </form>
    </div>
  );
}

function ApplicationsTab() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationService.getMyApplications().then(({ data }) => setApplications(data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-slate-400 text-sm">Loading applications...</p>;
  if (applications.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="text-slate-500 text-sm mb-3">You haven't applied to any internships yet.</p>
        <Link to="/internships" className="text-indigo-600 font-semibold text-sm hover:underline">
          Browse internships →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {applications.map((app) => (
        <div key={app._id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-sm">{app.internship?.title}</p>
            <p className="text-xs text-slate-400">{app.internship?.company?.companyName}</p>
          </div>
          <span className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${STATUS_STYLES[app.status] || 'bg-slate-100 text-slate-600'}`}>
            {app.status}
          </span>
        </div>
      ))}
    </div>
  );
}

function SavedTab() {
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    savedInternshipService.getMine().then(({ data }) => setSaved(data.data)).finally(() => setLoading(false));
  }, []);

  const handleUnsave = async (internshipId) => {
    await savedInternshipService.unsave(internshipId);
    setSaved(saved.filter((s) => s.internship?._id !== internshipId));
  };

  if (loading) return <p className="text-slate-400 text-sm">Loading saved internships...</p>;
  if (saved.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="text-slate-500 text-sm">No saved internships yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {saved.map((s) => (
        <div key={s._id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-sm">{s.internship?.title}</p>
            <p className="text-xs text-slate-400">{s.internship?.company?.companyName}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to={`/internships/${s.internship?._id}`} className="text-indigo-600 text-sm">
              <ExternalLink size={16} />
            </Link>
            <button onClick={() => handleUnsave(s.internship?._id)} className="text-slate-400 hover:text-red-500 text-xs">
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function TaskCard({ task, onSubmit }) {
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [open, setOpen] = useState(false);

  const statusColor = {
    pending: 'bg-slate-100 text-slate-600',
    submitted: 'bg-amber-100 text-amber-700',
    approved: 'bg-green-100 text-green-700',
    needs_revision: 'bg-red-100 text-red-600',
  }[task.status];

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await onSubmit(task._id, { text, files: [] });
      setOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="border border-slate-200 rounded-lg p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-sm">{task.title}</p>
          {task.dueDate && (
            <p className="text-xs text-slate-400">Due {new Date(task.dueDate).toLocaleDateString()}</p>
          )}
        </div>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${statusColor}`}>
          {task.status.replace('_', ' ')}
        </span>
      </div>
      {task.description && <p className="text-sm text-slate-600 mt-2">{task.description}</p>}
      {task.feedback && (
        <p className="text-xs text-slate-500 mt-2 bg-slate-50 rounded-lg p-2">
          <strong>Feedback:</strong> {task.feedback}
        </p>
      )}

      {(task.status === 'pending' || task.status === 'needs_revision') && (
        <div className="mt-3">
          {!open ? (
            <button onClick={() => setOpen(true)} className="text-indigo-600 text-sm font-medium hover:underline">
              Submit work
            </button>
          ) : (
            <div className="space-y-2">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
                placeholder="Describe what you completed..."
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
              <button
                onClick={handleSubmit}
                disabled={submitting || !text.trim()}
                className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-60"
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function InternshipWorkspace({ application }) {
  const [tasks, setTasks] = useState([]);
  const [todayRecord, setTodayRecord] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const load = () => {
    setLoading(true);
    Promise.all([
      taskService.getForApplication(application._id),
      attendanceService.getHistory(application._id),
    ])
      .then(([taskRes, attRes]) => {
        setTasks(taskRes.data.data);
        setHistory(attRes.data.data);
        const today = new Date().toDateString();
        setTodayRecord(attRes.data.data.find((r) => new Date(r.date).toDateString() === today) || null);
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, [application._id]);

  const handleCheckIn = async () => {
    setMessage('');
    try {
      await attendanceService.checkIn(application._id);
      load();
    } catch (err) {
      setMessage(err.response?.data?.error || 'Could not check in');
    }
  };

  const handleCheckOut = async () => {
    setMessage('');
    try {
      await attendanceService.checkOut(application._id);
      load();
    } catch (err) {
      setMessage(err.response?.data?.error || 'Could not check out');
    }
  };

  const handleTaskSubmit = async (taskId, data) => {
    await taskService.submit(taskId, data);
    load();
  };

  if (loading) return <p className="text-slate-400 text-sm">Loading workspace...</p>;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-bold">{application.internship?.title}</h3>
          <span className="text-xs text-slate-400">{application.internship?.company?.companyName}</span>
        </div>

        {message && <div className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-lg mb-3">{message}</div>}

        <div className="flex items-center gap-3">
          {!todayRecord?.checkIn ? (
            <button
              onClick={handleCheckIn}
              className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-1.5"
            >
              <LogIn size={14} /> Check In
            </button>
          ) : !todayRecord?.checkOut ? (
            <button
              onClick={handleCheckOut}
              className="bg-amber-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-amber-600 flex items-center gap-1.5"
            >
              <LogOut size={14} /> Check Out
            </button>
          ) : (
            <span className="text-sm text-green-600 flex items-center gap-1.5">
              <CheckCircle2 size={16} /> Attendance marked for today ({todayRecord.hoursWorked}h)
            </span>
          )}
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Clock size={12} /> {history.length} day{history.length !== 1 ? 's' : ''} recorded
          </span>
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-sm mb-3">Tasks</h4>
        {tasks.length === 0 ? (
          <p className="text-slate-400 text-sm">No tasks assigned yet.</p>
        ) : (
          <div className="space-y-3">
            {tasks.map((t) => (
              <TaskCard key={t._id} task={t} onSubmit={handleTaskSubmit} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function WorkspaceTab() {
  const [applications, setApplications] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationService.getMyApplications().then(({ data }) => {
      const active = data.data.filter((a) => a.status === 'accepted' || a.status === 'completed');
      setApplications(active);
      if (active.length === 1) setSelected(active[0]);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-slate-400 text-sm">Loading...</p>;

  if (applications.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="text-slate-500 text-sm">
          Your internship workspace (attendance + tasks) appears here once a company accepts your application.
        </p>
      </div>
    );
  }

  if (!selected) {
    return (
      <div className="space-y-3">
        {applications.map((app) => (
          <button
            key={app._id}
            onClick={() => setSelected(app)}
            className="w-full text-left bg-white border border-slate-200 rounded-xl p-4 hover:border-indigo-300 transition-colors"
          >
            <p className="font-semibold text-sm">{app.internship?.title}</p>
            <p className="text-xs text-slate-400">{app.internship?.company?.companyName}</p>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div>
      {applications.length > 1 && (
        <button onClick={() => setSelected(null)} className="text-xs text-indigo-600 mb-3 hover:underline">
          ← Back to internships
        </button>
      )}
      <InternshipWorkspace application={selected} />
    </div>
  );
}

function CertificatesTab() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    certificateService.getMine().then(({ data }) => setCertificates(data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-slate-400 text-sm">Loading certificates...</p>;
  if (certificates.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="text-slate-500 text-sm">
          Certificates appear here once a company marks your internship complete and issues one.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {certificates.map((c) => (
        <div key={c._id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
              <Award size={18} />
            </div>
            <div>
              <p className="font-semibold text-sm">{c.application?.internship?.title || 'Internship'}</p>
              <p className="text-xs text-slate-400">{c.company?.companyName} · {c.certificateNumber}</p>
            </div>
          </div>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-green-100 text-green-700 capitalize">
            {c.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function StudentDashboardPage() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <DashboardShell tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'profile' && <ProfileTab />}
      {activeTab === 'applications' && <ApplicationsTab />}
      {activeTab === 'workspace' && <WorkspaceTab />}
      {activeTab === 'certificates' && <CertificatesTab />}
      {activeTab === 'saved' && <SavedTab />}
    </DashboardShell>
  );
}
