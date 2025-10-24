import React, { useRef } from 'react';

/**
 * App Screenshot Slider Component - Direct image slider without mockups
 * Features horizontal scrolling slider with all app screenshots
 * Displays all available application screenshots in a single row
 * Supports swipe/scroll navigation for overflow content
 */
const AppScreenshotSlider = () => {
  // Ref for scroll container
  const scrollContainerRef = useRef(null);
  
  // App screenshots data - using public images
  const screenshots = [
    {
      id: 2,
      title: "Mini Games Hub",
      description: "Quick and fun games to break the ice",
      image: "/images/app-screenshot-2.png"
    },
    {
      id: 3,
      title: "Personalization Dashboard",
      description: "AI-powered recommendations just for you",
      image: "/images/app-screenshot-3.png"
    },
    {
      id: 4,
      title: "Social Features",
      description: "Connect and play with friends",
      image: "/images/app-screenshot-4.png"
    },
    {
      id: 5,
      title: "Categories & Topics",
      description: "Explore 14 different question categories",
      image: "/images/app-screenshot-5.png"
    },
    {
      id: 6,
      title: "Settings & Profile",
      description: "Customize your Blenta experience",
      image: "/images/app-screenshot-6.png"
    }
  ];

  // Scroll functions - adjusted for iPhone size
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -326, // 310px width + 16px gap
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 326, // 310px width + 16px gap
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-blanta-pink opacity-5 rounded-full"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-blanta-purple opacity-5 rounded-full"></div>
      
      <div className="container mx-auto px-6">
        {/* Section title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-6">
            Blenta'nın Arayüzüne Göz Atın
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Uygulamanın nasıl çalıştığını görmek için ekran görüntülerine göz atın
          </p>
        </div>

        {/* Direct image slider - no mockups */}
        <div className="relative max-w-7xl mx-auto">
          {/* Navigation arrows */}
          <button
            onClick={scrollLeft}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={scrollRight}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Horizontal scrolling container */}
          <div 
            ref={scrollContainerRef}
            className="flex space-x-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {screenshots.map((screenshot, index) => (
              <div key={screenshot.id} className="flex-shrink-0 snap-center">
                <div className="relative group">
                  {/* Direct image - iPhone size 1242×2688 */}
                  <div className="w-[310px] h-[672px] rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-300 group-hover:scale-105">
                    <img 
                      src={screenshot.image} 
                      alt={screenshot.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback if image doesn't exist
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppScreenshotSlider;