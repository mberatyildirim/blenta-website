import React from 'react';

/**
 * Feature Showcase Component - Displays categories and mini games
 * Simplified version without individual category listings
 * Includes mini games section with enthusiastic orange penguin mascot
 * Uses vibrant colors and engaging visual elements
 */
const FeatureShowcase = () => {
  return (
    <section className="py-20 bg-blanta-gradient relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-40 h-40 bg-white opacity-5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-blanta-teal opacity-10 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-10 w-24 h-24 bg-white opacity-5 rounded-full animate-pulse"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Categories Section - Simplified */}
        <div className="text-center mb-20">
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6">
            14 Farklı Soru Kategorisi
          </h3>
          <p className="text-xl text-white mb-12 max-w-3xl mx-auto opacity-90">
            Randevularınıza, ilişkilerinize ve arkadaş sohbetlerinize eğlence katın! Her kategori anlamlı sohbetler başlatmak için tasarlandı.
          </p>
          
          {/* Simple category showcase */}
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-3xl p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
              <div className="text-center">
                <div className="text-3xl mb-2">💔</div>
                <div className="text-sm font-medium">Aldatmak mı? Değil mi?</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🤢</div>
                <div className="text-sm font-medium">Tiksinir misin? Tiksinmez misin?</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-sm font-medium">10/10 ama...</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🤷</div>
                <div className="text-sm font-medium">Ne kadar medenisin?</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💔</div>
                <div className="text-sm font-medium">Ayrılır mısın? Ayrılmaz mısın?</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💘</div>
                <div className="text-sm font-medium">Etkilenir misin? Etkilenmez misin?</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💕</div>
                <div className="text-sm font-medium">Aşık olsan yapar mıydın?</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">+6 More</div>
                <div className="text-sm font-medium">Kategoriler</div>
              </div>
            </div>
          </div>
        </div>

        {/* Mini Games Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-center lg:text-left">
            <h3 className="text-4xl md:text-5xl font-black text-white mb-6">
              Mini Oyun da Var, Kardeşim!
            </h3>
            <p className="text-xl text-white mb-8 opacity-90 leading-relaxed">
              Sohbetiniz mi düz kaldı? Biraz rekabet ne zarar verir ki? :)
              <br />
              <br />
              Arkadaşlarınızla buzları kıran ve unutulmaz anlar yaratan eğlenceli mini oyunlarla meydan okuyun.
            </p>
            
            {/* Feature highlights */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blanta-teal rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-white font-medium">
                  Hızlı 2 dakikalık oyunlar
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blanta-teal rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-white font-medium">
                  Her grup büyüklüğü için mükemmel
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blanta-teal rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-white font-medium">
                  Anında sohbet başlatıcıları
                </span>
              </div>
            </div>
          </div>
          
          {/* Right side - Mini Game mockup with Orange Penguin */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Mini game mockup */}
            <div className="relative">
              {/* Game screen mockup */}
              <div className="bg-gray-800 rounded-3xl p-4 shadow-2xl w-80">
                <div className="bg-white rounded-2xl p-6">
                  {/* Game header */}
                  <div className="text-center mb-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">Hızlı Meydan Okuma</h4>
                    <p className="text-gray-600">5 tane şey söyle...</p>
                  </div>
                  
                  {/* Game content */}
                  <div className="space-y-3">
                    <div className="bg-blanta-pink text-white p-3 rounded-xl text-center font-semibold">
                      KIRMIZI
                    </div>
                    <div className="bg-gray-100 p-3 rounded-xl text-center text-gray-600">
                      Süre: 30 saniye
                    </div>
                    <div className="bg-blanta-purple text-white p-3 rounded-xl text-center font-semibold">
                      Oyunu Başlat!
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Enthusiastic Orange Penguin Mascot */}
              <div className="absolute -bottom-6 -left-6 penguin-bounce">
                <img 
                  src="/images/excited-penguin.png" 
                  alt="Heyecanlı turuncu penguen"
                  className="w-24 h-24 object-contain drop-shadow-lg"
                />
              </div>
              
              {/* Decorative game elements */}
              <div className="absolute top-4 -right-4 w-6 h-6 bg-yellow-400 rounded-full animate-bounce"></div>
              <div className="absolute bottom-4 -left-4 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;