
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Scale, Megaphone, Users, BookOpen, Heart, Briefcase, Shield, MessageCircle, CheckCircle, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { FeatureItem } from '../types';

interface FeatureDetailProps {
  featureId: string;
  onBack: () => void;
}

// Helper to map icon strings to components
const iconMap: { [key: string]: React.ElementType } = {
  "Scale": Scale,
  "Megaphone": Megaphone,
  "Users": Users,
  "BookOpen": BookOpen,
  "Heart": Heart,
  "Briefcase": Briefcase,
  "Shield": Shield
};

const FeatureDetail: React.FC<FeatureDetailProps> = ({ featureId, onBack }) => {
  const [feature, setFeature] = useState<FeatureItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeature = async () => {
      try {
        const data = await api.getFeatureDetail(featureId);
        if (data) setFeature(data);
      } catch (error) {
        console.error("Özellik detayı yüklenemedi:", error);
      } finally {
        setLoading(false);
      }
    };
    loadFeature();
    window.scrollTo(0, 0);
  }, [featureId]);

  if (loading) {
    return (
        <div className="h-screen flex items-center justify-center bg-white">
            <Loader2 className="w-12 h-12 text-accent-600 animate-spin" />
        </div>
    );
  }

  if (!feature) {
    return (
        <div className="h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
            <h2 className="text-2xl font-bold text-gray-900">İçerik Bulunamadı</h2>
            <button onClick={onBack} className="text-primary-600 font-bold hover:underline">Geri Dön</button>
        </div>
    );
  }

  const IconComponent = iconMap[feature.iconName] || Shield;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Hero Section with Image + Dynamic Gradient Overlay */}
      <div className="relative h-[500px] overflow-hidden bg-gray-900">
         
         {/* Background Image */}
         <img 
            src={feature.image} 
            alt={feature.title} 
            className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[2px] scale-105"
         />

         {/* Dynamic Gradient Overlay */}
         <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-70 mix-blend-multiply`}></div>
         <div className="absolute inset-0 bg-black/30"></div>
         
         {/* Abstract Patterns */}
         <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
         
         {/* Nav - Standardized Position */}
        <div className="absolute top-0 left-0 w-full z-30 pt-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto mt-7">
                <button 
                    onClick={onBack}
                    className="group flex items-center gap-2 text-white/80 hover:text-white transition-all duration-300 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/10"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium text-sm">Geri Dön</span>
                </button>
            </div>
        </div>

         {/* Hero Content */}
         <div className="absolute inset-0 flex items-center justify-center z-20 pt-20">
            <div className="text-center text-white max-w-4xl px-4 py-10">
                <div className="inline-flex p-4 bg-white/10 backdrop-blur-xl rounded-2xl mb-8 shadow-2xl border border-white/20 animate-fade-in-up">
                    <IconComponent size={48} className="text-white drop-shadow-md" />
                </div>
                <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 drop-shadow-2xl animate-fade-in-up delay-100 leading-tight">{feature.title}</h1>
                <p className="text-lg md:text-2xl text-white/90 font-light animate-fade-in-up delay-200 max-w-2xl mx-auto leading-relaxed pb-16">{feature.description}</p>
            </div>
         </div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20 pb-24">
          
          {/* Decorative Background Blobs behind the card */}
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-gradient-to-b ${feature.gradient} opacity-5 blur-[100px] -z-10`}></div>

          <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden ring-1 ring-gray-100 relative">
              
              {/* Top Colorful Bar */}
              <div className={`h-3 w-full bg-gradient-to-r ${feature.gradient}`}></div>

              {/* Watermark Icon */}
              <div className="absolute -bottom-20 -right-20 opacity-[0.03] pointer-events-none">
                  <IconComponent size={400} />
              </div>

              <div className="p-10 md:p-16">
                  {/* Dynamic Content */}
                  <div 
                    className={`prose prose-lg md:prose-xl max-w-none text-gray-600 
                        prose-headings:font-bold prose-headings:text-gray-900 prose-headings:tracking-tight
                        prose-h3:text-2xl prose-h3:mt-10 prose-h3:mb-6 prose-h3:pb-2 prose-h3:border-b prose-h3:border-gray-100
                        prose-p:leading-loose prose-p:text-gray-600
                        prose-li:marker:${feature.textColor} prose-li:text-gray-700
                        prose-strong:text-gray-900 prose-strong:font-extrabold
                        prose-blockquote:border-l-4 prose-blockquote:border-${feature.textColor.split('-')[1]}-500 prose-blockquote:bg-gray-50 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:not-italic
                        prose-img:rounded-2xl prose-img:shadow-lg prose-img:my-8
                    `}
                    dangerouslySetInnerHTML={{ __html: feature.content }}
                  />
                  
                  {/* Call to Action Card */}
                  <div className="mt-16 relative overflow-hidden rounded-3xl bg-gray-50 border border-gray-200 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 group hover:border-gray-300 transition-colors">
                      <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${feature.gradient}`}></div>
                      
                      <div className="flex items-start gap-6">
                          <div className={`p-4 rounded-2xl bg-white shadow-sm text-${feature.textColor.split('-')[1]}-600 hidden sm:block`}>
                              <MessageCircle size={32} />
                          </div>
                          <div>
                              <h4 className="text-2xl font-bold text-gray-900 mb-2">Detaylı Bilgi Alın</h4>
                              <p className="text-gray-600">
                                  {feature.title} hizmetimiz hakkında aklınıza takılan soruları temsilcilerimize sorun.
                              </p>
                          </div>
                      </div>

                      <button 
                         onClick={() => { onBack(); setTimeout(() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'}), 100); }}
                         className={`whitespace-nowrap bg-gradient-to-r ${feature.gradient} text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2`}
                      >
                          Bize Ulaşın <CheckCircle size={20} />
                      </button>
                  </div>
              </div>
          </div>
      </div>

    </div>
  );
};

export default FeatureDetail;
