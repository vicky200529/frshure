import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import JobCategoriesGrid from './components/JobCategoriesGrid';
import HowItWorksSection from './components/HowItWorksSection';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import EmployerTrustSection from './components/EmployerTrustSection';
import SkillsInDemandTracker from './components/SkillsInDemandTracker';
import Footer from './components/Footer';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        <JobCategoriesGrid />
        <HowItWorksSection />
        <TestimonialsCarousel />
        <EmployerTrustSection />
        <SkillsInDemandTracker />
      </main>
      
      <Footer />
    </div>
  );
};

export default Homepage;