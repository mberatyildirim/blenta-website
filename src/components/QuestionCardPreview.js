import React, { useState, useEffect } from 'react';

/**
 * Question Card Preview Component - Tinder-style swipeable question cards
 * Features a mobile phone mockup with horizontally swipeable question cards
 * Includes a curious purple penguin mascot peeking from the corner
 * Uses vanilla JavaScript for smooth horizontal scrolling/swiping motion
 */
const QuestionCardPreview = () => {
  // State for managing the current card index and swipe functionality
  const [currentCard, setCurrentCard] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState(null);
  
  // Question cards data - using real questions from the app
  const questionCards = [
    {
      id: 1,
      question: "Sevgilim bensiz kızlı erkekli alkollü bir ortama gidip eğlenebilir.",
      category: "Ne kadar medenisin?",
      color: "bg-blanta-pink"
    },
    {
      id: 2,
      question: "Partnerinin, eski sevgilisinin doğum gününü kutlamak için mesaj atması aldatmak mı?",
      category: "Aldatmak mı? Değil mi?",
      color: "bg-blanta-purple"
    },
    {
      id: 3,
      question: "Partnerin 10/10 ama sürekli kendini övüyor.",
      category: "10/10 ama...",
      color: "bg-blanta-teal"
    }
  ];

  // Swipe functionality - simplified for Tinder-style cards

  // Swipe to next/previous card
  const swipeToNext = () => {
    if (currentCard < questionCards.length - 1) {
      setCurrentCard(currentCard + 1);
      setSwipeDirection('right');
      setTimeout(() => setSwipeDirection(null), 300);
    }
  };

  const swipeToPrevious = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1);
      setSwipeDirection('left');
      setTimeout(() => setSwipeDirection(null), 300);
    }
  };

  // Auto-scroll to next card every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (currentCard < questionCards.length - 1) {
        setCurrentCard(currentCard + 1);
      } else {
        setCurrentCard(0); // Loop back to first card
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [currentCard, questionCards.length]);

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-blanta-pink opacity-5 rounded-full"></div>
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-blanta-purple opacity-5 rounded-full"></div>
      
      <div className="container mx-auto px-6">
        {/* Section title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-6">
            7900+ Soruyla Sohbete Başla!
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            İlişkilerinize ve arkadaş toplantılarınıza eğlence, derinlik ve merak katın.
          </p>
        </div>

        {/* Tinder-style card stack */}
        <div className="relative max-w-sm mx-auto">
          {/* Card stack container with pink background */}
          <div className="relative w-full h-96 bg-blenta-pink rounded-3xl p-4">
            {questionCards.map((card, index) => {
              const isActive = index === currentCard;
              const isNext = index === currentCard + 1;
              const isPrevious = index === currentCard - 1;
              
              return (
                <div
                  key={card.id}
                  className={`absolute inset-0 transition-all duration-300 transform ${
                    isActive 
                      ? 'z-30 scale-100 opacity-100' 
                      : isNext 
                      ? 'z-20 scale-95 opacity-0 translate-x-2' 
                      : isPrevious
                      ? 'z-10 scale-95 opacity-0 -translate-x-2'
                      : 'z-0 scale-90 opacity-0'
                  } ${swipeDirection === 'right' ? 'translate-x-full' : ''} ${
                    swipeDirection === 'left' ? '-translate-x-full' : ''
                  }`}
                >
                  {/* Tinder-style question card with pink background */}
                  <div className="bg-blanta-pink rounded-3xl p-8 text-white shadow-2xl h-full flex flex-col justify-between">
                    {/* Card header */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                        <span className="text-sm font-medium opacity-90">{card.category}</span>
                      </div>
                    </div>
                    
                    {/* Question text */}
                    <div className="flex-1 flex flex-col items-center justify-center">
                      <h3 className="text-2xl font-bold leading-relaxed text-center">
                        {card.question}
                      </h3>
                    </div>
                    
                    {/* Swipe indicators */}
                    <div className="flex justify-between items-center mt-6">
                      <button
                        onClick={swipeToPrevious}
                        disabled={currentCard === 0}
                        className="flex items-center text-white text-sm opacity-70 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-100 transition-opacity duration-300"
                      >
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Previous</span>
                      </button>
                      <button
                        onClick={swipeToNext}
                        disabled={currentCard === questionCards.length - 1}
                        className="flex items-center text-white text-sm opacity-70 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-100 transition-opacity duration-300"
                      >
                        <span>Next</span>
                        <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Curious Purple Penguin Mascot - peeking from corner */}
          <div className="absolute -bottom-8 -right-8 penguin-bounce">
            <img 
              src="/images/curious-penguin.png" 
              alt="Curious purple penguin mascot"
              className="w-20 h-20 object-contain drop-shadow-lg"
            />
          </div>
        </div>
        
        {/* Call to action text */}
        <div className="text-center mt-12">
          <p className="text-lg text-gray-600">
            Daha fazla soru keşfetmek için sağa sola kaydır! 👆
          </p>
        </div>
      </div>
    </section>
  );
};

export default QuestionCardPreview;