
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Share2, Tag, ChevronRight, Check, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { Slide } from '../types';

interface SlideDetailProps {
  slideId: number;
  onBack: () => void;
}

const SlideDetail: React.FC<SlideDetailProps> = ({ slideId, onBack }) => {
  const [slide, setSlide] = useState<Slide | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const loadSlide = async () => {
      try {
        const data = await api.getSlide(slideId);
        if (data) setSlide(data);
      } catch (error) {
        console.error("Slide detayı yüklenemedi:", error);
      } finally {
        setLoading(false);
      }
    };
    loadSlide();
    window.scrollTo(0, 0);
  }, [slideId]);

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    });
  };

  if (loading) {
    return (
        <div className="h-screen flex items-center justify-center bg-gray-900">
            <Loader2 className="w-12 h-12 text-accent-600 animate-spin" />
        </div>
    );
  }

  if (!slide) {
    return (
        <div className="h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
            <h2 className="text-2xl font-bold text-gray-900">İçerik Bulunamadı</h2>
            <button onClick={onBack} className="text-primary-600 font-bold hover:underline">Ana Sayfaya Dön</button>
        </div>
    );
  }

  return (
    <article className="bg-white min-h-screen font-sans">
      
      {/* IMMERSIVE HERO */}
      <div className="relative h-[600px] w-full overflow-hidden bg-gray-900">
        
        {/* Background */}
        <div className="absolute inset-0">
            <img 
                src={slide.image} 
                alt="" 
                className="w-full h-full object-cover opacity-60 blur-sm scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
        </div>

        {/* Nav */}
        <div className="absolute top-0 left-0 w-full z-30 pt-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto mt-7">
                <button 
                    onClick={onBack}
                    className="group flex items-center gap-2 text-white/80 hover:text-white transition-all duration-300 bg-black/30 hover:bg-black/50 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/10"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium text-sm">Ana Sayfaya Dön</span>
                </button>
            </div>
        </div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pt-10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-600 text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-lg shadow-accent-600/30 animate-fade-in-up">
                    <Tag size={12} />
                    {slide.badge}
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight drop-shadow-2xl animate-fade-in-up delay-100">
                    {slide.title}
                </h1>
                
                {/* Description */}
                <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto font-light animate-fade-in-up delay-200">
                    {slide.description}
                </p>
            </div>
        </div>
      </div>

      {/* CONTENT CARD */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-30 mb-20">
         <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 min-h-[400px]">
            <div className="px-6 py-10 md:px-12 md:py-12">
                
                {/* HTML Content */}
                <div 
                    className="prose prose-lg md:prose-xl max-w-none text-gray-600 prose-headings:text-gray-900 prose-headings:font-bold prose-p:leading-relaxed prose-a:text-accent-600 prose-li:marker:text-accent-500"
                    dangerouslySetInnerHTML={{ __html: slide.content || '<p>İçerik hazırlanıyor...</p>' }} 
                />

                {/* Action Footer */}
                <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between items-center">
                     <div className="text-sm text-gray-500">
                        Bu kampanya/duyuru <strong>Can Sağlık-Sen</strong> tarafından oluşturulmuştur.
                     </div>
                     <button 
                        onClick={handleShare}
                        className="flex items-center gap-2 text-primary-600 font-bold hover:bg-primary-50 px-4 py-2 rounded-lg transition-colors"
                     >
                        {copied ? <Check size={18} /> : <Share2 size={18} />}
                        {copied ? 'Kopyalandı' : 'Paylaş'}
                     </button>
                </div>
            </div>
         </div>
      </div>
    </article>
  );
};

export default SlideDetail;
