
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, Clock, Share2, Tag, ChevronRight, Check } from 'lucide-react';
import { mockNews } from '../data/mockData';

interface NewsDetailProps {
  newsId: number;
  onBack: () => void;
}

const NewsDetail: React.FC<NewsDetailProps> = ({ newsId, onBack }) => {
  const newsItem = mockNews.find(n => n.id === newsId);
  const [copied, setCopied] = useState(false);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleShare = (platform: 'copy' | 'twitter' | 'facebook') => {
    const url = window.location.href;
    const text = newsItem ? `${newsItem.title} - Can Sağlık-Sen` : 'Can Sağlık-Sen Haberleri';

    if (platform === 'copy') {
        navigator.clipboard.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    } else if (platform === 'twitter') {
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'facebook') {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    }
  };

  if (!newsItem) {
    return (
        <div className="min-h-screen pt-32 text-center flex flex-col items-center justify-center bg-gray-50">
            <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Haber Bulunamadı</h2>
                <p className="text-gray-500 mb-6">Aradığınız içeriğe şu anda ulaşılamıyor.</p>
                <button onClick={onBack} className="bg-primary-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors">
                    Ana Sayfaya Dön
                </button>
            </div>
        </div>
    );
  }

  return (
    <article className="bg-white min-h-screen font-sans">
      
      {/* IMMERSIVE HERO SECTION */}
      <div className="relative h-[500px] w-full overflow-hidden bg-gray-900">
        
        {/* Background Image with Blur & Overlay */}
        <div className="absolute inset-0">
            <img 
                src={newsItem.imageUrl} 
                alt="" 
                className="w-full h-full object-cover opacity-40 blur-sm scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-gray-900/60"></div>
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        </div>

        {/* Navigation Bar inside Hero */}
        <div className="absolute top-0 left-0 w-full z-30 pt-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto mt-7">
                <button 
                    onClick={onBack}
                    className="group flex items-center gap-2 text-white/80 hover:text-white transition-all duration-300 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/10"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium text-sm">Haberlere Dön</span>
                </button>
            </div>
        </div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pt-10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Category Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-600/90 text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-lg shadow-accent-600/20 backdrop-blur-sm animate-fade-in-up">
                    <Tag size={12} />
                    {newsItem.category}
                </div>

                {/* Title */}
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight drop-shadow-2xl animate-fade-in-up delay-100">
                    {newsItem.title}
                </h1>

                {/* Meta Data Row */}
                <div className="flex flex-wrap items-center justify-center gap-6 text-blue-100 font-medium text-sm sm:text-base animate-fade-in-up delay-200">
                    <div className="flex items-center gap-2 bg-gray-800/50 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur-sm">
                        <Calendar size={16} className="text-accent-400" />
                        <span>{newsItem.date}</span>
                    </div>
                    <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-gray-500"></div>
                    <div className="flex items-center gap-2">
                        <Clock size={16} className="text-accent-400" />
                        <span>3 dk okuma</span>
                    </div>
                    <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-gray-500"></div>
                    <div className="flex items-center gap-1 text-white/80">
                         <span>Yazar:</span>
                         <span className="text-white font-bold">Basın Birimi</span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* CONTENT CARD SECTION */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-30 mb-20">
         
         {/* Main Card */}
         <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            
            {/* Featured Image (Crisp) */}
            <div className="relative h-[400px] w-full group overflow-hidden bg-gray-200">
                <img 
                    src={newsItem.imageUrl} 
                    alt={newsItem.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                {/* Gradient at bottom of image to blend with text */}
                <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
            </div>

            {/* Article Body */}
            <div className="px-6 py-10 md:px-12 md:py-12">
                
                {/* Breadcrumbs inside card */}
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-8 pb-6 border-b border-gray-100">
                    <span>Ana Sayfa</span>
                    <ChevronRight size={14} />
                    <span>Haberler</span>
                    <ChevronRight size={14} />
                    <span className="text-primary-600 font-medium truncate max-w-[200px]">{newsItem.category}</span>
                </div>

                {/* HTML Content */}
                <div 
                    className="prose prose-lg md:prose-xl max-w-none text-gray-600 prose-headings:text-gray-900 prose-headings:font-bold prose-headings:tracking-tight prose-p:leading-relaxed prose-a:text-accent-600 hover:prose-a:text-accent-700 prose-img:rounded-2xl prose-img:shadow-lg prose-blockquote:border-l-4 prose-blockquote:border-accent-500 prose-blockquote:bg-gray-50 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-li:marker:text-accent-500"
                    dangerouslySetInnerHTML={{ __html: newsItem.content }} 
                />

                {/* Tags & Share */}
                <div className="mt-16 pt-8 border-t border-gray-100">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        
                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                            {['Sağlık', 'Sendika', 'Gündem', 'Mevzuat'].map((tag) => (
                                <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-md text-sm font-medium hover:bg-gray-200 cursor-pointer transition-colors">
                                    #{tag}
                                </span>
                            ))}
                        </div>

                        {/* Share Buttons */}
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-gray-900 uppercase tracking-wide mr-2">Paylaş:</span>
                            
                            {/* Copy Link */}
                            <button 
                                onClick={() => handleShare('copy')}
                                title="Bağlantıyı Kopyala"
                                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${copied ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white'}`}
                            >
                                {copied ? <Check size={18} /> : <Share2 size={18} />}
                            </button>
                            
                            {/* Twitter / X */}
                            <button 
                                onClick={() => handleShare('twitter')}
                                title="X'te Paylaş"
                                className="w-10 h-10 rounded-full bg-gray-100 text-gray-900 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                            </button>

                            {/* Facebook */}
                            <button 
                                onClick={() => handleShare('facebook')}
                                title="Facebook'ta Paylaş"
                                className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all duration-300"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
         </div>
      </div>
    </article>
  );
};

export default NewsDetail;
