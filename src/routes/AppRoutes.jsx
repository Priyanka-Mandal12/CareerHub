import { Routes, Route, Navigate } from 'react-router-dom';

import Home from '../pages/Home';
import Bookmarks from '../pages/Bookmarks';

// Define application routes and the fallback page.
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bookmarks" element={<Bookmarks />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
