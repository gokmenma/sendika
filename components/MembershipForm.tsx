
import React, { useState } from 'react';
import { User, Building, Phone, CheckCircle, ArrowRight, FileSignature, MapPin, Mail, Briefcase, Info, Loader2, Home } from 'lucide-react';

interface MembershipFormProps {
    onNavigate?: (page: string) => void;
}

const MembershipForm: React.FC<MembershipFormProps> = ({ onNavigate }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    tcNo: '',
    name: '',
    surname: '',
    birthDate: '',
    phone: '',
    email: '',
    city: '',
    district: '',
    institution: '',
    title: '',
    staffType: '4A',
    kvkk: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Start loading state
    setIsSubmitting(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // End loading and show success
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Scroll to top to see the success message
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSuccess) {
    return (
        <section className="pt-32 pb-24 bg-gray-50 min-h-screen flex items-center justify-center">
            <div className="max-w-md w-full mx-4">
                <div className="bg-white rounded-3xl shadow-2xl p-8 text-center border border-gray-100 animate-in zoom-in-95 duration-500">
                    <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={48} strokeWidth={3} />
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 mb-2">Başvurunuz Alındı!</h2>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                        Can Sağlık-Sen ailesine katılım talebiniz bize ulaştı. Temsilcilerimiz en kısa sürede <strong>{formData.phone}</strong> numaralı telefondan sizinle iletişime geçecektir.
                    </p>
                    
                    <div className="space-y-3">
                        <button 
                            onClick={() => onNavigate ? onNavigate('home') : window.location.reload()}
                            className="w-full bg-primary-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-600/30 hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                        >
                           <Home size={20} /> Ana Sayfaya Dön
                        </button>
                        <button 
                            onClick={() => window.location.reload()}
                            className="w-full bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                        >
                            Yeni Başvuru Yap
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
  }

  return (
    <section className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Text */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">
            Büyük Ailemize <span className="animate-gradient-text bg-gradient-to-r from-accent-700 via-accent-500 to-accent-700">Katılın</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Haklarınız için mücadele eden güçlü bir sendikanın parçası olun. 
            Geleceğinizi birlikte inşa edelim.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative">
          
          {/* Modern Header Design */}
          <div className="relative h-64 bg-gray-900 overflow-hidden">
             {/* Gradient Background */}
             <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-primary-900 to-gray-800 opacity-90"></div>
             
             {/* Abstract Shapes */}
             <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-accent-500 mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
             <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-600 mix-blend-multiply filter blur-3xl opacity-20"></div>
             
             {/* Header Content */}
             <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-12 z-10">
                <div className="flex items-start justify-between">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-blue-200 text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md">
                            <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
                            Ön Başvuru
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-3">
                            Üyelik Başvuru Formu
                        </h2>
                        <p className="text-blue-100 mt-4 max-w-xl text-lg font-light leading-relaxed">
                            Aşağıdaki formu eksiksiz doldurarak üyelik işleminizi başlatabilirsiniz. Temsilcilerimiz en kısa sürede sizinle iletişime geçecektir.
                        </p>
                    </div>
                    <div className="hidden md:block text-white/10 transform rotate-12">
                        <FileSignature size={140} />
                    </div>
                </div>
             </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-12">
            
            {/* Section 1: Personal Info */}
            <div className="relative">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-primary-600 shadow-sm border border-blue-100">
                    <User size={24} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-gray-900">Kişisel Bilgiler</h3>
                    <p className="text-sm text-gray-500">Kimlik ve genel bilgileriniz</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-1 md:col-span-2">
                    <label htmlFor="tcNo" className="block text-sm font-semibold text-gray-700 mb-2">T.C. Kimlik No <span className="text-accent-600">*</span></label>
                    <input 
                      required
                      maxLength={11}
                      minLength={11}
                      type="text" 
                      name="tcNo" 
                      value={formData.tcNo} 
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all duration-200 outline-none placeholder-gray-400 font-medium" 
                      placeholder="11 haneli kimlik numaranız" 
                    />
                </div>
                <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Ad <span className="text-accent-600">*</span></label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all duration-200 outline-none font-medium" 
                    />
                </div>
                <div>
                    <label htmlFor="surname" className="block text-sm font-semibold text-gray-700 mb-2">Soyad <span className="text-accent-600">*</span></label>
                    <input 
                      required
                      type="text" 
                      name="surname"
                      value={formData.surname}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all duration-200 outline-none font-medium" 
                    />
                </div>
                <div>
                    <label htmlFor="birthDate" className="block text-sm font-semibold text-gray-700 mb-2">Doğum Tarihi</label>
                    <input 
                      type="date" 
                      name="birthDate"
                      value={formData.birthDate}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all duration-200 outline-none text-gray-600" 
                    />
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100"></div>

            {/* Section 2: Contact Info */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-100">
                    <Phone size={24} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-gray-900">İletişim Bilgileri</h3>
                    <p className="text-sm text-gray-500">Size ulaşabileceğimiz kanallar</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Cep Telefonu <span className="text-accent-600">*</span></label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Phone size={18} className="text-gray-400" />
                        </div>
                        <input 
                        required
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition-all duration-200 outline-none font-medium" 
                        placeholder="0555 555 55 55"
                        />
                    </div>
                </div>
                <div className="relative">
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">E-Posta</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Mail size={18} className="text-gray-400" />
                        </div>
                        <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition-all duration-200 outline-none font-medium" 
                        placeholder="ornek@mail.com"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2">İl <span className="text-accent-600">*</span></label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <MapPin size={18} className="text-gray-400" />
                        </div>
                        <select 
                        required
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition-all duration-200 outline-none bg-none font-medium appearance-none"
                        >
                            <option value="">Şehir Seçiniz</option>
                            <option value="Ankara">Ankara</option>
                            <option value="İstanbul">İstanbul</option>
                            <option value="İzmir">İzmir</option>
                            <option value="Diğer">Diğer</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label htmlFor="district" className="block text-sm font-semibold text-gray-700 mb-2">İlçe</label>
                    <input 
                      type="text" 
                      name="district"
                      value={formData.district}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition-all duration-200 outline-none font-medium" 
                    />
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100"></div>

            {/* Section 3: Work Info */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 shadow-sm border border-orange-100">
                    <Briefcase size={24} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-gray-900">Görev Yeri Bilgileri</h3>
                    <p className="text-sm text-gray-500">Kurum ve kadro detayları</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-1 md:col-span-2">
                    <label htmlFor="institution" className="block text-sm font-semibold text-gray-700 mb-2">Kurum Adı <span className="text-accent-600">*</span></label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Building size={18} className="text-gray-400" />
                        </div>
                        <input 
                        required
                        type="text" 
                        name="institution"
                        value={formData.institution}
                        onChange={handleChange}
                        className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-orange-100 focus:border-orange-500 transition-all duration-200 outline-none font-medium" 
                        placeholder="Örn: Ankara Şehir Hastanesi"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">Ünvan / Kadro <span className="text-accent-600">*</span></label>
                    <input 
                      required
                      type="text" 
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-orange-100 focus:border-orange-500 transition-all duration-200 outline-none font-medium" 
                      placeholder="Örn: Hemşire"
                    />
                </div>
                <div>
                    <label htmlFor="staffType" className="block text-sm font-semibold text-gray-700 mb-2">Kadro Tipi</label>
                     <select 
                      name="staffType"
                      value={formData.staffType}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-orange-100 focus:border-orange-500 transition-all duration-200 outline-none bg-none font-medium"
                    >
                        <option value="4A">4/A (Kadrolu)</option>
                        <option value="4B">4/B (Sözleşmeli)</option>
                        <option value="4C">4/C</option>
                        <option value="4D">4/D (İşçi)</option>
                    </select>
                </div>
              </div>
            </div>

            {/* Footer / Submit */}
            <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100">
               <div className="flex items-start gap-3 mb-8">
                 <div className="pt-0.5">
                    <input 
                        type="checkbox" 
                        id="kvkk" 
                        name="kvkk" 
                        checked={formData.kvkk}
                        onChange={handleCheckboxChange}
                        className="h-5 w-5 text-accent-600 focus:ring-accent-500 border-gray-300 rounded cursor-pointer" 
                        required
                    />
                 </div>
                 <label htmlFor="kvkk" className="text-sm text-gray-600 cursor-pointer leading-relaxed">
                    <span className="font-semibold text-gray-900">Aydınlatma Metni</span>'ni okudum. Kişisel verilerimin KVKK kapsamında işlenmesini, sendika tüzüğünü kabul ettiğimi ve üyeliğimin başlatılmasını onaylıyorum.
                 </label>
               </div>

               <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full group relative bg-gradient-to-r from-accent-600 to-accent-500 text-white text-lg font-bold py-5 px-8 rounded-xl hover:shadow-xl hover:shadow-accent-600/30 transition-all duration-300 overflow-hidden ${isSubmitting ? 'opacity-80 cursor-wait' : 'hover:-translate-y-1'}`}
              >
                {isSubmitting ? (
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        <Loader2 size={22} className="animate-spin" />
                        İŞLEM YAPILIYOR...
                    </span>
                ) : (
                    <>
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            BAŞVURUYU TAMAMLA 
                            <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                    </>
                )}
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
                 <Info size={14} />
                 <span>Form verileriniz 256-bit SSL ile şifrelenerek korunmaktadır.</span>
              </div>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
};

export default MembershipForm;
