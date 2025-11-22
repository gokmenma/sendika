
import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, FileText, Mic, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { Slide } from '../types';

interface HeroProps {
    onNavigate: (page: string) => void;
    onSlideClick: (id: number) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate, onSlideClick }) => {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Fetch Slides on Mount
  useEffect(() => {
    const loadSlides = async () => {
      try {
        const data = await api.getSlides();
        setSlides(data);
      } catch (error) {
        console.error("Slider yüklenirken hata oluştu:", error);
      } finally {
        setLoading(false);
      }
    };
    loadSlides();
  }, []);

  // Auto slide
  useEffect(() => {
    if (slides.length === 0) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [currentSlide, slides.length]);

  const nextSlide = () => {
    if (isAnimating || slides.length === 0) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating || slides.length === 0) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handlePrimaryAction = (slide: Slide) => {
      if (slide.actionType === 'detail') {
          onSlideClick(slide.id);
      } else if (slide.actionType === 'external') {
          window.open(slide.linkPrimary, '_blank');
      } else if (slide.actionType === 'internal') {
          onNavigate(slide.linkPrimary);
      }
  };

  const getIconForBadge = (badge: string) => {
    if (badge.includes("Mevzuat")) return <FileText size={16} />;
    if (badge.includes("Son Dakika")) return <Mic size={16} />;
    return <ShieldCheck size={16} />;
  };

  if (loading) {
    return (
      <div className="h-screen bg-gray-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-accent-600 animate-spin" />
          <p className="text-gray-400 text-sm animate-pulse">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (slides.length === 0) return null;

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center overflow-hidden bg-gray-900">
      
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Image with Dynamic Scale Effect */}
          <div className={`absolute inset-0 transform transition-transform duration-[8000ms] ease-linear ${index === currentSlide ? 'scale-125' : 'scale-100'}`}>
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Gradient Overlay - Added Red Tint (accent-900) to the dark gradient for atmosphere */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/70 to-accent-900/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className={`md:w-2/3 lg:w-1/2 space-y-8 transform transition-all duration-1000 delay-300 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white backdrop-blur-md text-sm font-bold tracking-wide animate-fade-in">
                  <span className="text-accent-500">{getIconForBadge(slide.badge)}</span>
                  <span>{slide.badge}</span>
                </div>
                
                {/* Title - Made RED (accent-600) much more distinct in the gradient */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight drop-shadow-lg">
                  <span className="bg-gradient-to-r from-white via-accent-600 to-white bg-clip-text text-transparent animate-gradient-text bg-[length:200%_auto]">
                    {slide.title}
                  </span>
                </h1>
                
                {/* Description */}
                <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-2xl">
                  {slide.description}
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button 
                    onClick={() => handlePrimaryAction(slide)}
                    className="relative overflow-hidden group bg-accent-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl shadow-accent-600/30 hover:-translate-y-1 hover:shadow-accent-600/50 flex items-center justify-center gap-2"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                        {slide.buttonPrimary}
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                  </button>
                  
                  {slide.buttonSecondary && (
                    <button 
                        onClick={() => slide.linkSecondary && onNavigate(slide.linkSecondary)}
                        className="group px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-lg font-bold text-lg transition-all hover:border-white/50"
                    >
                      {slide.buttonSecondary}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <div className="absolute bottom-8 left-0 w-full z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
           {/* Dots */}
           <div className="flex space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === currentSlide ? 'w-12 bg-accent-500' : 'w-3 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex space-x-2 hidden sm:flex">
            <button 
                onClick={prevSlide}
                className="p-3 rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/20 backdrop-blur-sm transition-all active:scale-95"
            >
                <ChevronLeft size={24} />
            </button>
            <button 
                onClick={nextSlide}
                className="p-3 rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/20 backdrop-blur-sm transition-all active:scale-95"
            >
                <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
