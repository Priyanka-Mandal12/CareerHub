import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = {
  jobs: [],
  searchTerm: '',
  selectedCompany: 'All',
  selectedLocation: 'All',
  sortBy: 'newest',
  currentPage: 1,
  jobsPerPage: 6,
};

const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    setJobs: (state, action) => {
      state.jobs = action.payload;
      state.currentPage = 1;
    },

    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.currentPage = 1;
    },

    setSelectedCompany: (state, action) => {
      state.selectedCompany = action.payload;
      state.currentPage = 1;
    },

    setSelectedLocation: (state, action) => {
      state.selectedLocation = action.payload;
      state.currentPage = 1;
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload;
      state.currentPage = 1;
    },

    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },

    setJobsPerPage: (state, action) => {
      state.jobsPerPage = action.payload;
      state.currentPage = 1;
    },

    resetFilters: (state) => {
      state.searchTerm = '';
      state.selectedCompany = 'All';
      state.selectedLocation = 'All';
      state.sortBy = 'newest';
      state.currentPage = 1;
    },
  },
});

export const {
  setJobs,
  setSearchTerm,
  setSelectedCompany,
  setSelectedLocation,
  setSortBy,
  setCurrentPage,
  setJobsPerPage,
  resetFilters,
} = jobsSlice.actions;

export default jobsSlice.reducer;

// Base selectors for accessing job state.
export const selectAllJobs = (state) => state.jobs.jobs;
export const selectSearchTerm = (state) => state.jobs.searchTerm;
export const selectSelectedCompany = (state) => state.jobs.selectedCompany;
export const selectSelectedLocation = (state) => state.jobs.selectedLocation;
export const selectSortBy = (state) => state.jobs.sortBy;
export const selectCurrentPage = (state) => state.jobs.currentPage;
export const selectJobsPerPage = (state) => state.jobs.jobsPerPage;

// Filter and sort the job listings.
export const selectFilteredJobs = createSelector(
  [selectAllJobs, selectSearchTerm, selectSelectedCompany, selectSelectedLocation, selectSortBy],
  (jobs, searchTerm, selectedCompany, selectedLocation, sortBy) => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filteredJobs = jobs.filter((job) => {
      const searchableContent = [
        job.title,
        job.company,
        job.location,
        job.description,
        ...(job.skills || []),
      ]
        .join(' ')
        .toLowerCase();

      const matchesSearch = !normalizedSearch || searchableContent.includes(normalizedSearch);

      const matchesCompany = selectedCompany === 'All' || job.company === selectedCompany;

      const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;

      return matchesSearch && matchesCompany && matchesLocation;
    });

    switch (sortBy) {
      case 'oldest':
        filteredJobs.sort((a, b) => new Date(a.postedAt) - new Date(b.postedAt));
        break;

      case 'salaryHigh':
        filteredJobs.sort((a, b) => b.salaryMax - a.salaryMax);
        break;

      case 'salaryLow':
        filteredJobs.sort((a, b) => a.salaryMax - b.salaryMax);
        break;

      case 'newest':
      default:
        filteredJobs.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
        break;
    }

    return filteredJobs;
  }
);

// Return only the jobs for the current page.
export const selectPaginatedJobs = createSelector(
  [selectFilteredJobs, selectCurrentPage, selectJobsPerPage],
  (jobs, currentPage, jobsPerPage) => {
    const startIndex = (currentPage - 1) * jobsPerPage;

    return jobs.slice(startIndex, startIndex + jobsPerPage);
  }
);

// Calculate the total number of pages.
export const selectTotalPages = createSelector(
  [selectFilteredJobs, selectJobsPerPage],
  (jobs, jobsPerPage) => Math.ceil(jobs.length / jobsPerPage)
);
