
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Management from './components/Management';
import Stats from './components/Stats';
import News from './components/News';
import Legislation from './components/Legislation';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import MembershipForm from './components/MembershipForm';
import About from './components/About';
import NewsDetail from './components/NewsDetail';
import FeatureDetail from './components/FeatureDetail';
import MemberDetail from './components/MemberDetail';
import SlideDetail from './components/SlideDetail';
import FAQ from './components/FAQ';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedNewsId, setSelectedNewsId] = useState<number | null>(null);
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(null);
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null);
  const [selectedSlideId, setSelectedSlideId] = useState<number | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedNewsId(null);
    setSelectedFeatureId(null);
    setSelectedMemberId(null);
    setSelectedSlideId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsClick = (id: number) => {
    setSelectedNewsId(id);
    setCurrentPage('news-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFeatureClick = (id: string) => {
    setSelectedFeatureId(id);
    setCurrentPage('feature-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMemberClick = (id: number) => {
    setSelectedMemberId(id);
    setCurrentPage('member-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSlideClick = (id: number) => {
    setSelectedSlideId(id);
    setCurrentPage('slide-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const renderContent = () => {
    switch (currentPage) {
      case 'membership':
        return <MembershipForm onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'news':
        return <News onNewsClick={handleNewsClick} />;
      case 'news-detail':
        return selectedNewsId ? <NewsDetail newsId={selectedNewsId} onBack={() => handleNavigate('news')} /> : <News onNewsClick={handleNewsClick} />;
      case 'feature-detail':
        return selectedFeatureId ? <FeatureDetail featureId={selectedFeatureId} onBack={() => handleNavigate('home')} /> : <Features onFeatureClick={handleFeatureClick} />;
      case 'member-detail':
        return selectedMemberId ? <MemberDetail memberId={selectedMemberId} onBack={() => handleNavigate('management')} /> : <Management onMemberClick={handleMemberClick} />;
      case 'slide-detail':
        return selectedSlideId ? <SlideDetail slideId={selectedSlideId} onBack={() => handleNavigate('home')} /> : <Hero onNavigate={handleNavigate} onSlideClick={handleSlideClick} />;
      case 'legislation':
        return <Legislation />;
      case 'management':
        return <Management onMemberClick={handleMemberClick} />;
      case 'contact':
        return <ContactForm />;
      case 'home':
      default:
        return (
          <>
            <Hero onNavigate={handleNavigate} onSlideClick={handleSlideClick} />
            <Features onFeatureClick={handleFeatureClick} />
            {/* Simplified components on home page */}
            <div id="about-preview" className="py-10"><About /></div>
            <div id="news-preview"><News onNewsClick={handleNewsClick} /></div>
            <Legislation />
            <FAQ />
            <ContactForm />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-primary-200 selection:text-primary-900 scroll-smooth">
      <Navbar onNavigate={handleNavigate} activePage={currentPage} />
      
      <main>
        {renderContent()}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
