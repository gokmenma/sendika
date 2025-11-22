
import React, { useEffect, useState } from 'react';
import { Scale, Users, Heart, BookOpen, Megaphone, Briefcase, ArrowRight, Shield, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { FeatureItem } from '../types';

interface FeaturesProps {
    onFeatureClick: (id: string) => void;
}

// Helper to map icon strings to components (Need this in both files or shared)
const iconMap: { [key: string]: React.ElementType } = {
  "Scale": Scale,
  "Megaphone": Megaphone,
  "Users": Users,
  "BookOpen": BookOpen,
  "Heart": Heart,
  "Briefcase": Briefcase,
  "Shield": Shield
};

const Features: React.FC<FeaturesProps> = ({ onFeatureClick }) => {
  const [features, setFeatures] = useState<FeatureItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeatures = async () => {
      try {
        const data = await api.getFeatures();
        setFeatures(data);
      } catch (error) {
        console.error("Özellikler yüklenemedi:", error);
      } finally {
        setLoading(false);
      }
    };
    loadFeatures();
  }, []);

  return (
    <section id="features" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-200/30 blur-3xl animate-pulse"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-red-200/30 blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm text-primary-700 text-sm font-bold tracking-wide mb-6 animate-fade-in-up">
            <Shield size={16} className="text-accent-500" />
            <span>GÜÇLÜ SENDİKA, GÜÇLÜ ÇALIŞAN</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-6">
            Neden <span className="bg-gradient-to-r from-accent-800 via-accent-600 to-accent-800 bg-clip-text text-transparent animate-gradient-text">Can Sağlık-Sen?</span>
          </h2>
          <p className="max-w-2xl mx-auto text-xl text-gray-600 leading-relaxed">
            Klasik sendikacılık anlayışını yıktık. Sadece üye yapan değil, <span className="font-semibold text-gray-900">üyesi için savaşan</span> bir yapı inşa ettik.
          </p>
        </div>

        {/* Grid */}
        {loading ? (
            <div className="flex justify-center py-20">
                <Loader2 className="w-12 h-12 text-accent-600 animate-spin" />
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
                const IconComponent = iconMap[feature.iconName] || Shield;
                return (
                    <div 
                    key={index} 
                    onClick={() => onFeatureClick(feature.id)}
                    className="group relative bg-white rounded-[2rem] p-8 border border-gray-100 hover:border-transparent transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                    >
                    {/* Hover Glow Effect */}
                    <div className={`absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${feature.gradient} blur-xl -z-10 translate-y-4`}></div>
                    
                    {/* Card Content Container for White Background on Hover */}
                    <div className="absolute inset-0 rounded-[2rem] bg-white ring-1 ring-gray-100 group-hover:ring-0 transition-all duration-300 -z-0"></div>

                    <div className="relative z-10">
                        {/* Header: Icon & Number */}
                        <div className="flex justify-between items-start mb-8">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                            <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-6xl font-black text-gray-100 select-none font-serif italic group-hover:text-gray-50 transition-colors duration-300">
                            {feature.id}
                        </span>
                        </div>
                        
                        {/* Text */}
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-700 transition-all">
                        {feature.title}
                        </h3>
                        
                        <p className="text-gray-500 leading-relaxed mb-8 group-hover:text-gray-600 transition-colors line-clamp-3">
                        {feature.description}
                        </p>
                        
                        {/* Action */}
                        <div className="flex items-center justify-between pt-6 border-t border-gray-50 group-hover:border-gray-100 transition-colors">
                        <span className={`text-sm font-bold ${feature.textColor} opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500`}>
                            Detayları Gör
                        </span>
                        <div className={`p-2 rounded-full bg-gray-50 text-gray-400 group-hover:bg-gradient-to-r ${feature.gradient} group-hover:text-white transition-all duration-500 transform group-hover:rotate-[-45deg]`}>
                            <ArrowRight size={20} />
                        </div>
                        </div>
                    </div>
                    </div>
                );
            })}
            </div>
        )}
      </div>
    </section>
  );
};

export default Features;
