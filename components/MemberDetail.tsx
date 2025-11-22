
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Mail, Twitter, Linkedin, Facebook, Instagram, Quote, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { BoardMember } from '../types';
import Logo from './Logo';

interface MemberDetailProps {
  memberId: number;
  onBack: () => void;
}

const MemberDetail: React.FC<MemberDetailProps> = ({ memberId, onBack }) => {
  const [member, setMember] = useState<BoardMember | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMember = async () => {
      try {
        const data = await api.getBoardMember(memberId);
        if (data) setMember(data);
      } catch (error) {
        console.error("Üye detayı yüklenemedi:", error);
      } finally {
        setLoading(false);
      }
    };
    loadMember();
    window.scrollTo(0, 0);
  }, [memberId]);

  if (loading) {
    return (
        <div className="h-screen flex items-center justify-center bg-white">
            <Loader2 className="w-12 h-12 text-accent-600 animate-spin" />
        </div>
    );
  }

  if (!member) {
    return (
        <div className="h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
            <h2 className="text-2xl font-bold text-gray-900">Kişi Bulunamadı</h2>
            <button onClick={onBack} className="text-primary-600 font-bold hover:underline">Geri Dön</button>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Header / Hero Section */}
      <div className="relative bg-gray-900 pb-32 pt-40 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        
        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-600/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -ml-20 -mb-20"></div>

        {/* Navigation Bar inside Hero (Fixed Position like NewsDetail) */}
        <div className="absolute top-0 left-0 w-full z-30 pt-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto mt-7">
                <button 
                    onClick={onBack}
                    className="group flex items-center gap-2 text-white/80 hover:text-white transition-all duration-300 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/10"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium text-sm">Yönetime Dön</span>
                </button>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
             
             <div className="flex flex-col md:flex-row items-center gap-10 mt-8">
                {/* Profile Image (3D Logo) */}
                <div className="flex-shrink-0">
                    <div className="w-48 h-48 md:w-64 md:h-64 relative">
                        <div className="absolute inset-0 bg-white rounded-full opacity-5 blur-xl"></div>
                        <div className="relative w-full h-full drop-shadow-2xl filter contrast-125">
                           <Logo className="w-full h-full" />
                        </div>
                    </div>
                </div>

                {/* Text Info */}
                <div className="text-center md:text-left text-white">
                    <div className="inline-block px-3 py-1 rounded-full bg-accent-600/80 border border-accent-400/50 text-xs font-bold uppercase tracking-wider mb-4">
                        Yönetim Kurulu
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-2">{member.name}</h1>
                    <p className="text-xl md:text-2xl text-blue-200 font-light">{member.role}</p>
                    
                    {/* Quick Stats / Intro */}
                    <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
                        <div className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm max-w-xs">
                            <Quote size={24} className="text-accent-400 mb-2 opacity-50" />
                            <p className="text-sm text-gray-300 italic">"{member.bio}"</p>
                        </div>
                    </div>
                </div>
             </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 pb-20">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              <div className="p-8 md:p-12">
                  
                  {/* Content Body */}
                  <div className="prose prose-lg max-w-none text-gray-600
                        prose-headings:text-gray-900 prose-headings:font-bold
                        prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-h3:text-primary-700
                        prose-li:marker:text-accent-500
                  ">
                      {member.content ? (
                          <div dangerouslySetInnerHTML={{ __html: member.content }} />
                      ) : (
                          <p>Detaylı biyografi bilgisi bulunmamaktadır.</p>
                      )}
                  </div>

                  {/* Contact / Socials */}
                  <div className="mt-12 pt-8 border-t border-gray-100">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">İletişim Kanalları</h3>
                      <div className="flex flex-wrap gap-4">
                          {member.socials?.email && (
                              <a href={member.socials.email} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors font-medium">
                                  <Mail size={18} /> E-Posta Gönder
                              </a>
                          )}
                          {member.socials?.twitter && (
                              <a href={member.socials.twitter} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-blue-400 transition-colors font-medium">
                                  <Twitter size={18} /> Twitter
                              </a>
                          )}
                          {member.socials?.linkedin && (
                              <a href={member.socials.linkedin} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium">
                                  <Linkedin size={18} /> LinkedIn
                              </a>
                          )}
                          {member.socials?.facebook && (
                              <a href={member.socials.facebook} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors font-medium">
                                  <Facebook size={18} /> Facebook
                              </a>
                          )}
                          {member.socials?.instagram && (
                              <a href={member.socials.instagram} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-pink-50 hover:text-pink-600 transition-colors font-medium">
                                  <Instagram size={18} /> Instagram
                              </a>
                          )}
                      </div>
                  </div>

                  {/* Bottom Action Button */}
                  <div className="mt-10 pt-8 border-t border-gray-100 flex justify-center">
                      <button 
                        onClick={onBack}
                        className="group flex items-center gap-3 px-8 py-4 bg-gray-900 text-white text-lg rounded-xl font-bold hover:bg-accent-600 transition-all duration-300 shadow-lg shadow-gray-200 hover:shadow-xl hover:-translate-y-1"
                      >
                          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                          Yönetim Kuruluna Dön
                      </button>
                  </div>

              </div>
          </div>
      </div>

    </div>
  );
};

export default MemberDetail;
