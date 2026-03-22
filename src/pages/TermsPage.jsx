import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <section className="pt-28 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="section-tag">Legal</div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">Terms of Service</h1>
          <p className="text-gray-500 text-sm mb-12">Last updated: March 2026</p>
          <div className="prose prose-invert prose-sm max-w-none space-y-8 text-gray-400 leading-relaxed">
            <p>This page will contain the Terms of Service for Instructo Edutech. Content to be updated by the team.</p>
            <p className="text-gray-600 italic">Placeholder — replace with your actual terms of service content.</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
