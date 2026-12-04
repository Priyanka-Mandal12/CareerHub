import { useDispatch, useSelector } from 'react-redux';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';

import {
  selectAllJobs,
  selectSelectedCompany,
  selectSelectedLocation,
  selectSortBy,
  setSelectedCompany,
  setSelectedLocation,
  setSortBy,
  resetFilters,
} from '../../redux/slices/jobsSlice';

// Filter and sort job listings.
function FilterPanel() {
  const dispatch = useDispatch();

  const jobs = useSelector(selectAllJobs);
  const selectedCompany = useSelector(selectSelectedCompany);
  const selectedLocation = useSelector(selectSelectedLocation);
  const sortBy = useSelector(selectSortBy);

  const companies = [...new Set(jobs.map((job) => job.company))].sort();
  const locations = [...new Set(jobs.map((job) => job.location))].sort();

  const selectStyle =
    'mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50';

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,35,60,0.04)] sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#214D78]">
            <SlidersHorizontal size={19} aria-hidden="true" />
          </div>

          <div>
            <h2 className="font-bold text-[#102A4C]">Refine your search</h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Narrow down opportunities to match your preferences
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => dispatch(resetFilters())}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-[#102A4C]"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Reset filters
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div>
          <label
            htmlFor="company-filter"
            className="text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Company
          </label>

          <select
            id="company-filter"
            value={selectedCompany}
            onChange={(e) => dispatch(setSelectedCompany(e.target.value))}
            className={selectStyle}
          >
            <option value="All">All companies</option>

            {companies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="location-filter"
            className="text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Location
          </label>

          <select
            id="location-filter"
            value={selectedLocation}
            onChange={(e) => dispatch(setSelectedLocation(e.target.value))}
            className={selectStyle}
          >
            <option value="All">All locations</option>

            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="sort-filter"
            className="text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Sort by
          </label>

          <select
            id="sort-filter"
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
            className={selectStyle}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="salaryHigh">Highest salary</option>
            <option value="salaryLow">Lowest salary</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default FilterPanel;
