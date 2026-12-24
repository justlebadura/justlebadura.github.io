import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { VisitorProvider } from './context/VisitorContext';
import Header from './components/Header';
import CreationIntro from './components/CreationIntro';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import Resume from './pages/Resume';
import Stack from './pages/Stack';

export default function App() {
  return (
    <ThemeProvider>
      <VisitorProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="noise-overlay" aria-hidden="true" />
          <CreationIntro />
          <div className="app-shell">
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/portfolio/:slug" element={<ProjectDetail />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/stack" element={<Stack />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </BrowserRouter>
      </VisitorProvider>
    </ThemeProvider>
  );
}
