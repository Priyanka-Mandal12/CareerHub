import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Sparkles, BriefcaseBusiness } from 'lucide-react';

import jobsData from '../data/jobs.json';
import { setJobs, selectAllJobs, selectFilteredJobs } from '../redux/slices/jobsSlice';

import SearchBar from '../components/jobs/SearchBar';
import FilterPanel from '../components/jobs/FilterPanel';
import JobList from '../components/jobs/JobList';
import Pagination from '../components/jobs/Pagination';

// Homepage displaying job search and listings.
function Home() {
  const dispatch = useDispatch();
  const jobs = useSelector(selectAllJobs);
  const filteredJobs = useSelector(selectFilteredJobs);

  useEffect(() => {
    if (jobs.length === 0) {
      dispatch(setJobs(jobsData));
    }
  }, [dispatch, jobs.length]);

  return (
    <div className="min-h-screen bg-[#F5F7FB]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <section className="relative mb-10 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#102A4C] via-[#173B64] to-[#28547F] px-7 py-12 shadow-xl shadow-blue-950/10 sm:px-12 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-[45px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-40 right-44 h-80 w-80 rounded-full bg-blue-300/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue-100">
              <Sparkles size={15} />
              FIND YOUR NEXT OPPORTUNITY
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Build a career
              <span className="block text-blue-200">worth waking up for.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base sm:leading-8">
              Discover meaningful opportunities, connect with ambitious companies, and take the next
              step in your professional journey.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-blue-100/90">
              <span className="flex items-center gap-2">
                <BriefcaseBusiness size={17} />
                {jobs.length} curated opportunities
              </span>

              <span className="hidden h-4 w-px bg-white/25 sm:block" />

              <span>Find the role that fits you</span>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold tracking-tight text-[#102A4C] sm:text-2xl">
              Find your perfect role
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Search opportunities by title, company, location, or skill.
            </p>
          </div>

          <SearchBar />
        </section>

        <FilterPanel />

        <section className="mt-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[1.8px] text-blue-700">
                Curated for your next move
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102A4C] sm:text-3xl">
                Explore opportunities
              </h2>
            </div>

            <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
              <span className="font-bold text-[#102A4C]">{filteredJobs.length}</span> of{' '}
              {jobs.length} jobs
            </div>
          </div>

          <JobList />
          <Pagination />
        </section>
      </div>
    </div>
  );
}

export default Home;
