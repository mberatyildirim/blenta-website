import React from 'react';

/**
 * Closing Section Component - Final CTA with full penguin family
 * Features the complete penguin family celebration image
 * Includes trust elements like store rating and app badges
 * Uses dark purple background (#4B0082) for footer styling
 */
const ClosingSection = () => {
  return (
    <section className="py-20 bg-blanta-purple relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-40 h-40 bg-blanta-pink opacity-10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-blanta-teal opacity-15 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-10 w-24 h-24 bg-white opacity-5 rounded-full animate-pulse"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Main closing content */}
        <div className="text-center mb-16">
          {/* Section title */}
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
            İndirme Zamanı, Paylaşın!
          </h2>
          
          {/* Full Penguin Family Celebration */}
          <div className="relative mb-12">
            {/* Large penguin family display */}
            <div className="flex justify-center items-center mb-8">
              <img 
                src="/images/penguin-family-celebration.png" 
                alt="Penguen ailesi kutlaması"
                className="w-[600px] h-72 object-contain drop-shadow-2xl"
              />
            </div>
            
            {/* Celebration text */}
            <p className="text-xl text-white opacity-90 mb-8">
              Blenta ailesine katılın ve bugün harika sohbetler başlatın! 🎉
            </p>
          </div>
          
          {/* Trust Elements */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mb-12">
            {/* Store Rating Badge */}
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl px-6 py-4 flex items-center space-x-3">
              <div className="text-3xl">⭐</div>
              <div>
                <div className="text-white font-bold text-lg">4.9+ Mağaza Puanı</div>
                <div className="text-white text-sm opacity-80">
                  100K+ incelemeye dayalı
                </div>
              </div>
            </div>
            
            {/* App Award Badge */}
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl px-6 py-4 flex items-center space-x-3">
              <div className="text-3xl">🏆</div>
              <div>
                <div className="text-white font-bold text-lg">En İyi Soru Kartı Uygulaması</div>
                <div className="text-white text-sm opacity-80">
                  2024 App Store Ödülleri
                </div>
              </div>
            </div>
          </div>
          
          {/* Final CTA Button */}
          <div className="mb-16">
            <a 
              href="https://apps.apple.com/us/app/blenta-soru-kartlar%C4%B1/id6745504277" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-blanta-pink hover:bg-blanta-fuchsia text-white font-black text-2xl py-6 px-12 rounded-3xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-xl inline-block"
            >
              Sohbetin Yeni Dilini Keşfedin
            </a>
          </div>
          
          {/* App Store Links */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            {/* App Store Button */}
            <a 
              href="https://apps.apple.com/us/app/blenta-soru-kartlar%C4%B1/id6745504277" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-black text-white px-8 py-4 rounded-2xl flex items-center space-x-3 hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs">App Store'dan İndir</div>
                <div className="text-lg font-semibold">App Store</div>
              </div>
            </a>
            
            {/* Google Play Button - Disabled */}
            <button 
              disabled
              className="bg-gray-400 text-white px-8 py-4 rounded-2xl flex items-center space-x-3 cursor-not-allowed opacity-60"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs">Çok Yakında!</div>
                <div className="text-lg font-semibold">Google Play</div>
              </div>
            </button>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="border-t border-white border-opacity-20 pt-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Logo */}
            <div className="text-center md:text-left">
              <div className="text-2xl font-black text-white mb-2">Blenta</div>
              <div className="text-white opacity-70">Sohbetin Yeni Dili</div>
            </div>
            
            {/* Links */}
            <div className="flex justify-center space-x-8">
              <button className="text-white opacity-70 hover:opacity-100 transition-opacity duration-300">
                Gizlilik Politikası
              </button>
              <button className="text-white opacity-70 hover:opacity-100 transition-opacity duration-300">
                Kullanım Şartları
              </button>
              <button className="text-white opacity-70 hover:opacity-100 transition-opacity duration-300">
                İletişim
              </button>
            </div>
            
            {/* Copyright */}
            <div className="text-center md:text-right">
              <div className="text-white opacity-70 text-sm">
                © 2024 Blenta. Tüm hakları saklıdır.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default ClosingSection;
