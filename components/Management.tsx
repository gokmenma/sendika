
import React, { useEffect, useState, useRef } from 'react';
import { Mail, Twitter, Linkedin, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import PageHeader from './PageHeader';
import Logo from './Logo'; // Import the custom Logo component
import { api } from '../services/api';
import { BoardMember } from '../types';

interface ManagementProps {
  onMemberClick?: (id: number) => void;
}

const Management: React.FC<ManagementProps> = ({ onMemberClick }) => {
  const [members, setMembers] = useState<BoardMember[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadMembers = async () => {
      try {
        const data = await api.getBoardMembers();
        setMembers(data);
      } catch (error) {
        console.error("Yönetim kurulu yüklenemedi:", error);
      } finally {
        setLoading(false);
      }
    };
    loadMembers();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      // Adjusted scroll amount for smaller cards (260px width + 24px gap = 284px)
      const scrollAmount = 284; 
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="bg-white">
      <PageHeader 
        title="Yönetim Kurulu" 
        description="Sendikamızı geleceğe taşıyan, tecrübeli ve vizyoner kadromuz."
        badge="Liderlik"
        image="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2032&q=80"
      />

      <div id="management" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Controls */}
          <div className="flex justify-between items-center mb-10">
             <h2 className="text-3xl font-bold text-gray-900">Kurul Üyelerimiz</h2>
             <div className="flex gap-3">
                <button 
                    onClick={() => scroll('left')}
                    className="p-3 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-100 hover:border-gray-300 transition-colors text-gray-700"
                    aria-label="Önceki"
                >
                    <ChevronLeft size={24} />
                </button>
                <button 
                    onClick={() => scroll('right')}
                    className="p-3 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-100 hover:border-gray-300 transition-colors text-gray-700"
                    aria-label="Sonraki"
                >
                    <ChevronRight size={24} />
                </button>
             </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center min-h-[400px]">
               <div className="flex flex-col items-center gap-3">
                 <Loader2 className="w-10 h-10 text-accent-600 animate-spin" />
                 <span className="text-gray-500 text-sm font-medium">Kadro yükleniyor...</span>
               </div>
            </div>
          ) : (
            <div 
                ref={scrollRef}
                className="flex overflow-x-auto gap-6 pb-12 pt-4 pl-1 snap-x snap-mandatory scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {members.map((member, index) => (
                <div 
                    key={member.id} 
                    onClick={() => onMemberClick && onMemberClick(member.id)}
                    className={`group relative min-w-[260px] h-[380px] flex-shrink-0 rounded-3xl overflow-hidden bg-white cursor-pointer snap-start ${index === 0 ? 'ml-2 p-1' : ''}`}
                >
                  {/* ROTATING NEON BORDER EFFECT */}
                  {/* Background Conic Gradient Layer */}
                  <div className="absolute inset-[-50%] bg-[conic-gradient(from_90deg_at_50%_50%,#D60000_0%,#ffffff_50%,#D60000_100%)] animate-[spin_4s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Inner Mask (White Card Background) - Adjusted inset for thinner border (1px) */}
                  <div className="absolute inset-[1px] bg-white rounded-[23px] z-10" />

                  {/* CARD CONTENT (Z-Index higher than mask) */}
                  <div className="relative z-20 h-full flex flex-col items-center text-center p-5">
                      
                      {/* 3D Logo Container */}
                      <div className="mt-4 mb-4 relative w-28 h-28 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-y-12 perspective-1000">
                         {/* Shadow/Glow behind logo */}
                         <div className="absolute inset-0 bg-accent-500 blur-2xl opacity-20 rounded-full group-hover:opacity-40 transition-opacity"></div>
                         {/* The SVG Logo Component */}
                         <Logo className="w-full h-full drop-shadow-2xl" />
                      </div>

                      <div className="mb-2 w-full">
                        <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-accent-600 transition-colors truncate px-2">{member.name}</h3>
                        <div className="h-1 w-12 bg-accent-500 mx-auto my-3 rounded-full opacity-20 group-hover:opacity-100 group-hover:w-24 transition-all duration-500"></div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{member.role}</p>
                      </div>

                      <p className="text-gray-400 text-xs leading-relaxed mt-1 mb-4 px-2 line-clamp-3">
                          {member.bio}
                      </p>
                      
                      {/* Social Icons */}
                      <div className="mt-auto flex justify-center gap-3 pb-2">
                          {member.socials?.twitter && (
                              <a href={member.socials.twitter} onClick={(e) => e.stopPropagation()} className="p-2 rounded-full bg-gray-50 text-gray-400 hover:bg-blue-50 hover:text-blue-500 transition-all hover:-translate-y-1"><Twitter size={16} /></a>
                          )}
                          {member.socials?.linkedin && (
                              <a href={member.socials.linkedin} onClick={(e) => e.stopPropagation()} className="p-2 rounded-full bg-gray-50 text-gray-400 hover:bg-blue-50 hover:text-blue-700 transition-all hover:-translate-y-1"><Linkedin size={16} /></a>
                          )}
                          {member.socials?.email && (
                              <a href={member.socials.email} onClick={(e) => e.stopPropagation()} className="p-2 rounded-full bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all hover:-translate-y-1"><Mail size={16} /></a>
                          )}
                      </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Management;
