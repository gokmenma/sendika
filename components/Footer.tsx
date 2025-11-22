
import React, { useState, useEffect } from 'react';
import { Activity, MapPin, Phone, Mail } from 'lucide-react';
import { api } from '../services/api';
import { ContactInfo, FooterMenu } from '../types';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [menus, setMenus] = useState<FooterMenu[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const contactData = await api.getContactInfo();
        setContactInfo(contactData);
        
        const menuData = await api.getFooterMenus();
        setMenus(menuData);
      } catch (error) {
        console.error("Footer bilgileri yüklenemedi:", error);
      }
    };
    loadData();
  }, []);

  const handleNavClick = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Contact */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
               <div className="bg-primary-600 p-1.5 rounded">
                 <Activity size={20} />
               </div>
               <span className="text-xl font-bold">CAN SAĞLIK-SEN</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Sağlık ve sosyal hizmet çalışanlarının gür sesi. Hak, adalet ve liyakat için mücadele ediyoruz.
            </p>

            {/* Dynamic Contact Info */}
            {contactInfo && (
              <div className="space-y-3 border-t border-gray-800 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-accent-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400 text-sm whitespace-pre-line">{contactInfo.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-accent-600 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">{contactInfo.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-accent-600 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">{contactInfo.email}</span>
                </div>
              </div>
            )}
          </div>

          {/* Dynamic Menus */}
          {menus.map((menu, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4 text-gray-200">{menu.title}</h4>
              <ul className="space-y-2">
                {menu.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button 
                      onClick={() => handleNavClick(link.href)} 
                      className="text-gray-400 hover:text-white transition-colors text-sm text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-200">E-Bülten</h4>
            <p className="text-gray-400 text-sm mb-4">Gelişmelerden haberdar olmak için abone olun.</p>
            <div className="flex gap-2">
               <input type="email" placeholder="E-Posta" className="bg-gray-800 border border-gray-700 text-white px-3 py-2 rounded text-sm w-full focus:outline-none focus:border-primary-500" />
               <button className="bg-primary-600 hover:bg-primary-700 px-3 py-2 rounded text-sm font-medium transition-colors">
                 Kayıt
               </button>
            </div>
            {contactInfo && (
               <div className="mt-8 flex gap-4">
                  {contactInfo.socials.facebook && <a href={contactInfo.socials.facebook} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">Facebook</a>}
                  {contactInfo.socials.twitter && <a href={contactInfo.socials.twitter} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">Twitter</a>}
                  {contactInfo.socials.instagram && <a href={contactInfo.socials.instagram} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">Instagram</a>}
               </div>
            )}
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="text-gray-500 text-sm">
             &copy; {new Date().getFullYear()} Can Sağlık-Sen. Tüm hakları saklıdır.
           </p>
           <div className="flex space-x-6 text-sm text-gray-500">
              <button onClick={() => handleNavClick('legislation')} className="hover:text-white">Gizlilik Politikası</button>
              <button onClick={() => handleNavClick('legislation')} className="hover:text-white">KVKK Aydınlatma</button>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
