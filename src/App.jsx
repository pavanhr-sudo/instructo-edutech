import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import { bootstrapData } from './firebase';
import Header from './components/Header';
import Hero from './components/Hero';
import AlumniSection from './components/Alumni';
import Programs from './components/Programs';
import Journey from './components/Journey';
import CertPartners from './components/CertPartners';
import WhyUs from './components/WhyUs';
import Comparison from './components/Comparison';
import Testimonials from './components/Testimonials';
import AIPlacement from './components/AIPlacement';
import Footer from './components/Footer';

import CoursePage from './pages/CoursePage';
import CourseDetailPage from './pages/CourseDetailPage';
import AboutPage from './pages/AboutPage';
import AlumniPage from './pages/AlumniPage';
import ContactPage from './pages/ContactPage';
import WebinarPage from './pages/WebinarPage';
import BlogPage from './pages/BlogPage';
import AdminPage from './pages/AdminPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import RefundPage from './pages/RefundPage';
import CookiePage from './pages/CookiePage';

// Seed default categories/subcategories into localStorage on first visit
bootstrapData();

function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <main>
        <Hero />
        <AlumniSection />
        <Programs />
        <AIPlacement />
        <Journey />
        <CertPartners />
        <WhyUs />
        <Comparison />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/course/:slug" element={<CoursePage />} />
        <Route path="/program/:slug" element={<CourseDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/alumni" element={<AlumniPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/webinar" element={<WebinarPage />} />
        <Route path="/webinars" element={<WebinarPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/refund" element={<RefundPage />} />
        <Route path="/cookies" element={<CookiePage />} />
      </Routes>
    </BrowserRouter>
  );
}
