import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Browse from './pages/Browse.jsx';
import ItemDetails from './pages/ItemDetails.jsx';
import ReportItem from './pages/ReportItem.jsx';
import MyClaims from './pages/MyClaims.jsx';
import About from './pages/About.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

// Pages wrapped in this are only for logged-in users
function Protected({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p>Loading...</p>;
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return children;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/items/:id" element={<Protected><ItemDetails /></Protected>} />
          <Route path="/report-lost" element={<Protected><ReportItem type="lost" /></Protected>} />
          <Route path="/report-found" element={<Protected><ReportItem type="found" /></Protected>} />
          <Route path="/my-claims" element={<Protected><MyClaims /></Protected>} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<p>Page not found. <Link to="/" className="text-accent">Go home</Link></p>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
