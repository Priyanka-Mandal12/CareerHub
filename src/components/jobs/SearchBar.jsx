import { useDispatch, useSelector } from 'react-redux';
import { Search, X } from 'lucide-react';

import { selectSearchTerm, setSearchTerm } from '../../redux/slices/jobsSlice';

// Search jobs by title, company, location, or skill.
function SearchBar() {
  const dispatch = useDispatch();
  const searchTerm = useSelector(selectSearchTerm);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_8px_30px_rgba(15,35,60,0.05)]">
      <div className="relative flex items-center">
        <Search size={21} aria-hidden="true" className="absolute left-5 text-slate-400" />

        <input
          type="text"
          aria-label="Search jobs"
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          placeholder="What position, company, or skill are you looking for?"
          className="h-14 w-full rounded-xl border border-transparent bg-slate-50 pl-14 pr-14 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-200 focus:bg-white focus:ring-4 focus:ring-blue-50 sm:h-16 sm:text-base"
        />

        {searchTerm && (
          <button
            type="button"
            onClick={() => dispatch(setSearchTerm(''))}
            aria-label="Clear search"
            className="absolute right-5 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={19} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
