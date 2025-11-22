
import React, { useState, useEffect, useMemo } from 'react';
import { Calendar, Clock, Search, Filter, ArrowUpDown, ChevronRight, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { NewsItem } from '../types';

const categories = ["Tümü", "Gündem", "Mevzuat", "Etkinlik", "Duyuru"];

interface NewsProps {
    onNewsClick?: (id: number) => void;
}

// Helper to parse Turkish date string roughly for sorting
const parseTurkishDate = (dateStr: string) => {
  const months: { [key: string]: number } = {
    "Ocak": 0, "Şubat": 1, "Mart": 2, "Nisan": 3, "Mayıs": 4, "Haziran": 5,
    "Temmuz": 6, "Ağustos": 7, "Eylül": 8, "Ekim": 9, "Kasım": 10, "Aralık": 11
  };
  const parts = dateStr.split(' ');
  if(parts.length < 3) return 0;
  const day = parseInt(parts[0]);
  const month = months[parts[1]] || 0;
  const year = parseInt(parts[2]);
  return new Date(year, month, day).getTime();
};

const News: React.FC<NewsProps> = ({ onNewsClick }) => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  useEffect(() => {
    const loadNews = async () => {
      try {
        const data = await api.getNews();
        setNews(data);
      } catch (error) {
        console.error("Haberler yüklenirken hata oluştu:", error);
      } finally {
        setLoading(false);
      }
    };
    loadNews();
  }, []);

  const filteredNews = useMemo(() => {
    return news
      .filter((item) => {
        const matchesCategory = selectedCategory === "Tümü" || item.category === selectedCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.summary.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        const dateA = parseTurkishDate(a.date);
        const dateB = parseTurkishDate(b.date);
        return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
      });
  }, [news, selectedCategory, searchQuery, sortOrder]);

  return (
    <section id="news" className="pt-32 pb-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
           <h2 className="text-base text-primary-600 font-bold tracking-wide uppercase">Haber Merkezi</h2>
           <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
             <span className="animate-gradient-text bg-gradient-to-r from-accent-700 via-accent-500 to-accent-700">
               Gündem ve Duyurular
             </span>
           </p>
           <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
             Sendikamızdan en son haberler, mevzuat değişiklikleri ve etkinliklerimiz.
           </p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Search */}
          <div className="relative w-full md:w-1/3">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Haberlerde ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition duration-150 ease-in-out sm:text-sm"
            />
          </div>

          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            <Filter size={18} className="text-gray-400 flex-shrink-0 mr-2" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 w-full md:w-auto">
             <button 
               onClick={() => setSortOrder(prev => prev === 'newest' ? 'oldest' : 'newest')}
               className="flex items-center justify-center gap-2 w-full md:w-auto px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
             >
                <ArrowUpDown size={16} />
                {sortOrder === 'newest' ? 'Önce En Yeni' : 'Önce En Eski'}
             </button>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
             <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-96 animate-pulse">
                        <div className="h-52 bg-gray-200"></div>
                        <div className="p-6 space-y-4">
                            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-full"></div>
                            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                        </div>
                    </div>
                ))}
             </div>
        ) : (
            /* News Grid */
            filteredNews.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredNews.map((item) => (
                <article 
                    key={item.id} 
                    onClick={() => onNewsClick && onNewsClick(item.id)}
                    className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 h-full hover:-translate-y-1 cursor-pointer"
                >
                    <div className="flex-shrink-0 overflow-hidden h-52 relative">
                    <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-gray-900/0 transition-colors z-10" />
                    <img 
                        className="h-full w-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" 
                        src={item.imageUrl} 
                        alt={item.title} 
                    />
                    <div className="absolute top-4 left-4 z-20">
                        <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-white/90 backdrop-blur-sm text-primary-700 shadow-sm">
                            {item.category}
                        </span>
                    </div>
                    </div>
                    
                    <div className="flex-1 p-6 flex flex-col">
                    <div className="flex items-center text-xs font-medium text-gray-500 mb-4 gap-3">
                        <div className="flex items-center bg-gray-100 px-2 py-1 rounded-md">
                            <Calendar size={14} className="mr-1.5 text-primary-500"/>
                            <time>{item.date}</time>
                        </div>
                    </div>
                    
                    <div className="block group/title">
                        <h3 className="text-xl font-bold text-gray-900 group-hover/title:text-primary-600 transition-colors line-clamp-2 leading-tight">
                        {item.title}
                        </h3>
                        <p className="mt-3 text-base text-gray-500 line-clamp-3 leading-relaxed">
                        {item.summary}
                        </p>
                    </div>

                    <div className="mt-auto pt-6 flex items-center justify-between border-t border-gray-100">
                        <div className="flex items-center text-xs text-gray-400 font-medium">
                            <Clock size={14} className="mr-1" />
                            <span>3 dk okuma</span>
                        </div>
                        <button className="text-primary-600 font-bold text-sm hover:text-primary-700 flex items-center gap-1 transition-all group-hover:translate-x-1">
                            Devamını Oku <ChevronRight size={16} />
                        </button>
                    </div>
                    </div>
                </article>
                ))}
            </div>
            ) : (
            <div className="text-center py-20">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="text-gray-400" size={32} />
                </div>
                <h3 className="text-lg font-medium text-gray-900">Sonuç Bulunamadı</h3>
                <p className="text-gray-500 mt-1">Arama kriterlerinize uygun haber bulunmamaktadır.</p>
                <button 
                    onClick={() => {setSearchQuery(""); setSelectedCategory("Tümü");}}
                    className="mt-4 text-primary-600 hover:text-primary-700 font-medium"
                >
                    Filtreleri Temizle
                </button>
            </div>
            )
        )}
      </div>
    </section>
  );
};

export default News;
