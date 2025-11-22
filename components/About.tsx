
import React from 'react';
import { Target, Flag, Award, CheckCircle } from 'lucide-react';
import PageHeader from './PageHeader';

const About: React.FC = () => {
  return (
    <section className="bg-white">
      <PageHeader 
        title="Hakkımızda" 
        description="Sağlık ve sosyal hizmet çalışanlarının haklarını korumak, geliştirmek ve onlara daha iyi çalışma koşulları sağlamak amacıyla buradayız."
        badge="Kurumsal"
        image="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      />

      <div id="about-detail" className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-100 rounded-tl-3xl -z-10"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent-100 rounded-br-3xl -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="Sendika Toplantısı" 
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-lg max-w-xs hidden md:block">
                 <p className="text-primary-800 font-bold text-lg">"Birlikte daha güçlüyüz."</p>
                 <p className="text-gray-600 text-sm mt-2">Sağlık çalışanlarının sesi olmaya devam ediyoruz.</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-base text-primary-600 font-bold tracking-wide uppercase mb-2">Biz Kimiz?</h2>
              <h3 className="text-4xl font-extrabold text-gray-900 mb-6">Can Sağlık-Sen: Sağlığın ve Emeğin Güvencesi</h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Can Sağlık-Sen, sağlık ve sosyal hizmet çalışanlarının haklarını korumak, geliştirmek ve onlara daha iyi çalışma koşulları sağlamak amacıyla kurulmuş bağımsız bir sivil toplum kuruluşudur.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Siyasetten bağımsız, üyesinden güç alan sendikacılık anlayışımızla; liyakatin esas alındığı, emeğin karşılığının tam olarak verildiği bir sağlık sistemi için mücadele ediyoruz.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Bağımsız Sendikacılık",
                  "Hukuki Güvence",
                  "Şeffaf Yönetim",
                  "Etkili Temsiliyet"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="text-accent-500 w-5 h-5" />
                    <span className="font-medium text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Misyonumuz</h4>
              <p className="text-gray-600 leading-relaxed">
                Sağlık çalışanlarının ekonomik, sosyal ve özlük haklarını en üst seviyeye çıkarmak, mesleki saygınlığı artırmak ve adil bir çalışma ortamı tesis etmektir.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all duration-300 group">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Flag size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Vizyonumuz</h4>
              <p className="text-gray-600 leading-relaxed">
                Türkiye'nin en güvenilir, en etkili ve çözüm odaklı sağlık sendikası olarak, sağlık politikalarının belirlenmesinde başat rol oynamaktır.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all duration-300 group">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Award size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Değerlerimiz</h4>
              <p className="text-gray-600 leading-relaxed">
                Adalet, liyakat, şeffaflık, dayanışma ve insan onuruna saygı temel değerlerimizdir. Hiçbir ayrım yapmadan tüm sağlık çalışanlarını kucaklıyoruz.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
