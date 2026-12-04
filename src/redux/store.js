import { configureStore } from '@reduxjs/toolkit';

import jobsReducer from './slices/jobsSlice';
import bookmarksReducer from './slices/bookmarksSlice';

// Configure the global Redux store.
export const store = configureStore({
  reducer: {
    jobs: jobsReducer,
    bookmarks: bookmarksReducer,
  },
});

// Save bookmark changes to local storage.
let previousBookmarks = store.getState().bookmarks.bookmarkedJobs;

store.subscribe(() => {
  const currentBookmarks = store.getState().bookmarks.bookmarkedJobs;

  if (currentBookmarks !== previousBookmarks) {
    previousBookmarks = currentBookmarks;

    try {
      localStorage.setItem('bookmarkedJobs', JSON.stringify(currentBookmarks));
    } catch (error) {
      console.error('Unable to save bookmarks:', error);
    }
  }
});
