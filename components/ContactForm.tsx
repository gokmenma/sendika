
import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import PageHeader from './PageHeader';
import { api } from '../services/api';
import { ContactInfo } from '../types';

const ContactForm: React.FC = () => {
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [loadingInfo, setLoadingInfo] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Genel Bilgi',
    message: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    const loadContact = async () => {
        try {
            const data = await api.getContactInfo();
            setContactInfo(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoadingInfo(false);
        }
    };
    loadContact();
  }, []);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!formData.name.trim()) newErrors.name = 'Ad Soyad alanı zorunludur.';
    
    if (!formData.email.trim()) {
        newErrors.email = 'E-Posta alanı zorunludur.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Geçerli bir e-posta adresi giriniz.';
    }

    if (!formData.message.trim()) {
        newErrors.message = 'Mesaj alanı zorunludur.';
    } else if (formData.message.length < 10) {
        newErrors.message = 'Mesajınız en az 10 karakter olmalıdır.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setSubmitStatus('loading');

    try {
        const response = await api.submitContact(formData);
        if (response.success) {
            setSubmitStatus('success');
            setFormData({ name: '', email: '', subject: 'Genel Bilgi', message: '' });
        } else {
            setSubmitStatus('error');
        }
    } catch (error) {
        setSubmitStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { id, value } = e.target;
      setFormData(prev => ({ ...prev, [id]: value }));
      // Clear error when user types
      if (errors[id]) {
          setErrors(prev => ({ ...prev, [id]: '' }));
      }
  };

  return (
    <section className="bg-gray-50">
      <PageHeader 
        title="İletişim" 
        description="Sorularınız, görüşleriniz ve önerileriniz için bize dilediğiniz kanaldan ulaşabilirsiniz."
        badge="Bize Ulaşın"
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      />

      <div id="contact" className="py-20 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
            
            {/* Contact Info */}
            <div className="bg-primary-800 p-10 text-white flex flex-col justify-between relative overflow-hidden">
               <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-10 translate-y-10">
                  <Send size={200} />
               </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-6">İletişim Bilgileri</h3>
                <p className="text-blue-100 mb-8 text-lg">
                  Genel merkezimize aşağıdaki adres ve telefonlardan ulaşabilirsiniz.
                </p>
                
                {loadingInfo ? (
                    <div className="space-y-6 opacity-50 animate-pulse">
                        <div className="h-10 bg-white/20 rounded"></div>
                        <div className="h-10 bg-white/20 rounded"></div>
                        <div className="h-10 bg-white/20 rounded"></div>
                    </div>
                ) : (
                    <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                        <MapPin className="flex-shrink-0 h-6 w-6 text-accent-500 mt-1" />
                        <div>
                        <p className="font-medium">Genel Merkez</p>
                        <p className="text-blue-200 text-sm whitespace-pre-line">{contactInfo?.address}</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <Phone className="flex-shrink-0 h-6 w-6 text-accent-500" />
                        <div>
                        <p className="font-medium">Telefon</p>
                        <p className="text-blue-200 text-sm">{contactInfo?.phone}</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <Mail className="flex-shrink-0 h-6 w-6 text-accent-500" />
                        <div>
                        <p className="font-medium">E-Posta</p>
                        <p className="text-blue-200 text-sm">{contactInfo?.email}</p>
                        </div>
                    </div>
                    </div>
                )}
              </div>

              <div className="mt-12">
                 <p className="text-sm text-blue-300">Sosyal Medya Hesaplarımız</p>
                 <div className="flex space-x-4 mt-4">
                   <a href={contactInfo?.socials.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 cursor-pointer transition">F</a>
                   <a href={contactInfo?.socials.twitter} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 cursor-pointer transition">X</a>
                   <a href={contactInfo?.socials.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 cursor-pointer transition">I</a>
                 </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-10 relative bg-white">
              {submitStatus === 'success' ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-white p-10 text-center animate-in fade-in zoom-in">
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                          <CheckCircle size={40} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Mesajınız İletildi!</h3>
                      <p className="text-gray-600 mb-6">
                          Bizimle iletişime geçtiğiniz için teşekkür ederiz. Mesajınız ilgili birime ulaştı, en kısa sürede dönüş yapacağız.
                      </p>
                      <button 
                        onClick={() => setSubmitStatus('idle')}
                        className="text-primary-600 font-bold hover:underline"
                      >
                          Yeni Mesaj Gönder
                      </button>
                  </div>
              ) : (
                <>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Bize Yazın</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Ad Soyad <span className="text-red-500">*</span></label>
                        <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border bg-white text-gray-900 focus:ring-2 outline-none transition ${errors.name ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-primary-500 focus:border-primary-500'}`}
                        placeholder="Adınız"
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12}/> {errors.name}</p>}
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">E-Posta <span className="text-red-500">*</span></label>
                        <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border bg-white text-gray-900 focus:ring-2 outline-none transition ${errors.email ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-primary-500 focus:border-primary-500'}`}
                        placeholder="ornek@email.com"
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12}/> {errors.email}</p>}
                    </div>
                    </div>
                    
                    <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Konu</label>
                    <select 
                        id="subject" 
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                    >
                        <option>Genel Bilgi</option>
                        <option>Üyelik İşlemleri</option>
                        <option>Hukuki Destek</option>
                        <option>Şikayet / Öneri</option>
                    </select>
                    </div>

                    <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Mesajınız <span className="text-red-500">*</span></label>
                    <textarea
                        id="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border bg-white text-gray-900 focus:ring-2 outline-none transition ${errors.message ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-primary-500 focus:border-primary-500'}`}
                        placeholder="Mesajınızı buraya yazın..."
                    ></textarea>
                    {errors.message && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12}/> {errors.message}</p>}
                    </div>

                    <button
                    type="submit"
                    disabled={submitStatus === 'loading'}
                    className={`w-full relative overflow-hidden group bg-primary-600 text-white py-4 px-6 rounded-lg font-bold transition-all shadow-lg shadow-primary-600/30 hover:shadow-primary-600/50 ${submitStatus === 'loading' ? 'opacity-70 cursor-wait' : 'hover:-translate-y-1'}`}
                    >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        {submitStatus === 'loading' ? (
                            <>
                                <Loader2 size={18} className="animate-spin" /> Gönderiliyor...
                            </>
                        ) : (
                            <>
                                Mesajı Gönder <Send size={18} />
                            </>
                        )}
                    </span>
                    
                    {/* Sliding Shine Effect */}
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                    </button>
                    
                    {submitStatus === 'error' && (
                        <p className="text-center text-sm text-red-600 bg-red-50 p-2 rounded border border-red-100">
                            Bir hata oluştu, lütfen tekrar deneyin.
                        </p>
                    )}
                </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
