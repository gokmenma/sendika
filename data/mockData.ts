
import { NewsItem, FeatureItem, Slide, FAQItem } from '../types';

export const mockNews: (NewsItem & { content: string })[] = [
  {
    id: 1,
    title: "Toplu Sözleşme Görüşmeleri Başlıyor",
    summary: "Sağlık çalışanlarının mali ve sosyal haklarının iyileştirilmesi için masaya oturuyoruz. Taleplerimiz net.",
    date: "12 Ekim 2023",
    category: "Gündem",
    imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80",
    content: `
      <p>Sağlık ve sosyal hizmet çalışanlarının uzun süredir beklediği toplu sözleşme görüşmeleri, Bakanlık nezdinde kurulan komisyon ile resmen başlıyor. Can Sağlık-Sen olarak masadaki yerimizi aldık ve üyelerimizin haklarını sonuna kadar savunmaya kararlıyız.</p>
      <br/>
      <h3>Taleplerimiz Neler?</h3>
      <ul>
        <li>Seyyanen zam oranlarının güncellenmesi.</li>
        <li>Nöbet ücretlerinin artırılması ve vergi dilimi dışında tutulması.</li>
        <li>Yıpranma payının tüm sağlık çalışanlarını kapsayacak şekilde genişletilmesi.</li>
        <li>Giyim yardımının nakdi olarak günümüz piyasa koşullarına göre ödenmesi.</li>
      </ul>
      <br/>
      <p>Genel Başkanımız yaptığı açıklamada, "Hiçbir sağlık çalışanının emeğinin enflasyona ezdirilmesine izin vermeyeceğiz. Bu süreç şeffaf bir şekilde yürütülecek ve her aşamada üyelerimizi bilgilendireceğiz" dedi.</p>
    `
  },
  {
    id: 2,
    title: "3600 Ek Gösterge Çalıştayı Tamamlandı",
    summary: "Tüm sağlık çalışanlarını kapsayacak adil bir ek gösterge düzenlemesi için teknik raporumuzu bakanlığa sunduk.",
    date: "08 Ekim 2023",
    category: "Mevzuat",
    imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    content: `
      <p>3600 Ek Gösterge düzenlemesindeki eksikliklerin giderilmesi ve kapsam dışı kalan personelin mağduriyetinin önlenmesi amacıyla sendikamız tarafından düzenlenen çalıştay başarıyla tamamlandı.</p>
      <br/>
      <p>Akademisyenler, hukukçular ve sendika temsilcilerimizin katılımıyla hazırlanan 45 sayfalık teknik rapor, ilgili bakanlık bürokratlarına teslim edildi. Raporda özellikle lisans tamamlama mağdurları ve 1. dereceye düşen tüm memurların ek göstergeden yararlanması gerektiği vurgulandı.</p>
    `
  },
  {
    id: 3,
    title: "Ankara Şubemizden Birlik Beraberlik Yemeği",
    summary: "Ankara'daki üyelerimizle bir araya geldik. Sorunları dinledik, çözüm önerilerini tartıştık.",
    date: "01 Ekim 2023",
    category: "Etkinlik",
    imageUrl: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    content: `
      <p>Ankara 1 No'lu Şubemiz tarafından düzenlenen dayanışma yemeğinde yüzlerce üyemiz bir araya geldi. Genel Merkez yöneticilerimizin de katıldığı etkinlikte, saha sorunları doğrudan dinlendi.</p>
      <br/>
      <p>Etkinlikte konuşan Şube Başkanı, "Biz büyük bir aileyiz. Sadece zor günlerde değil, iyi günlerde de bir arada olmanın mutluluğunu yaşıyoruz" ifadelerini kullandı.</p>
    `
  },
  {
    id: 4,
    title: "Döner Sermaye Yönetmeliği Değişikliği",
    summary: "Resmi Gazete'de yayınlanan yeni yönetmelik hakkında hukuk birimimizin hazırladığı detaylı inceleme raporu.",
    date: "28 Eylül 2023",
    category: "Mevzuat",
    imageUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    content: "İçerik hazırlanıyor..."
  },
  {
    id: 5,
    title: "İstanbul İl Divan Toplantısı",
    summary: "İstanbul teşkilatımızla gelecek dönem yol haritamızı belirlemek üzere bir araya geldik.",
    date: "15 Eylül 2023",
    category: "Etkinlik",
    imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    content: "İçerik hazırlanıyor..."
  },
  {
    id: 6,
    title: "Sağlıkta Şiddete Hayır Mitingi",
    summary: "Sağlık çalışanlarına yönelik artan şiddet olaylarına dur demek için meydanlardaydık.",
    date: "10 Eylül 2023",
    category: "Gündem",
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2187d80a18f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    content: "İçerik hazırlanıyor..."
  }
];

