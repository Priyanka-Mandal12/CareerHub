import { useSelector } from 'react-redux';
import { SearchX } from 'lucide-react';

import { selectPaginatedJobs, selectFilteredJobs } from '../../redux/slices/jobsSlice';

import JobCard from './JobCard';

// Display filtered and paginated job listings.
function JobList() {
  const jobs = useSelector(selectPaginatedJobs);
  const filteredJobs = useSelector(selectFilteredJobs);

  if (filteredJobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <SearchX size={25} />
        </div>

        <h3 className="mt-5 text-lg font-bold text-[#102A4C]">No matching jobs found</h3>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
          Try changing your search keywords or adjusting the filters to discover more opportunities.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:gap-6">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}

export default JobList;
