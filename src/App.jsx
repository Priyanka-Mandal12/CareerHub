import Navbar from './components/layout/Navbar';
import AppRoutes from './routes/AppRoutes';

// Main application layout.
function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <AppRoutes />
    </div>
  );
}

export default App;
