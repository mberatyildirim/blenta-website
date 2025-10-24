import React from 'react';
import HeroSection from './components/HeroSection';
import QuestionCardPreview from './components/QuestionCardPreview';
import FeatureShowcase from './components/FeatureShowcase';
import PersonalizationSection from './components/PersonalizationSection';
import AppScreenshotSlider from './components/AppScreenshotSlider';
import ClosingSection from './components/ClosingSection';

/**
 * Main App component that renders the complete Blenta landing page
 * This component orchestrates all 6 main sections of the landing page
 * Each section is a separate component for better organization and maintainability
 */
function App() {
  return (
    <div className="min-h-screen bg-blenta-gradient">
      {/* Hero Section - Above the fold with main CTA and pink penguin mascot */}
      <HeroSection />
      
      {/* Question Card Swipe Preview - Interactive component showing app functionality */}
      <QuestionCardPreview />
      
      {/* Feature Showcase - Categories and mini games with penguin mascots */}
      <FeatureShowcase />
      
      {/* Personalization & Analysis - AI-powered recommendations section */}
      <PersonalizationSection />
      
      {/* App Screenshot Slider - Dynamic carousel of app screenshots */}
      <AppScreenshotSlider />
      
      {/* Closing & Trust - Final CTA with full penguin family */}
      <ClosingSection />
    </div>
  );
}

export default App;
