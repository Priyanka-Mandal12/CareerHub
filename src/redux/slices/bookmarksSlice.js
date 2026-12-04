import { createSlice } from '@reduxjs/toolkit';

// Load saved bookmark IDs from local storage.
const loadBookmarks = () => {
  try {
    const saved = localStorage.getItem('bookmarkedJobs');
    const bookmarks = saved ? JSON.parse(saved) : [];

    return Array.isArray(bookmarks) ? bookmarks : [];
  } catch {
    return [];
  }
};

const initialState = {
  bookmarkedJobs: loadBookmarks(),
};

const bookmarksSlice = createSlice({
  name: 'bookmarks',
  initialState,
  reducers: {
    toggleBookmark: (state, action) => {
      const jobId = action.payload;
      const index = state.bookmarkedJobs.indexOf(jobId);

      if (index !== -1) {
        state.bookmarkedJobs.splice(index, 1);
      } else {
        state.bookmarkedJobs.push(jobId);
      }
    },

    removeBookmark: (state, action) => {
      state.bookmarkedJobs = state.bookmarkedJobs.filter((id) => id !== action.payload);
    },

    clearBookmarks: (state) => {
      state.bookmarkedJobs = [];
    },
  },
});

export const { toggleBookmark, removeBookmark, clearBookmarks } = bookmarksSlice.actions;

export default bookmarksSlice.reducer;
