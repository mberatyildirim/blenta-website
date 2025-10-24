import React from 'react';

/**
 * Personalization Section Component - AI-powered recommendations
 * Features a nerdy, glasses-wearing penguin mascot
 * Emphasizes purple color (#4B0082) to differentiate from pink-heavy sections
 * Shows step-by-step app screen progress visualization
 */
const PersonalizationSection = () => {
  // Steps in the personalization process
  const personalizationSteps = [
    {
      step: 1,
      title: "Soruları Cevaplayın",
      description: "Eğlenceli soru kartlarımız aracılığıyla tercihlerinizi ve ilgi alanlarınızı paylaşın",
      icon: "💭",
      color: "bg-blenta-pink"
    },
    {
      step: 2,
      title: "AI Analizi",
      description: "Akıllı algoritmamız cevaplarınızı ve kişilik özelliklerinizi analiz eder",
      icon: "🧠",
      color: "bg-blenta-purple"
    },
    {
      step: 3,
      title: "Öneriler Alın",
      description: "Size özel aktiviteler ve randevu fikirleri alın",
      icon: "✨",
      color: "bg-blenta-teal"
    },
    {
      step: 4,
      title: "Eğlenin & Paylaşın",
      description: "Harika sohbetler edin ve eğlenceyi arkadaşlarınızla paylaşın",
      icon: "🎉",
      color: "bg-blenta-fuchsia"
    }
  ];

  return (
    <section className="py-20 bg-blenta-purple relative overflow-hidden">
      {/* Background decorative elements with purple theme */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-20 w-48 h-48 bg-blenta-pink opacity-10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-blenta-teal opacity-15 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 right-10 w-24 h-24 bg-white opacity-5 rounded-full animate-pulse"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Text content and steps */}
          <div className="text-center lg:text-left">
            {/* Section title with nerdy penguin reference */}
            <div className="flex items-center justify-center lg:justify-start mb-6">
              <h2 className="text-4xl md:text-5xl font-black text-white mr-4">
                Sizin İçin Mükemmel Aktiviteyi Bulun!
              </h2>
              {/* Nerdy glasses emoji */}
              <span className="text-4xl animate-bounce">🤓</span>
            </div>
            
            {/* Description */}
            <p className="text-xl text-white mb-8 opacity-90 leading-relaxed">
              Cevaplarınız analiz edilir. Size en uygun aktiviteleri ve randevu fikirlerini belirleriz. Evde mi sıkıldınız? Blenta bunu da çözer :)
            </p>
            
            {/* Personalization steps */}
            <div className="space-y-6">
              {personalizationSteps.map((step, index) => (
                <div key={step.step} className="flex items-start space-x-4">
                  {/* Step number and icon */}
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 ${step.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                      {step.step}
                    </div>
                  </div>
                  
                  {/* Step content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-white opacity-80 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  
                  {/* Step icon */}
                  <div className="text-2xl opacity-70">
                    {step.icon}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Call to action */}
            <div className="mt-8">
              <button className="btn-primary text-lg">
                Kişiselleştirme Yolculuğunuza Başlayın
              </button>
            </div>
          </div>
          
          {/* Right side - App screen progress visualization with Nerdy Penguin */}
          <div className="relative flex justify-center lg:justify-end">
            {/* App screen mockup showing progress */}
            <div className="relative">
              {/* Main app screen */}
              <div className="bg-gray-800 rounded-3xl p-4 shadow-2xl w-80">
                <div className="bg-white rounded-2xl p-6">
                  {/* App header */}
                  <div className="text-center mb-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">Profiliniz</h4>
                    <p className="text-gray-600">Kişiselleştirme İlerlemesi</p>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>İlerleme</span>
                      <span>%75</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-blanta-pink h-3 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  
                  {/* Analysis results */}
                  <div className="space-y-3">
                    <div className="bg-blanta-purple bg-opacity-10 p-3 rounded-xl">
                      <div className="text-sm font-semibold text-gray-800">Kişilik Tipi</div>
                      <div className="text-sm text-gray-600">Macera Arayıcısı</div>
                    </div>
                    <div className="bg-blanta-teal bg-opacity-10 p-3 rounded-xl">
                      <div className="text-sm font-semibold text-gray-800">Önerilen Aktiviteler</div>
                      <div className="text-sm text-gray-600">Açık hava randevuları, kaçış odaları</div>
                    </div>
                    <div className="bg-blanta-pink bg-opacity-10 p-3 rounded-xl">
                      <div className="text-sm font-semibold text-gray-800">Sohbet Tarzı</div>
                      <div className="text-sm text-gray-600">Derin ve Anlamlı</div>
                    </div>
                  </div>
                  
                  {/* Continue button */}
                  <button className="w-full mt-4 bg-blanta-pink text-white py-3 rounded-xl font-semibold">
                    Kişiselleştirme Yolculuğunuza Başlayın
                  </button>
                </div>
              </div>
              
              {/* Nerdy Glasses-Wearing Penguin Mascot */}
              <div className="absolute -bottom-8 -left-8 penguin-float">
                <img 
                  src="/images/nerdy-penguin-glasses.png" 
                  alt="Gözlüklü bilimci penguen"
                  className="w-28 h-28 object-contain drop-shadow-lg"
                />
              </div>
              
              {/* Decorative analysis elements */}
              <div className="absolute top-4 -right-4 w-6 h-6 bg-blanta-teal rounded-full animate-bounce"></div>
              <div className="absolute bottom-4 -left-4 w-4 h-4 bg-blanta-pink rounded-full animate-pulse"></div>
              <div className="absolute top-1/2 -right-6 w-3 h-3 bg-white rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalizationSection;
