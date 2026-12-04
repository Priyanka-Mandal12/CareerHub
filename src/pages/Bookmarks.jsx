import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bookmark, Sparkles } from 'lucide-react';

import jobsData from '../data/jobs.json';
import { setJobs, selectAllJobs } from '../redux/slices/jobsSlice';
import JobCard from '../components/jobs/JobCard';

// Display jobs saved by the user.
function Bookmarks() {
  const dispatch = useDispatch();
  const jobs = useSelector(selectAllJobs);
  const bookmarkedIds = useSelector((state) => state.bookmarks.bookmarkedJobs);

  useEffect(() => {
    if (jobs.length === 0) {
      dispatch(setJobs(jobsData));
    }
  }, [dispatch, jobs.length]);

  const bookmarkedJobs = jobs.filter((job) => bookmarkedIds.includes(job.id));

  return (
    <div className="min-h-screen bg-[#F5F7FB] font-sans">
      <main className="mx-auto w-full max-w-[1280px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <section className="relative overflow-hidden rounded-3xl bg-[#102A4C] px-6 py-8 shadow-lg shadow-blue-950/10 sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[38px] border-white/[0.04]" />
          <div className="pointer-events-none absolute -bottom-32 right-52 h-64 w-64 rounded-full bg-blue-400/[0.08] blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-blue-100">
              <Bookmark size={26} />
            </div>

            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.8px] text-blue-200">
                <Sparkles size={14} />
                Your personal collection
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-[36px]">
                Saved jobs
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-[15px]">
                Keep track of the opportunities that interest you and revisit them whenever you're
                ready for your next career move.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[1.6px] text-blue-700">
                Your shortlist
              </p>

              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#102A4C]">
                Opportunities you've saved
              </h2>

              <p className="mt-1.5 text-sm text-slate-500">
                All your bookmarked opportunities in one place.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
              <Bookmark size={16} className="text-blue-700" />

              <span className="text-sm font-semibold text-[#102A4C]">{bookmarkedJobs.length}</span>

              <span className="text-sm text-slate-500">
                {bookmarkedJobs.length === 1 ? 'saved job' : 'saved jobs'}
              </span>
            </div>
          </div>

          {bookmarkedJobs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                <Bookmark size={27} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#102A4C]">No saved jobs yet</h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                When you find a job that interests you, click its bookmark icon. Your saved
                opportunities will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:gap-6">
              {bookmarkedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Bookmarks;
