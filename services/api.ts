
import { NewsItem, Slide, ContactInfo, FooterMenu, BoardMember, FeatureItem, LegislationDoc, FAQItem } from '../types';
import { mockNews, mockFeatures, mockSlides, mockFAQs } from '../data/mockData';

// Config
// Backend'inizi hazırladığınızda bu değeri 'false' yapın.
const USE_MOCK = true; 
// PHP API Adresiniz (Örn: 'https://api.cansagliksen.org.tr/api')
const API_URL = 'http://localhost:8000/api'; 

// Mock Contact Info
const mockContactInfo: ContactInfo = {
  address: "GMK Bulvarı No:123 Kızılay\nÇankaya / ANKARA",
  phone: "0(312) 123 45 67",
  email: "info@cansagliksen.org.tr",
  socials: {
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com"
  }
};

// Mock Footer Menus
const mockFooterMenus: FooterMenu[] = [
  {
    title: "Hızlı Erişim",
    links: [
      { label: "Ana Sayfa", href: "home" },
      { label: "Hakkımızda", href: "about" },
      { label: "Yönetim Kurulu", href: "management" },
      { label: "Tüzük", href: "legislation" },
      { label: "İletişim", href: "contact" }
    ]
  },
  {
    title: "Mevzuat",
    links: [
      { label: "Kanunlar", href: "legislation" },
      { label: "Yönetmelikler", href: "legislation" },
      { label: "Genelgeler", href: "legislation" },
      { label: "Toplu Sözleşme", href: "legislation" }
    ]
  }
];

// Mock Legislation Documents
const mockLegislation: LegislationDoc[] = [
  { id: 1, title: "Can Sağlık-Sen Tüzüğü", category: "Tüzük", date: "01.01.2023", size: "1.2 MB", url: "#" },
  { id: 2, title: "3359 Sayılı Sağlık Hizmetleri Temel Kanunu", category: "Kanun", date: "15.03.2023", size: "4.5 MB", url: "#" },
  { id: 3, title: "657 Sayılı Devlet Memurları Kanunu", category: "Kanun", date: "20.02.2023", size: "2.1 MB", url: "#" },
  { id: 4, title: "Sağlık Bakanlığı Disiplin Yönetmeliği", category: "Yönetmelik", date: "10.04.2023", size: "0.8 MB", url: "#" },
  { id: 5, title: "2024-2025 Dönemi Toplu Sözleşme Metni", category: "Sözleşme", date: "01.08.2023", size: "3.4 MB", url: "#" },
  { id: 6, title: "Nöbet Ücretleri Hakkında Genelge", category: "Genelge", date: "12.09.2023", size: "0.5 MB", url: "#" },
  { id: 7, title: "Döner Sermaye Yönetmeliği", category: "Yönetmelik", date: "05.11.2023", size: "1.1 MB", url: "#" },
  { id: 8, title: "Giyim Yardımı Genelgesi", category: "Genelge", date: "02.01.2024", size: "0.3 MB", url: "#" },
  { id: 9, title: "5510 Sayılı Sosyal Sigortalar Kanunu", category: "Kanun", date: "15.06.2022", size: "5.2 MB", url: "#" },
];

// Mock Board Members
const mockBoardMembers: BoardMember[] = [
  {
    id: 1,
    name: "Dr. Ahmet Yılmaz",
    role: "Genel Başkan",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmet&backgroundColor=c0aede",
    bio: "20 yıllık hekimlik tecrübesi ile sendikal mücadelenin öncüsü.",
    content: `
      <h3>Özgeçmiş</h3>
      <p>1975 yılında Ankara'da doğdu. Hacettepe Üniversitesi Tıp Fakültesi'nden mezun olduktan sonra çeşitli devlet hastanelerinde görev yaptı. Sağlık çalışanlarının haklarını savunmak amacıyla 2010 yılından bu yana sendikal faaliyetlerin içindedir.</p>
      <h3>Görev ve Sorumluluklar</h3>
      <ul>
        <li>Sendikanın genel politikasını belirlemek ve yürütmek.</li>
        <li>Toplu sözleşme görüşmelerinde sendikayı temsil etmek.</li>
        <li>Ulusal ve uluslararası platformlarda sağlık çalışanlarının sesi olmak.</li>
      </ul>
    `,
    socials: { twitter: "#", linkedin: "#" }
  },
  {
    id: 2,
    name: "Hem. Ayşe Demir",
    role: "Genel Başkan Yrd.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ayse&backgroundColor=b6e3f4",
    bio: "Sağlık çalışanlarının özlük hakları konusunda uzmanlaşmış bir lider.",
    content: `
      <h3>Özgeçmiş</h3>
      <p>İstanbul Üniversitesi Hemşirelik Yüksekokulu mezunudur. 15 yıl yoğun bakım hemşireliği yapmış, sahadaki sorunları birebir deneyimlemiştir.</p>
      <h3>Sorumluluk Alanları</h3>
      <ul>
        <li>Mali ve idari işlerin koordinasyonu.</li>
        <li>Kadın çalışanların çalışma koşullarının iyileştirilmesi.</li>
        <li>Üye ilişkilerinin yönetimi.</li>
      </ul>
    `,
    socials: { twitter: "#", email: "#" }
  },
  {
    id: 3,
    name: "Av. Mehmet Öztürk",
    role: "Hukuk Müşaviri",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mehmet&backgroundColor=ffdfbf",
    bio: "Sendika hukukunda uzman, üyelerimizin güçlü savunucusu.",
    content: `
      <h3>Hukuki Mücadele</h3>
      <p>Ankara Üniversitesi Hukuk Fakültesi mezunudur. İş hukuku ve idare hukuku alanında yüksek lisans yapmıştır. Sendikamızın açtığı emsal davaların mimarıdır.</p>
    `,
    socials: { linkedin: "#" }
  },
  {
    id: 4,
    name: "Tek. Zeynep Kaya",
    role: "Mali Sekreter",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zeynep&backgroundColor=ffdfbf",
    bio: "Şeffaf yönetim anlayışı ile sendika kaynaklarını yönetmektedir.",
    content: "Detaylı bilgi hazırlanıyor...",
    socials: { email: "#" }
  },
  {
    id: 5,
    name: "Dr. Ali Vural",
    role: "Eğitim Sekreteri",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ali&backgroundColor=c0aede",
    bio: "Akademik çalışmaları ve eğitim programlarını koordine eder.",
    content: "Detaylı bilgi hazırlanıyor...",
    socials: { twitter: "#" }
  },
  {
    id: 6,
    name: "Ebe Fatma Şahin",
    role: "Kadın Kolları Bşk.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fatma&backgroundColor=b6e3f4",
    bio: "Kadın çalışanların sorunlarına yönelik projeler geliştirir.",
    content: "Detaylı bilgi hazırlanıyor...",
    socials: { instagram: "#" }
  },
  {
    id: 7,
    name: "Mustafa Çelik",
    role: "Teşkilatlanma Sek.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mustafa&backgroundColor=ffdfbf",
    bio: "81 ildeki teşkilatlanma çalışmalarını yürütür.",
    content: "Detaylı bilgi hazırlanıyor...",
    socials: { twitter: "#", facebook: "#" }
  },
  {
    id: 8,
    name: "Selin Yılmaz",
    role: "Basın Yayın Sek.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Selin&backgroundColor=ffdfbf",
    bio: "Sendikanın medya ve iletişim stratejilerini yönetir.",
    content: "Detaylı bilgi hazırlanıyor...",
    socials: { linkedin: "#" }
  },
  {
    id: 9,
    name: "Caner Erkin",
    role: "Mevzuat Sekreteri",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Caner&backgroundColor=c0aede",
    bio: "Kanun ve yönetmelik değişikliklerini takip eder.",
    content: "Detaylı bilgi hazırlanıyor...",
    socials: { twitter: "#" }
  }
];

