import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, MapPin, ArrowRight, Menu, X, Sparkles } from "lucide-react";

const categories = [
  { name: "Software Development", count: 412 },
  { name: "Digital Marketing", count: 268 },
  { name: "Graphic Design", count: 194 },
  { name: "Data Science", count: 151 },
  { name: "Finance", count: 98 },
  { name: "Content Writing", count: 87 },
];

const featured = [
  {
    company: "Systems Limited",
    logoLetter: "S",
    title: "MERN Stack Developer Intern",
    city: "Lahore",
    mode: "Hybrid",
    duration: "3 months",
    stipend: "PKR 25,000/mo",
  },
  {
    company: "Airlift Technologies",
    logoLetter: "A",
    title: "Growth Marketing Intern",
    city: "Karachi",
    mode: "Onsite",
    duration: "2 months",
    stipend: "PKR 20,000/mo",
  },
  {
    company: "NayaPay",
    logoLetter: "N",
    title: "Product Design Intern",
    city: "Islamabad",
    mode: "Remote",
    duration: "4 months",
    stipend: "PKR 30,000/mo",
  },
];

const steps = [
  { n: "01", label: "Search", desc: "Find internships by city, skill, or category" },
  { n: "02", label: "Apply", desc: "One profile, apply to every internship — no re-uploading your resume" },
  { n: "03", label: "Intern", desc: "Submit tasks, mark attendance, and learn from a mentor" },
  { n: "04", label: "Get Certified", desc: "Receive a verified certificate you can share on LinkedIn" },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroKeyword, setHeroKeyword] = useState("");
  const [heroCity, setHeroCity] = useState("");
  const navigate = useNavigate();

  const handleHeroSearch = () => {
    const params = new URLSearchParams();
    if (heroKeyword) params.set("keyword", heroKeyword);
    if (heroCity) params.set("city", heroCity);
    navigate(`/internships?${params.toString()}`);
  };

  return (
    <div className="font-body bg-[#FAFAF9] text-slate-900 min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#FAFAF9]/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="font-display text-white text-sm font-bold">O</span>
            </div>
            <span className="font-display text-lg font-bold tracking-tight">OIMS</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link to="/internships" className="hover:text-indigo-600 transition-colors">Internships</Link>
            <Link to="/companies" className="hover:text-indigo-600 transition-colors">Companies</Link>
            <Link to="/universities" className="hover:text-indigo-600 transition-colors">Universities</Link>
            <Link to="/success-stories" className="hover:text-indigo-600 transition-colors">Success Stories</Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors px-3 py-2">
              Log in
            </Link>
            <Link to="/register" className="text-sm font-semibold bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
              Sign up free
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 px-6 py-4 flex flex-col gap-4 text-sm font-medium">
            <Link to="/internships" onClick={() => setMenuOpen(false)}>Internships</Link>
            <Link to="/companies" onClick={() => setMenuOpen(false)}>Companies</Link>
            <Link to="/universities" onClick={() => setMenuOpen(false)}>Universities</Link>
            <Link to="/success-stories" onClick={() => setMenuOpen(false)}>Success Stories</Link>
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1 text-center border border-slate-300 rounded-lg py-2">Log in</Link>
              <Link to="/register" className="flex-1 text-center bg-indigo-600 text-white rounded-lg py-2">Sign up</Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <Sparkles size={14} />
              2,400+ students placed this year
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-5">
              The first step in your career, <span className="text-indigo-600">starts here.</span>
            </h1>
            <p className="text-slate-600 text-lg mb-8 max-w-md">
              Find internships at Pakistan's top companies — from Systems Limited to NayaPay. Apply, learn, and get certified.
            </p>

            {/* Search bar */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-2 flex flex-col sm:flex-row gap-2 mb-6">
              <div className="flex items-center gap-2 flex-1 px-3 py-2">
                <Search size={18} className="text-slate-400 shrink-0" />
                <input
                  value={heroKeyword}
                  onChange={(e) => setHeroKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleHeroSearch()}
                  type="text"
                  placeholder="Job title or skill (e.g. React, Marketing)"
                  className="w-full outline-none text-sm placeholder:text-slate-400"
                />
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-2 border-l border-slate-200">
                <MapPin size={18} className="text-slate-400 shrink-0" />
                <input
                  value={heroCity}
                  onChange={(e) => setHeroCity(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleHeroSearch()}
                  type="text"
                  placeholder="City"
                  className="w-24 outline-none text-sm placeholder:text-slate-400"
                />
              </div>
              <button
                onClick={handleHeroSearch}
                className="bg-indigo-600 text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1.5"
              >
                Search
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 text-xs text-slate-500">
              <span>Popular:</span>
              {["Web Development", "Data Entry", "UI/UX", "Content Writing"].map((t) => (
                <button key={t} className="hover:text-indigo-600 underline underline-offset-2">
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Right side: stat cards */}
          <div className="relative hidden md:block">
            <div className="absolute -top-4 -right-4 bg-white border border-slate-200 rounded-xl shadow-lg p-4 w-48">
              <p className="text-3xl font-display font-bold text-indigo-600">850+</p>
              <p className="text-sm text-slate-500 mt-1">Verified companies hiring across Pakistan</p>
            </div>
            <div className="bg-indigo-600 rounded-2xl p-8 h-80 flex flex-col justify-end mt-16 mr-8">
              <p className="text-amber-300 font-display text-sm font-semibold mb-2">Featured</p>
              <p className="text-white font-display text-2xl font-bold leading-tight">
                "This internship got me my first job offer — within 3 months."
              </p>
              <p className="text-indigo-200 text-sm mt-3">— Ayesha K., FAST-NUCES</p>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white border border-slate-200 rounded-xl shadow-lg p-4 w-44">
              <p className="text-3xl font-display font-bold text-amber-500">92%</p>
              <p className="text-sm text-slate-500 mt-1">Students rate mentorship quality highly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="font-display text-2xl font-bold mb-6">Browse by category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((c) => (
            <button
              key={c.name}
              className="text-left bg-white border border-slate-200 rounded-xl p-5 hover:border-indigo-300 hover:shadow-md transition-all group"
            >
              <p className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                {c.name}
              </p>
              <p className="text-sm text-slate-400 mt-1">{c.count} openings</p>
            </button>
          ))}
        </div>
      </section>

      {/* Signature: process steps */}
      <section className="bg-indigo-950 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">Four steps, one destination</h2>
          <p className="text-indigo-300 mb-12">Every internship follows this same path</p>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.n} className="relative">
                <p className="font-display text-5xl font-bold text-indigo-700">{s.n}</p>
                <p className="font-display text-lg font-bold mt-3">{s.label}</p>
                <p className="text-indigo-300 text-sm mt-2 leading-relaxed">{s.desc}</p>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-6 -right-4 w-8 h-px bg-indigo-700" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured internships */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold">Featured internships</h2>
          <Link to="/internships" className="text-indigo-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {featured.map((f) => (
            <div
              key={f.title}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md hover:border-indigo-200 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 font-display font-bold flex items-center justify-center">
                  {f.logoLetter}
                </div>
                <div>
                  <p className="font-semibold text-sm">{f.company}</p>
                  <p className="text-xs text-slate-400">{f.city} · {f.mode}</p>
                </div>
              </div>
              <p className="font-display font-bold text-slate-900 mb-3">{f.title}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">{f.duration}</span>
                <span className="font-semibold text-indigo-600">{f.stipend}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer strip */}
      <footer className="border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>© 2026 OIMS — Online Internship Management System.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-indigo-600">About</a>
            <a href="#" className="hover:text-indigo-600">Contact</a>
            <a href="#" className="hover:text-indigo-600">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
