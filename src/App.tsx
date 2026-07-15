import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
// import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import CinemaLayout from './components/CinemaLayout';

export default function App() {
  return (
    <Router>
      <CinemaLayout>
        <div className="min-h-screen bg-black text-white font-sans selection:bg-gold selection:text-charcoal">
          <Navbar />
          <main className="relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              {/* <Route path="/portfolio" element={<Portfolio />} /> */}
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CinemaLayout>
    </Router>
  );
}
