
import React, { useEffect, useState } from 'react';
import { FileText, Download, Filter, Loader2, Search } from 'lucide-react';
import PageHeader from './PageHeader';
import { api } from '../services/api';
import { LegislationDoc } from '../types';

const Legislation: React.FC = () => {
  const [documents, setDocuments] = useState<LegislationDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('Tümü');

  useEffect(() => {
    const loadDocs = async () => {
      try {
        const data = await api.getLegislation();
        setDocuments(data);
      } catch (error) {
        console.error("Belgeler yüklenemedi:", error);
      } finally {
        setLoading(false);
      }
    };
    loadDocs();
  }, []);

  const categories = ['Tümü', ...Array.from(new Set(documents.map(d => d.category)))];

  const filteredDocuments = filter === 'Tümü' 
    ? documents 
    : documents.filter(d => d.category === filter);

  return (
    <section className="bg-gray-50">
       <PageHeader 
        title="Mevzuat ve Belgeler" 
        description="Çalışma hayatınızı ilgilendiren güncel kanun, yönetmelik, genelge ve sendikal belgeler arşivi."
        badge="Bilgi Bankası"
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
      />

      <div id="legislation" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Belgeler</h2>
              <p className="mt-2 text-gray-600">
                İhtiyacınız olan belgeyi kategoriye göre filtreleyip indirebilirsiniz.
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
               {categories.map(cat => (
                 <button
                   key={cat}
                   onClick={() => setFilter(cat)}
                   className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                     filter === cat
                       ? 'bg-accent-600 text-white shadow-md'
                       : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                   }`}
                 >
                   {cat}
                 </button>
               ))}
            </div>
          </div>

          {loading ? (
             <div className="flex justify-center py-12">
                <Loader2 className="w-10 h-10 text-accent-600 animate-spin" />
             </div>
          ) : (
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredDocuments.length > 0 ? (
                    filteredDocuments.map((doc) => (
                    <div key={doc.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-accent-200 transition-all group flex items-start gap-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-accent-600 group-hover:text-white transition-colors">
                        <FileText size={24} />
                        </div>
                        <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 border border-gray-100 px-1.5 py-0.5 rounded">{doc.category}</span>
                        </div>
                        <h3 className="text-gray-900 font-medium truncate group-hover:text-accent-700 transition-colors" title={doc.title}>{doc.title}</h3>
                        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                            <span>{doc.date}</span>
                            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                            <span>{doc.size}</span>
                        </div>
                        </div>
                        <a href={doc.url} className="text-gray-400 hover:text-accent-600 transition-colors p-1" title="İndir">
                        <Download size={20} />
                        </a>
                    </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        <Search className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                        Bu kategoride belge bulunamadı.
                    </div>
                )}
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default Legislation;
