
import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, ChevronDown } from 'lucide-react';
import { NavItem } from '../types';
import Logo from './Logo';

const navItems: NavItem[] = [
  { label: 'Ana Sayfa', href: 'home' },
  { 
    label: 'Kurumsal', 
    href: 'about',
    subItems: [
      { label: 'Hakkımızda', href: 'about' },
      { label: 'Yönetim Kurulu', href: 'management' },
      { label: 'Tüzük', href: 'legislation' },
    ]
  },
  { label: 'Haberler', href: 'news' },
  { 
    label: 'Mevzuat', 
    href: 'legislation',
    subItems: [
      { label: 'Kanunlar', href: 'legislation' },
      { label: 'Yönetmelikler', href: 'legislation' },
      { label: 'Toplu Sözleşme', href: 'legislation' }
    ]
  },
  { label: 'İletişim', href: 'contact' },
];

interface NavbarProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileExpandedIndex, setMobileExpandedIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate(href);
    setIsOpen(false);
    setMobileExpandedIndex(null);
  };

  const toggleMobileSubmenu = (index: number) => {
    if (mobileExpandedIndex === index) {
      setMobileExpandedIndex(null);
    } else {
      setMobileExpandedIndex(index);
    }
  };

  const isActive = (itemHref: string) => {
     if (itemHref === 'home' && activePage === 'home') return true;
     if (itemHref !== 'home' && activePage.startsWith(itemHref)) return true;
     return false;
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 border-white/20' 
          : 'bg-gray-900/80 py-4 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer group"
            onClick={(e) => handleNavClick(e, 'home')}
          >
            <Logo className="w-14 h-14 drop-shadow-md transition-transform duration-300 group-hover:scale-105" />
            
            <div className="flex flex-col">
              <span className={`font-extrabold text-xl leading-none tracking-tight transition-colors duration-300 ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                CAN SAĞLIK-SEN
              </span>
              <span className={`text-[10px] font-bold tracking-[0.2em] uppercase mt-1 transition-colors duration-300 ${scrolled ? 'text-gray-500' : 'text-gray-300'}`}>
                Sağlık ve Sosyal Hizmetler
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => {
              const active = isActive(item.href);
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <a
                    href={`#${item.href}`}
                    onClick={(e) => !item.subItems && handleNavClick(e, item.href)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-1 group ${
                      active
                        ? scrolled ? 'text-accent-600 bg-red-50' : 'text-white bg-white/20'
                        : scrolled ? 'text-gray-700 hover:text-accent-600 hover:bg-gray-50' : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                    {item.subItems && (
                      <ChevronDown size={14} className={`transition-transform duration-200 ${hoveredIndex === index ? 'rotate-180' : ''}`} />
                    )}
                  </a>

                  {/* Dropdown */}
                  {item.subItems && (
                    <div
                      className={`absolute top-full left-0 w-56 pt-4 transition-all duration-200 origin-top-left ${
                        hoveredIndex === index 
                          ? 'opacity-100 translate-y-0 visible' 
                          : 'opacity-0 translate-y-2 invisible'
                      }`}
                    >
                      <div className="bg-white rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 overflow-hidden py-1 border border-gray-100">
                        {item.subItems.map((subItem) => (
                          <a
                            key={subItem.label}
                            href={`#${subItem.href}`}
                            onClick={(e) => handleNavClick(e, subItem.href)}
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-accent-600 transition-colors"
                          >
                            {subItem.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            
            <div className="pl-4">
              <button 
                onClick={() => onNavigate('membership')}
                className="relative overflow-hidden group bg-accent-600 hover:bg-accent-700 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-lg shadow-accent-600/30 hover:shadow-accent-600/50 hover:-translate-y-0.5 flex items-center gap-2 text-sm"
              >
                <span className="relative z-10 flex items-center gap-1">Üye Ol <ChevronRight size={16} /></span>
                <div className="absolute inset-0 h-full w-full scale-0 rounded-full transition-all duration-300 group-hover:scale-100 group-hover:bg-accent-700/50"></div>
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${
                scrolled 
                  ? 'text-gray-700 hover:bg-gray-100' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-2xl animate-in slide-in-from-top-5 h-[calc(100vh-80px)] overflow-y-auto">
          <div className="p-4 space-y-1">
            {navItems.map((item, index) => {
               const active = isActive(item.href);
               return (
                <div key={item.label} className="border-b border-gray-50 last:border-0">
                  <div 
                    className={`flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium cursor-pointer ${
                        active ? 'text-accent-600 bg-red-50' : 'text-gray-800 hover:bg-gray-50'
                    }`}
                    onClick={(e) => item.subItems ? toggleMobileSubmenu(index) : handleNavClick(e as any, item.href)}
                  >
                    {item.subItems ? (
                      <button className="flex items-center justify-between w-full">
                        {item.label}
                        <ChevronDown size={18} className={`transition-transform duration-300 ${mobileExpandedIndex === index ? 'rotate-180' : ''}`} />
                      </button>
                    ) : (
                      <span className="block w-full">
                          {item.label}
                      </span>
                    )}
                  </div>
                  
                  {/* Mobile Submenu */}
                  {item.subItems && mobileExpandedIndex === index && (
                    <div className="bg-gray-50 px-4 py-2 space-y-1 rounded-b-lg mx-2">
                      {item.subItems.map((subItem) => (
                        <a
                          key={subItem.label}
                          href={`#${subItem.href}`}
                          onClick={(e) => handleNavClick(e, subItem.href)}
                          className="block px-4 py-2.5 rounded-md text-sm text-gray-600 hover:text-accent-600 hover:bg-white font-medium transition-colors"
                        >
                          {subItem.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div className="pt-6 px-2">
              <button 
                onClick={() => { onNavigate('membership'); setIsOpen(false); }}
                className="w-full bg-accent-600 text-white px-5 py-4 rounded-xl font-bold text-center shadow-xl shadow-accent-600/20 active:scale-95 transition-transform"
              >
                Hemen Üye Ol
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