// Helper for Real API Calls
const fetchFromApi = async <T>(endpoint: string): Promise<T> => {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`API Fetch Error (${endpoint}):`, error);
        throw error;
    }
}

// API Functions
export const api = {
  getSlides: async (): Promise<Slide[]> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockSlides), 500));
    }
    return fetchFromApi<Slide[]>('/slides.php');
  },

  getSlide: async (id: number): Promise<Slide | undefined> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockSlides.find(s => s.id === id)), 300));
    }
    return fetchFromApi<Slide>(`/slide_detail.php?id=${id}`);
  },

  getNews: async (): Promise<NewsItem[]> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockNews), 800));
    }
    return fetchFromApi<NewsItem[]>('/news.php');
  },

  getNewsDetail: async (id: number): Promise<NewsItem | undefined> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockNews.find(n => n.id === id)), 300));
    }
    return fetchFromApi<NewsItem>(`/news_detail.php?id=${id}`);
  },

  getFeatures: async (): Promise<FeatureItem[]> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockFeatures), 400));
    }
    return fetchFromApi<FeatureItem[]>('/features.php');
  },

  getFeatureDetail: async (id: string): Promise<FeatureItem | undefined> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockFeatures.find(f => f.id === id)), 300));
    }
    return fetchFromApi<FeatureItem>(`/feature_detail.php?id=${id}`);
  },

  getContactInfo: async (): Promise<ContactInfo> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockContactInfo), 400));
    }
    return fetchFromApi<ContactInfo>('/contact.php');
  },
  
  getFooterMenus: async (): Promise<FooterMenu[]> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockFooterMenus), 300));
    }
    return fetchFromApi<FooterMenu[]>('/footer_menus.php');
  },

  getBoardMembers: async (): Promise<BoardMember[]> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockBoardMembers), 600));
    }
    return fetchFromApi<BoardMember[]>('/board_members.php');
  },

  getBoardMember: async (id: number): Promise<BoardMember | undefined> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockBoardMembers.find(m => m.id === id)), 300));
    }
    return fetchFromApi<BoardMember>(`/board_member_detail.php?id=${id}`);
  },

  getLegislation: async (): Promise<LegislationDoc[]> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockLegislation), 500));
    }
    return fetchFromApi<LegislationDoc[]>('/legislation.php');
  },

  getFAQ: async (): Promise<FAQItem[]> => {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve(mockFAQs), 400));
    }
    return fetchFromApi<FAQItem[]>('/faq.php');
  },
  
  submitMembership: async (data: any): Promise<{success: boolean, message: string}> => {
     if (USE_MOCK) {
         return new Promise(resolve => setTimeout(() => resolve({ success: true, message: "Mock success" }), 2000));
     }
     try {
        const response = await fetch(`${API_URL}/membership.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await response.json();
     } catch (e) {
         return { success: false, message: "Bağlantı hatası" };
     }
  },

  submitContact: async (data: any): Promise<{success: boolean, message: string}> => {
    if (USE_MOCK) {
        return new Promise(resolve => setTimeout(() => resolve({ success: true, message: "Mesajınız alındı." }), 1500));
    }
    try {
       const response = await fetch(`${API_URL}/contact_submit.php`, {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(data)
       });
       return await response.json();
    } catch (e) {
        return { success: false, message: "Mesaj gönderilemedi." };
    }
 }
};
