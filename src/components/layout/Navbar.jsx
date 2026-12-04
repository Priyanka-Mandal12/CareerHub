import { Link, NavLink } from 'react-router-dom';
import { BriefcaseBusiness, Bookmark, LayoutDashboard } from 'lucide-react';

// Main navigation bar for CareerHub.
function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-white text-[#102A4C] shadow-sm'
        : 'text-slate-300 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#102A4C] shadow-[0_4px_20px_rgba(15,35,60,0.12)]">
      <div className="mx-auto flex min-h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white">
            <BriefcaseBusiness size={23} />
          </div>

          <div>
            <span className="block text-[22px] font-extrabold tracking-tight text-white">
              Career<span className="text-blue-300">Hub</span>
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[2px] text-slate-400 sm:block">
              Your career, elevated
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={navLinkClass}>
            <LayoutDashboard size={18} />
            <span className="hidden sm:inline">Explore jobs</span>
            <span className="sm:hidden">Jobs</span>
          </NavLink>

          <NavLink to="/bookmarks" className={navLinkClass}>
            <Bookmark size={18} />
            <span className="hidden sm:inline">Saved jobs</span>
            <span className="sm:hidden">Saved</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