export const mockFeatures: FeatureItem[] = [
  {
    id: "01",
    iconName: "Scale",
    title: "Hukuki Zırh",
    description: "Mobbing, haksız atama veya disiplin soruşturmalarında, uzman hukukçularımızla yanınızda kale gibi duruyoruz.",
    gradient: "from-blue-500 to-indigo-600",
    shadow: "shadow-blue-500/20",
    textColor: "text-blue-600",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    content: `
      <h3>Hukuki Zırh Nedir?</h3>
      <p>Can Sağlık-Sen olarak üyelerimizin meslek hayatlarında karşılaşabilecekleri her türlü hukuki sorunda yanlarındayız. 'Hukuki Zırh' programımız, sadece dava açmak değil, soruşturma aşamasından itibaren üyemize koruma kalkanı sağlamayı amaçlar.</p>
      
      <h3>Verdiğimiz Hizmetler</h3>
      <ul>
        <li><strong>Ücretsiz Danışmanlık:</strong> 7/24 ulaşabileceğiniz hukuk hattımız ile anlık sorularınıza yanıt veriyoruz.</li>
        <li><strong>Disiplin Soruşturmaları:</strong> Savunma dilekçelerinin hazırlanması ve süreç takibi.</li>
        <li><strong>Mobbing ile Mücadele:</strong> İş yerinde psikolojik tacize karşı yasal süreçlerin başlatılması.</li>
        <li><strong>İdari Davalar:</strong> Haksız atama, görev yeri değişikliği ve özlük hakları kayıplarına karşı iptal davaları.</li>
      </ul>
      
      <h3>Başarılarımız</h3>
      <p>Geçtiğimiz yıl üyelerimiz adına açtığımız davaların %85'i lehimize sonuçlanmıştır. Özellikle döner sermaye kesintilerinin iadesi konusunda emsal kararlara imza attık.</p>
      
      <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500 mt-4">
        <strong>Nasıl Başvururum?</strong>
        <p class="text-sm mt-1">Hukuki destek taleplerinizi web sitemizdeki iletişim formundan veya il temsilcilerimiz aracılığıyla bize iletebilirsiniz.</p>
      </div>
    `
  },
  {
    id: "02",
    iconName: "Megaphone",
    title: "Gür Ses",
    description: "Taleplerinizi kapalı kapılar ardında fısıldamıyor, meydanlarda ve masada en gür sesle haykırıyoruz.",
    gradient: "from-red-500 to-rose-600",
    shadow: "shadow-red-500/20",
    textColor: "text-red-600",
    image: "https://images.unsplash.com/photo-1531860977314-879462eb4082?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    content: `
      <h3>Sesimiz Neden Gür Çıkıyor?</h3>
      <p>Çünkü biz gücümüzü sadece üyemizden alıyoruz. Siyasetin arka bahçesi olmadan, sadece sağlık çalışanının menfaatini düşünen bir anlayışla hareket ediyoruz.</p>
      <h3>Eylem Planımız</h3>
      <p>Haklı taleplerimiz karşılanana kadar:</p>
      <ul>
        <li>Basın açıklamaları</li>
        <li>Sosyal medya kampanyaları</li>
        <li>İş bırakma eylemleri</li>
        <li>Meydan mitingleri</li>
      </ul>
      <p>ile gündem oluşturmaya devam edeceğiz.</p>
    `
  },
  {
    id: "03",
    iconName: "Users",
    title: "Sosyal Ayrıcalık",
    description: "Anlaşmalı tatil köyleri, özel hastaneler ve markalarla üyelerimize özel VIP indirim dünyası sunuyoruz.",
    gradient: "from-emerald-500 to-teal-600",
    shadow: "shadow-emerald-500/20",
    textColor: "text-emerald-600",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    content: `
      <h3>Can Kart Ayrıcalıkları</h3>
      <p>Can Sağlık-Sen üyesi olmak sadece iş hayatında değil, sosyal hayatta da kazandırır. 81 ilde 500'den fazla anlaşmalı kurumla üyelerimize özel indirimler sunuyoruz.</p>
      <ul>
        <li><strong>Tatil:</strong> Antalya, Bodrum ve Kapadokya otellerinde %25'e varan indirimler.</li>
        <li><strong>Eğitim:</strong> Özel kolej ve dil kurslarında %40 indirim.</li>
        <li><strong>Sağlık:</strong> Özel hastanelerde muayene ve ameliyat indirimleri.</li>
        <li><strong>Akaryakıt:</strong> Anlaşmalı istasyonlarda %5 puan kazanımı.</li>
      </ul>
    `
  },
  {
    id: "04",
    iconName: "BookOpen",
    title: "Akademik Kariyer",
    description: "Ücretsiz online eğitimler, görevde yükselme sınavlarına hazırlık setleri ve akademik yayın desteği.",
    gradient: "from-violet-500 to-purple-600",
    shadow: "shadow-violet-500/20",
    textColor: "text-violet-600",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    content: `
      <h3>Kariyerinizi Destekliyoruz</h3>
      <p>Sadece hak ararken değil, mesleki gelişiminizi sürdürürken de yanınızdayız. Sendika bünyesindeki akademi birimimiz ile üyelerimizin kariyer basamaklarını tırmanmasına destek oluyoruz.</p>
      <h3>Eğitim Materyalleri</h3>
      <ul>
        <li>Görevde Yükselme Sınavı Hazırlık Kitapları (Ücretsiz Kargo)</li>
        <li>Online Deneme Sınavları</li>
        <li>Yüksek Lisans Programlarında %30 İndirim</li>
        <li>Yabancı Dil Eğitim Portalı Üyeliği</li>
      </ul>
    `
  },
  {
    id: "05",
    iconName: "Heart",
    title: "Kara Gün Dostu",
    description: "Hastalıkta, afette veya zor zamanlarda devreye giren 'Dayanışma Fonu' ile üyemizi asla yalnız bırakmıyoruz.",
    gradient: "from-pink-500 to-rose-500",
    shadow: "shadow-pink-500/20",
    textColor: "text-pink-600",
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    content: `
      <h3>Dayanışma Fonu Nedir?</h3>
      <p>Sendikacılığın özü dayanışmadır. Tüzüğümüzde yer alan özel madde ile gelirlerimizin belirli bir kısmını 'Dayanışma Fonu'na aktarıyoruz.</p>
      <h3>Hangi Durumlarda Yardım Yapılır?</h3>
      <ul>
        <li><strong>Doğal Afet:</strong> Deprem, sel gibi afetlerden etkilenen üyelerimize nakdi yardım.</li>
        <li><strong>Kaza ve Hastalık:</strong> Uzun süreli rapor gerektiren durumlarda maaş kaybı desteği.</li>
        <li><strong>Vefat:</strong> Üyemizin vefatı halinde ailesine cenaze ve eğitim yardımı.</li>
      </ul>
      <p>Biz büyük bir aileyiz ve aile bireyleri zor günde birbirine kenetlenir.</p>
    `
  },
  {
    id: "06",
    iconName: "Briefcase",
    title: "Adil Özlük",
    description: "Döner sermaye adaletsizliği, nöbet ücretleri ve 3600 ek gösterge için sonuç odaklı sendikacılık.",
    gradient: "from-orange-500 to-amber-600",
    shadow: "shadow-orange-500/20",
    textColor: "text-orange-600",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    content: `
      <h3>Özlük Hakları Mücadelemiz</h3>
      <p>Maaş bordronuzdaki her kalemin takipçisiyiz. Sağlık çalışanlarının yoksulluk sınırının üzerinde, insan onuruna yaraşır bir ücret alması temel hedefimizdir.</p>
      <h3>Hedeflerimiz</h3>
      <ul>
        <li>Tek Kalem Maaş: Emekliliğe yansıyan tek kalem maaş sistemi.</li>
        <li>Vergi Dilimi: %15'te sabitlenmiş vergi dilimi.</li>
        <li>3600 Ek Gösterge: Tüm kadrolara ayrımsız uygulanması.</li>
        <li>Yıpranma Payı: Geçmişe dönük işletilmesi ve 5 yıla 1 yıl verilmesi.</li>
      </ul>
    `
  }
];

export const mockSlides: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    badge: "Can Sağlık-Sen",
    title: "Emeğinize Değer, Geleceğinize Güvence.",
    description: "Sağlık çalışanlarının haklı mücadelesinde, yetkin kadromuzla her zaman yanınızdayız. Birlikte daha güçlüyüz.",
    buttonPrimary: "Bize Katılın",
    linkPrimary: "membership",
    actionType: 'internal',
    buttonSecondary: "Hakkımızda",
    linkSecondary: "about"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1576091160550-2187d80a18f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    badge: "Son Dakika",
    title: "Toplu Sözleşme Görüşmeleri Başladı",
    description: "Sağlık çalışanlarının mali haklarının iyileştirilmesi için masadaki yerimizi aldık. Taleplerimiz net!",
    buttonPrimary: "Detayları İncele",
    linkPrimary: "", // Link empty because actionType is detail
    actionType: 'detail',
    content: `
       <h3>Toplu Sözleşme Masasında Neler Var?</h3>
       <p>Sağlık ve sosyal hizmet kolunda genel yetkili sendika olma yolunda ilerleyen Can Sağlık-Sen, bu yılki toplu sözleşme görüşmelerine 4 ana başlık altında 50 maddelik bir talep listesiyle katılıyor.</p>
       <br/>
       <ul>
          <li><strong>Maaş Artışı:</strong> Enflasyon farkı + %30 Refah Payı.</li>
          <li><strong>Vergi Adaleti:</strong> Gelir vergisinin %15'e sabitlenmesi.</li>
          <li><strong>Yıpranma Payı:</strong> Tüm sağlık çalışanlarına geriye dönük 5 yıla 1 yıl yıpranma.</li>
          <li><strong>Kreş Yardımı:</strong> 7/24 hizmet veren hastaneler için 7/24 açık kreş zorunluluğu.</li>
       </ul>
       <br/>
       <p>Genel Başkanımız, "Masa başında imza atıp sahada ağlayan sendikacılık devri bitmiştir. Biz hakkımızı söke söke alacağız" dedi.</p>
    `,
    buttonSecondary: null,
    linkSecondary: null
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    badge: "Mevzuat",
    title: "3600 Ek Gösterge ve Yeni Düzenlemeler",
    description: "Yeni yasal düzenlemelerin maaşlara ve emeklilik haklarına etkisi hakkında bilgilendirme raporumuz yayınlandı.",
    buttonPrimary: "Raporu Oku",
    linkPrimary: "legislation",
    actionType: 'internal',
    buttonSecondary: null,
    linkSecondary: null
  }
];

export const mockFAQs: FAQItem[] = [
  {
    id: 1,
    question: "Nasıl Sendika Üyesi Olabilirim?",
    answer: "Üyelik işlemi web sitemiz üzerinden online olarak yapılabilir ya da temsilcilik ofislerimizi ziyaret ederek form doldurabilirsiniz. Web sitemizdeki 'Üye Ol' butonunu kullanarak ön başvuru formunu doldurmanız yeterlidir."
  },
  {
    id: 2,
    question: "Üye Olmak İçin Gerekli Belgeler Nelerdir?",
    answer: "Üyelik işlemi için ekstra bir evrak toplamanıza gerek yoktur. Sadece ıslak imzalı üyelik formunu doldurmanız yeterlidir. Online başvurularda form tarafımızca hazırlanıp size iletilir."
  },
  {
    id: 3,
    question: "Üyelik Ücreti Ne Kadar?",
    answer: "Maaşınızdaki damga vergisine tabi kalemlerin %0,5'i (binde beş) oranında üyelik aidatı kesilir. Bu kesinti, sendikalı olmanızdan doğan toplu sözleşme ikramiyesi ile fazlasıyla telafi edilmektedir."
  },
  {
    id: 4,
    question: "Üyeliğimi Nasıl İptal Edebilirim?",
    answer: "Üyelik iptali için 3 nüsha olarak üyeliktan çekilme formunu doldurarak çalıştığınız birimin evrak kayıt birimine teslim etmeniz gerekmektedir. İstifa formu kurum tarafından işleme alındıktan sonra sendika üyeliğiniz sona erer."
  },
  {
    id: 5,
    question: "Hukuki Destek Hizmetiniz Ücretli mi?",
    answer: "Hayır, sendika üyelerimize sağladığımız tüm hukuki danışmanlık ve dava takibi hizmetleri tamamen ücretsizdir. Masraflar sendikamız tarafından karşılanır."
  }
];
