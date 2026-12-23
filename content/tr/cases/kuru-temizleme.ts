// PAKET-P8 G3 3.5: Kuru Temizleme Paneli tanıtım sayfası (TR). Metin brief'ten; "Ne yapar" maddeleri Emre'nin verdiği
// program ekranlarıyla (Siparişler, Müşteriler, Raporlar, Ürünler — 15.11.2026) doğrulandı: brief'teki "PWA" maddesi
// ekranlarda doğrulanamadığı için çıkarıldı, ekranlarda görülen "Ürün ve fiyat matrisi" eklendi (RAPOR-P8).
import type { CaseContent } from '../../cases';
import { sysImg } from '../../cases';
import { CAL_COM, CONTACT_FORM } from '../../finalCta';

export const kuruTemizleme: CaseContent = {
    slug: 'kuru-temizleme',
    eyebrow: 'KURDUĞUMUZ SİSTEM',
    name: 'Kuru Temizleme Paneli',
    h1: 'Kuru Temizleme Programı', // SEO-2 (1280'de 2 satır, Emre onayı 23.12.2026)
    definition: 'Sipariş, müşteri, tahsilat ve raporu tek ekranda toplayan kuru temizleme programı. Telefonda çalışır, kodu ve verisi size aittir.', // SEO-2
    status: 'live',
    liveUrl: 'https://kurutemizleme-proto.netlify.app/',
    image: sysImg('kuru-temizleme', 'hero.webp', 1328, 885, 'Kuru Temizleme Paneli — Raporlar ekranı'),
    meta: {
        title: 'Kuru Temizleme Programı — Sipariş ve Tahsilat | Doveify', // SEO-1
        description: 'Kuru temizleme programı: tek ödeme, aylık abonelik yok. Sipariş, müşteri, tahsilat ve rapor tek panelde; kod ve veri sizin.', // SEO-2 (≤140)
        ogImage: '/og/kuru-temizleme.png'
    },
    forWhom: {
        title: 'Kim için',
        body: "Tek şube kuru temizleme / çamaşırhane; fiş defteri ve WhatsApp'la çalışan işletmeler."
    },
    problem: {
        title: 'Sorun',
        items: ['Sipariş fişleri kâğıtta, teslim tarihi akılda.', 'Kimin ne kadar borcu var belli değil.', 'Ay sonu ciro ve en çok yapılan iş görünmüyor.']
    },
    built: {
        title: 'Ne yapar',
        items: [
            { title: 'Sipariş alma ve durum takibi', description: 'Yıkamada, teslim edilecek, serviste, teslim edildi; sipariş numarası ya da barkodla arama.' },
            { title: 'Müşteri kartı', description: 'Ad, telefon veya müşteri numarasıyla arama; müşteri türleri, bölgeler ve bakiye.' },
            { title: 'Tahsilat ve borç takibi', description: 'Nakit, kart ve havale tahsilatı; açık alacak ve borçlu müşteriler.' },
            { title: 'Günlük / aylık rapor', description: 'Ciro, sipariş ve parça sayısı; gün, kategori, ürün, müşteri türü ve personele göre.' },
            { title: 'Ürün ve fiyat matrisi', description: 'Ürün tanımları ve müşteri türüne göre fiyatlar.' },
            { title: 'Fiş ve etiket basma', description: 'Sipariş fişi ve ürün etiketi programdan basılır.' },
            { title: 'Raf takibi', description: 'Siparişin hangi rafta olduğu kaydedilir.' },
            { title: 'SMS ve WhatsApp bildirimi', description: 'Sipariş durumu müşteriye SMS veya WhatsApp ile bildirilir.' }
        ]
    },
    // SEO-2: metinler Emre (paket SEO-2)
    offer: {
        title: 'Fiyat',
        price: '20.000 TL',
        priceValue: 20000,
        items: [
            { title: 'Tek ödeme', description: 'Program kiralanmaz. Bir kez ödersiniz, sistem işletmenizin olur.' },
            { title: 'İlk yıl bakım ücretsiz', description: 'Kurulumdan sonraki 12 ay bakım için ücret ödemezsiniz.' },
            { title: '3 özellik hediye', description: 'İşletmenize özel 3 temel özelliği ücretsiz geliştiriyoruz.' },
            { title: 'Kod ve veri sizin', description: 'Kod, veri ve altyapı işletmenize teslim edilir.' }
        ]
    },
    screens: [
        sysImg('kuru-temizleme', 'screen-1.webp', 1200, 800, 'Siparişler: durum sekmeleri ve barkodla arama'),
        sysImg('kuru-temizleme', 'screen-2.webp', 1200, 800, 'Müşteriler (müşteri adları ve telefonlar gizlendi)'),
        sysImg('kuru-temizleme', 'screen-3.webp', 1200, 800, 'Raporlar: ciro, tahsilat, açık alacak'),
        sysImg('kuru-temizleme', 'screen-4.webp', 1200, 800, 'Ürünler ve fiyat matrisi')
    ],
    tech: { title: 'Teknoloji', items: ['React', 'TypeScript', 'Supabase', 'PWA'] },
    faq: [
        { q: 'Kuru temizleme programı ne kadar?', a: 'Program 20.000 TL. Tek seferlik ödemedir; ilk yıl bakım ve 3 temel özellik geliştirme bu fiyata dahildir.' },
        { q: 'Aylık abonelik var mı?', a: 'Hayır. Program bir kez satın alınır. İlk yıl bakım ücretsizdir.' },
        { q: 'Kiralık programdan farkı ne?', a: 'Kiralık programı ödeme sürdükçe kullanırsınız. Burada kod, veri ve altyapı işletmenizin olur; program kendi logonuz ve kendi adresinizle çalışır.' },
        { q: 'Hediye edilen 3 özellik neyi kapsar?', a: 'İşletmenizin ihtiyacına göre birlikte belirlenen 3 temel özelliği kapsar. Kapsam sözleşmede yazılır.' },
        {
            q: 'Kuru temizleme için yazılım gerekli mi?',
            a: 'Sipariş fişleri kâğıtta ve borçlar akılda tutuluyorsa evet. Kuru temizleme yazılımı siparişi, teslim durumunu, tahsilatı ve ay sonu raporunu tek yerde tutar; kimin ne kadar borcu olduğu ve ayın cirosu tek ekranda görünür.'
        },
        { q: 'Sipariş durumu müşteriye bildirilir mi?', a: 'Evet. Sipariş durumu müşteriye SMS veya WhatsApp ile bildirilir.' },
        { q: 'Birden fazla şube olur mu?', a: 'Program tek şube için kuruldu. Çok şubeli yapı, işletmeye özel kurulumda tasarlanır.' },
        {
            q: 'Tablet/telefonda çalışır mı?',
            a: 'Evet. Panel tarayıcıdan açılır; telefon, tablet ve bilgisayarda aynı panel.'
        },
        {
            q: 'Kendi fiş düzenimize uyarlanır mı?',
            a: 'Evet. Sistem işletmeye özel kurulur; ürün listesi, fiyatlar ve fiş düzeni işletmenin kendi düzenine göre ayarlanır.'
        }
    ],
    articles: ['kendi-yaziliminizi-yaptirmadan-once', 'excelden-sisteme-gecis'],
    cta: {
        heading: 'Benzerini sizin için kuralım.',
        subline: 'İşletmenize özel sistemi birlikte tasarlayalım.',
        primary: { label: 'TOPLANTI TALEP ET', href: CAL_COM },
        secondary: CONTACT_FORM.tr
    }
};
