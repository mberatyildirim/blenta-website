import React, { useState } from 'react';

/**
 * Hero Section Component - The main above-the-fold section
 * Features the main title, subtitle, CTA buttons, social proof, and pink penguin mascot
 * Uses vibrant pink/purple gradient background with high-energy design
 */
const HeroSection = () => {
  // Language state
  const [isEnglish, setIsEnglish] = useState(false);

  // Content based on language
  const content = {
    tr: {
      title: "Blenta:",
      subtitle: "Sohbetin Yeni Dili.",
      description: "İlişkilerinize ve arkadaş toplantılarınıza eğlence, derinlik ve merak katın.",
      socialProof: "🎉 30+ Milyon Kullanıcı Tarafından Sevilen",
      appStore: "App Store'dan İndir",
      googlePlay: "Google Play'den Al"
    },
    en: {
      title: "Blenta:",
      subtitle: "The New Language of Chat.",
      description: "Bring fun, depth, and curiosity to your relationships and friend gatherings.",
      socialProof: "🎉 Loved by +30 Million Users",
      appStore: "Download on the App Store",
      googlePlay: "Get it on Google Play"
    }
  };

  const currentContent = isEnglish ? content.en : content.tr;
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Language toggle button - top right */}
      <button
        onClick={() => setIsEnglish(!isEnglish)}
        className="absolute top-6 right-6 z-20 bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-full font-semibold hover:bg-opacity-30 transition-all duration-300"
      >
        {isEnglish ? 'TR' : 'EN'}
      </button>

      {/* Background gradient with animated elements */}
      <div className="absolute inset-0 bg-blanta-gradient">
        {/* Decorative floating elements for visual interest */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white opacity-10 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-blanta-teal opacity-20 rounded-full animate-bounce"></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-white opacity-15 rounded-full animate-pulse"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content and CTAs */}
          <div className="text-center lg:text-left">
            {/* Main headline with gradient text effect */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
              <span className="block text-white">{currentContent.title}</span>
              <span className="block text-gradient bg-gradient-to-r from-pink-300 via-pink-400 to-pink-500 bg-clip-text text-transparent">{currentContent.subtitle}</span>
            </h1>
            
            {/* Subtitle with friendly, engaging tone */}
            <p className="text-xl md:text-2xl text-white mb-8 font-medium leading-relaxed">
              {currentContent.description}
            </p>
            
            {/* Social proof badge */}
            <div className="inline-flex items-center bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
              <span className="text-white font-semibold text-lg">
                {currentContent.socialProof}
              </span>
            </div>
            
            {/* CTA Buttons - Primary action buttons for app downloads */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {/* App Store button with pink styling */}
              <a 
                href="https://apps.apple.com/us/app/blenta-soru-kartlar%C4%B1/id6745504277" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary flex items-center justify-center space-x-3 text-lg"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <span>{currentContent.appStore}</span>
              </a>
              
              {/* Google Play button - Disabled */}
              <button 
                disabled
                className="btn-primary flex items-center justify-center space-x-3 text-lg opacity-60 cursor-not-allowed bg-gray-400"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <span>Çok Yakında!</span>
              </button>
            </div>
          </div>
          
          {/* Right side - Pink Penguin Mascot with phone mockup */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Main pink penguin mascot - using real image */}
            <div className="relative penguin-float">
              <img 
                src="/images/hero-penguin-phone.png" 
                alt="Pink penguin mascot with phone"
                className="w-80 h-80 object-contain drop-shadow-2xl"
              />
              
              {/* Decorative elements around penguin */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-blanta-teal rounded-full animate-bounce"></div>
              <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-white rounded-full animate-pulse"></div>
              <div className="absolute top-20 -right-8 w-4 h-4 bg-blanta-pink rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;