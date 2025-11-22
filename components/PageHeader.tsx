
import React from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: string;
  image?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, description, badge, image }) => {
  // Default abstract background if no image is provided
  const bgImage = image || "https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=2029&q=80";

  return (
    <div className="relative h-[400px] flex items-center justify-center overflow-hidden bg-gray-900">
        
        {/* Background Image with Parallax-like feel */}
        <div className="absolute inset-0 z-0">
            <img 
                src={bgImage} 
                alt={title} 
                className="w-full h-full object-cover opacity-40 scale-105 blur-[2px]"
            />
            {/* Strong Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-primary-900/60 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-black/30"></div>
            
            {/* Abstract Pattern Overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        </div>

        {/* Abstract Shapes for Depth */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-accent-500 mix-blend-overlay filter blur-3xl opacity-20 animate-pulse pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-500 mix-blend-overlay filter blur-3xl opacity-20 pointer-events-none"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10">
            
            {badge && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-md shadow-lg shadow-black/10 animate-fade-in-up">
                    <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
                    {badge}
                </div>
            )}
            
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight drop-shadow-2xl animate-fade-in-up delay-100">
                {title}
            </h1>
            
            {description && (
                <p className="text-lg md:text-xl text-blue-100 font-light leading-relaxed max-w-3xl mx-auto drop-shadow-md animate-fade-in-up delay-200">
                    {description}
                </p>
            )}
        </div>
        
        {/* Bottom Curve/Fade for smooth transition to content */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent z-20 opacity-10"></div>
    </div>
  );
};

export default PageHeader;
