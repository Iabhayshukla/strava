import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Features from './pages/Features';
import Community from './pages/Community';
import Premium from './pages/Premium';
import Footer from './components/Footer';
import { useState, useEffect } from 'react';
import './App.css';
function App() {
  const [isLoading, setIsLoading] = useState(true);
  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div>Loading...</div>
      </div>
    );
  }
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />}>
              <Route index element={<Features defaultTab={0} />} />
              <Route path="tracking" element={<Features defaultTab={1} />} />
              <Route path="community" element={<Features defaultTab={2} />} />
            </Route>
            <Route path="/community" element={<Community />} />
            <Route path="/premium" element={<Premium />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
export default App;