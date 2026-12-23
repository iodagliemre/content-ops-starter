// PAKET SEO-2 §5: İSG Uzaktan Eğitim tanıtım sayfası (TR). Metin paketten aynen (Emre, 23.12.2026).
// Ekranlar Emre'nin tanıtım PDF'inden (s.4, 6, 7, 10; demo verisi). Yayın anahtarı: content/locale.ts ISG_EGITIM_LIVE.
import type { CaseContent } from '../../cases';
import { sysImg } from '../../cases';
import { CAL_COM, CONTACT_FORM } from '../../finalCta';

export const isgUzaktanEgitim: CaseContent = {
    slug: 'isg-uzaktan-egitim',
    eyebrow: 'KURDUĞUMUZ SİSTEM',
    name: 'İSG Uzaktan Eğitim',
    h1: 'İSG Uzaktan Eğitim Programı',
    definition: "OSGB'nizin kendi adı ve logosuyla kurulan uzaktan eğitim programı: hazır eğitimler, süre takibi, sınav ve belge tek panelde.",
    status: 'live',
    liveUrl: 'https://egitim.doveify.io/',
    image: sysImg('isg-uzaktan-egitim', 'hero.webp', 1328, 885, 'İSG Uzaktan Eğitim — Panel özeti ve canlı akış'),
    meta: {
        title: "İSG Uzaktan Eğitim Programı: OSGB'ler İçin | Doveify",
        description: "OSGB'ler için İSG uzaktan eğitim programı: hazır videolar, süre takibi, sınav ve belge. Kendi markanızla kurulur, 5 taksitle ödenir.",
        ogImage: '/og/isg-uzaktan-egitim.png'
    },
    forWhom: {
        title: 'Kim için',
        body: "Hizmet verdiği firmaların çalışanlarına İSG eğitimi veren, takip eden ve belgelendiren OSGB'ler."
    },
    problem: {
        title: 'Sorun',
        items: [
            'Kimin eğitimi tamamladığı ayrı listelerde aranıyor.',
            'Denetimde çalışanın eğitimi gerçekten izlediğini göstermek zor.',
            'Kiralık platformda ödeme her yıl sürüyor, sistem size ait olmuyor.'
        ]
    },
    built: {
        title: 'Ne yapar',
        items: [
            { title: 'Hazır eğitim programları', description: 'Az tehlikeli, tehlikeli ve çok tehlikeli sınıflar için ilk ve tekrar eğitimi: 6 program, 138 video, 750 soru.' },
            { title: 'İzleme kontrolü', description: 'Video ileri sarılamaz, başka sekmeye geçince durur; ara sorularla katılım kontrol edilir.' },
            { title: 'Kayıt ve rapor', description: 'Giriş çıkış, izleme süresi, tamamlama ve sınav sonuçları kaydedilir; Excel raporu alınır.' },
            { title: 'Sınav ve belge', description: 'Başarılı olan çalışan için eğitim belgesi hazırlanır; başarısız olan yeniden sınava girer.' },
            { title: 'Yüz yüze eğitim kaydı', description: 'Yüz yüze verilen konular da aynı panelde kaydedilir ve belgeyle birleşir.' },
            { title: 'Kendi içeriğiniz', description: 'Video, soru ve ders saatleri tek tek değiştirilebilir; kendi videonuzu veya sunumunuzu ekleyebilirsiniz.' },
            { title: 'Excel ile aktarım', description: 'Firma ve çalışan listeleri Excel dosyasından yüklenir.' }
        ]
    },
    offer: {
        title: 'Fiyat',
        price: '60.000 TL',
        priceValue: 60000,
        items: [
            { title: 'İki program birlikte', description: 'İSG Uzaktan Eğitim ve OSGB Yönetim aynı fiyatla kurulur.' },
            { title: '5 taksit, fiyat farkı yok', description: "Tek seferde ya da 12.000 TL'lik 5 eşit taksitle ödenir." },
            { title: 'Markanıza özel kurulum', description: "OSGB'nizin adı, logosu ve adresiyle ayrı kurulur." },
            { title: 'Çalışan başı ücret yok', description: 'Program sizin olduğu için çalışan sayınız arttıkça lisans ücreti artmaz.' }
        ]
    },
    screens: [
        sysImg('isg-uzaktan-egitim', 'screen-1.webp', 1200, 800, 'Eğitim atama'),
        sysImg('isg-uzaktan-egitim', 'screen-2.webp', 1200, 800, 'İçerik yönetimi'),
        sysImg('isg-uzaktan-egitim', 'screen-3.webp', 1200, 800, 'Eğitim belgesi')
    ],
    tech: { title: 'Teknoloji', items: ['React', 'TypeScript', 'Supabase', 'Resend'] },
    faq: [
        { q: 'İSG uzaktan eğitim programı ne kadar?', a: 'İSG Uzaktan Eğitim ve OSGB Yönetim birlikte 60.000 TL. Tek seferlik kurulum bedelidir ve fiyat farkı olmadan 5 taksitle ödenebilir.' },
        { q: 'Hangi İSG eğitimleri uzaktan verilebilir?', a: "2 Nisan 2026 tarihli yönetmeliğe göre temel eğitimin genel, sağlık ve teknik konuları tüm tehlike sınıflarında uzaktan verilebilir. İşe ve işyerine özgü konular yalnız az tehlikeli işyerlerinde uzaktan verilebilir; tehlikeli ve çok tehlikeli işyerlerinde yüz yüze verilir. İşe başlama eğitimi her durumda yüz yüzedir." },
        { q: 'Yönetmelik uzaktan eğitim sisteminden ne istiyor?', a: "Yönetmeliğin 12. maddesi giriş çıkış kayıtlarının, tamamlama oranlarının ve sınav sonuçlarının izlenip raporlanmasını; ileri sarma ve sekme kapatma gibi işlemlerin önlenmesini; belirli aralıklarla kısa soru veya bilgi pencereleri çıkmasını ister. Program bu şartlara göre kuruldu." },
        { q: 'Sınavda geçme notu kaç?', a: 'Yönetmeliğe göre 100 üzerinden en az 60 puan gerekir. İlk sınavda başarısız olan çalışan en fazla iki kez daha sınava girebilir.' },
        { q: "Program OSGB'mizin adıyla mı çalışır?", a: "Evet. Her OSGB için ayrı kurulum yapılır; adres, logo ve veriler OSGB'nizindir. Veriler başka bir OSGB ile aynı sistemde tutulmaz." },
        { q: 'Kendi videolarımızı kullanabilir miyiz?', a: 'Evet. Hazır eğitimleri kullanabilir, tek tek değiştirebilir ya da kendi videonuzu ve sunumunuzu yükleyebilirsiniz.' }
    ],
    articles: ['saas-mi-ozel-yazilim-mi', 'excelden-sisteme-gecis'],
    relatedSystems: ['osgb-yonetim'],
    cta: {
        heading: "OSGB'niz için kuralım.",
        subline: '20 dakikalık toplantıda programı canlı gösterelim.',
        primary: { label: 'TOPLANTI TALEP ET', href: CAL_COM },
        secondary: CONTACT_FORM.tr
    }
};
