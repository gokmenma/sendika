
import React, { useState, useEffect } from 'react';
import { Plus, Minus, HelpCircle, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { FAQItem } from '../types';

const FAQ: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const loadFaqs = async () => {
      try {
        const data = await api.getFAQ();
        setFaqs(data);
      } catch (error) {
        console.error("SSS yüklenemedi:", error);
      } finally {
        setLoading(false);
      }
    };
    loadFaqs();
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-10 left-10 opacity-5 text-gray-900 transform -rotate-12">
            <HelpCircle size={200} />
         </div>
         <div className="absolute bottom-10 right-10 opacity-5 text-accent-600 transform rotate-12">
            <HelpCircle size={150} />
         </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-gray-600 text-xs font-bold uppercase tracking-widest mb-4">
             <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
             Merak Edilenler
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">
            Sıkça Sorulan <span className="text-accent-600">Sorular</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Üyelik süreçleri ve sendikal haklarınızla ilgili en çok merak edilen konuları sizin için derledik.
          </p>
        </div>

        {/* Accordion */}
        {loading ? (
            <div className="flex justify-center">
                <Loader2 className="w-10 h-10 text-accent-600 animate-spin" />
            </div>
        ) : (
            <div className="space-y-4">
            {faqs.map((faq, index) => (
                <div 
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 ${
                    openIndex === index 
                    ? 'bg-white border-accent-200 shadow-xl shadow-accent-100' 
                    : 'bg-gray-50 border-gray-100 hover:bg-white hover:border-gray-200 hover:shadow-md'
                }`}
                >
                <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus:outline-none"
                >
                    <span className={`text-lg font-bold transition-colors duration-300 ${openIndex === index ? 'text-accent-700' : 'text-gray-800'}`}>
                    {faq.question}
                    </span>
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === index ? 'bg-accent-600 text-white rotate-180' : 'bg-white text-gray-400 shadow-sm border border-gray-100'
                    }`}>
                    {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                </button>
                
                <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100/50 pt-4">
                    {faq.answer}
                    </div>
                </div>
                </div>
            ))}
            </div>
        )}

        {/* Support CTA */}
        <div className="mt-12 text-center bg-gray-50 rounded-2xl p-8 border border-gray-100">
           <h3 className="text-lg font-bold text-gray-900 mb-2">Başka bir sorunuz mu var?</h3>
           <p className="text-gray-600 mb-6">Ekibimiz size yardımcı olmaktan mutluluk duyar.</p>
           <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-gray-900 hover:bg-gray-800 transition-colors shadow-lg"
           >
             Bize Ulaşın
           </button>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
