import { useDispatch, useSelector } from 'react-redux';
import { MapPin, Briefcase, IndianRupee, Bookmark, Clock3 } from 'lucide-react';

import { toggleBookmark } from '../../redux/slices/bookmarksSlice';

// Display an individual job listing.
function formatSalary(amount) {
  return `₹${(amount / 100000).toFixed(1).replace('.0', '')} LPA`;
}

function JobCard({ job }) {
  const dispatch = useDispatch();
  const bookmarkedJobs = useSelector((state) => state.bookmarks.bookmarkedJobs);

  const isBookmarked = bookmarkedJobs.includes(job.id);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_14px_rgba(15,35,60,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_32px_rgba(15,35,60,0.09)] sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-base font-extrabold text-white shadow-sm"
            style={{ backgroundColor: job.logoColor }}
          >
            {job.companyLogo}
          </div>

          <div className="min-w-0">
            <h3 className="text-[16px] font-bold leading-snug text-[#102A4C] transition-colors group-hover:text-blue-800 sm:text-[17px]">
              {job.title}
            </h3>

            <p className="mt-1 truncate text-sm font-medium text-slate-500">{job.company}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => dispatch(toggleBookmark(job.id))}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Save job'}
          aria-pressed={isBookmarked}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
            isBookmarked
              ? 'border-blue-200 bg-blue-50 text-[#173B64]'
              : 'border-slate-200 bg-white text-slate-400 hover:border-blue-200 hover:bg-blue-50 hover:text-[#173B64]'
          }`}
        >
          <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-3 rounded-xl bg-[#F7F9FC] p-4 sm:grid-cols-2">
        <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-600">
          <MapPin size={15} className="shrink-0 text-blue-700" />
          <span className="truncate">{job.location}</span>
        </div>

        <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-600">
          <Briefcase size={15} className="shrink-0 text-blue-700" />
          <span className="truncate">{job.experience}</span>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#214D78] sm:col-span-2">
          <IndianRupee size={15} className="shrink-0" />
          <span>
            {formatSalary(job.salaryMin)} – {formatSalary(job.salaryMax)}
          </span>
        </div>
      </div>

      <p className="mt-5 line-clamp-3 text-sm leading-6 text-slate-600">{job.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {job.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 transition-colors group-hover:border-slate-300"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
          <Clock3 size={13} />
          Posted {job.postedAt}
        </span>

        <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700">
          {job.jobType}
        </span>
      </div>
    </article>
  );
}

export default JobCard;
