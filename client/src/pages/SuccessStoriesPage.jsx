import { Link } from 'react-router-dom';
import { ArrowLeft, Quote } from 'lucide-react';

const stories = [
  {
    name: 'Ayesha Noor',
    role: 'MERN Stack Developer Intern → Junior Developer',
    company: 'Systems Limited',
    quote: 'This internship got me my first job within 3 months. The task tracking kept me accountable and the certificate helped a lot in interviews.',
    initial: 'A',
  },
  {
    name: 'Hamza Tariq',
    role: 'Growth Marketing Intern',
    company: 'Airlift Technologies',
    quote: 'I applied to five internships with one profile and heard back from three in the same week. The whole process felt much faster than emailing resumes around.',
    initial: 'H',
  },
  {
    name: 'Zara Iqbal',
    role: 'Product Design Intern → Full-time Designer',
    company: 'NayaPay',
    quote: 'My university approved the internship in a day, and having attendance and tasks tracked automatically meant less paperwork for everyone.',
    initial: 'Z',
  },
  {
    name: 'Bilal Ahmed',
    role: 'Data Science Intern',
    company: 'Systems Limited',
    quote: 'The verified certificate at the end made a real difference on my LinkedIn profile — recruiters could actually confirm it was genuine.',
    initial: 'B',
  },
];

export default function SuccessStoriesPage() {
  return (
    <div className="font-body min-h-screen bg-[#FAFAF9]">
      <div className="bg-indigo-950 py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-1.5 text-indigo-200 text-sm mb-4 hover:text-white transition-colors">
            <ArrowLeft size={16} /> Back home
          </Link>
          <h1 className="font-display text-2xl font-bold text-white mb-2">Success stories</h1>
          <p className="text-indigo-200 text-sm">Real outcomes from students who found their first internship through OIMS.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          {stories.map((s) => (
            <div key={s.name} className="bg-white border border-slate-200 rounded-xl p-6">
              <Quote className="text-indigo-200 mb-3" size={26} />
              <p className="text-slate-700 text-sm leading-relaxed mb-5">&ldquo;{s.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 font-display font-bold flex items-center justify-center">
                  {s.initial}
                </div>
                <div>
                  <p className="font-semibold text-sm">{s.name}</p>
                  <p className="text-xs text-slate-400">{s.role} · {s.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/internships"
            className="inline-block bg-indigo-600 text-white font-semibold text-sm px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Browse internships and start your story
          </Link>
        </div>
      </div>
    </div>
  );
}
