import { useDispatch, useSelector } from 'react-redux';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { selectCurrentPage, selectTotalPages, setCurrentPage } from '../../redux/slices/jobsSlice';

// Navigate between pages of job listings.
function Pagination() {
  const dispatch = useDispatch();
  const currentPage = useSelector(selectCurrentPage);
  const totalPages = useSelector(selectTotalPages);

  if (totalPages <= 1) return null;

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => dispatch(setCurrentPage(currentPage - 1))}
        disabled={currentPage === 1}
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={17} />
        Previous
      </button>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => dispatch(setCurrentPage(page))}
          aria-current={currentPage === page ? 'page' : undefined}
          className={`h-11 min-w-11 rounded-xl px-3 text-sm font-bold transition ${
            currentPage === page
              ? 'bg-[#102A4C] text-white shadow-md shadow-blue-950/15'
              : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => dispatch(setCurrentPage(currentPage + 1))}
        disabled={currentPage === totalPages}
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
        <ChevronRight size={17} />
      </button>
    </div>
  );
}

export default Pagination;
