# RAPOR-DOVEIFY-IO — doveify.io

## PAKET SEO-2 — dört ürün sayfası (fiyat, anahtar kelime, yeni sayfa)

> 23.12.2026. Paket: `PAKET-SEO-2-DORT-URUN.md` (kesin sürüm). Çalışma `main` üzerinde, commit'lenmedi; branch ve commit Emre'nin.
> Branch önerisi `feature/SEO-2-dort-urun`, commit önerisi `seo: SEO-2 dort urun sayfasi, fiyat ve anahtar kelime`. `.claude/skills/` ve `skills-lock.json` bu paketin değil, commit'e girmesin.

### YAPILDI

1. **Altyapı:** `CaseContent`'e isteğe bağlı `h1`, `offer`, `relatedSystems`; `CasePage` H1 `h1 ?? name`, "Ne yapar" ile "Ekranlar" arasında Fiyat bölümü (mobil 32px, ≥640 40px), JSON-LD `offers`.
2. **Kuru temizleme:** H1 `Kuru Temizleme Programı`, tanım, meta description, fiyat 20.000 TL, 4 yeni + 2 değişen SSS, 3 yeni özellik, rozet `CANLI`, `llms.txt`'ten "(prototip)" silindi. EN: rozet `LIVE`, 2 SSS, 3 özellik.
3. **Emlak:** H1 `Emlak Ofisi Programı`, tanım, "7.500 TL'den başlayan fiyatlarla", 3 yeni SSS.
4. **OSGB Yönetim:** H1 `OSGB Yönetim Programı`, tanım, fiyat 60.000 TL, 2 yeni SSS; `2.700+ OSGB'lik pazar` TR ve EN'den kaldırıldı.
5. **Sıra (K8):** kart, footer ve Kendi Yazılımınız listesi tek kaynaktan (`CASE_SLUGS`): İSG Uzaktan Eğitim, OSGB Yönetim, Emlak, Kuru Temizleme, Clinic OS, Broker's Brain, TurkİSG AI.
6. **İSG Uzaktan Eğitim (TR + EN):** sayfa açık (`content/locale.ts` `ISG_EGITIM_LIVE = true`; `false` yapılırsa sayfa 404 verir ve kart, footer, link, sitemap'ten çıkar). OSGB Yönetim ile karşılıklı link, `llms.txt`, sitemap, OG görselleri.
   - Ekranlar Emre'nin tanıtım PDF'inden (s.4 panel, s.6 eğitim atama, s.7 içerik yönetimi, s.10 belge) kesildi. PDF'teki ekranlar 3:2'den geniş; kırpmamak için alt kenar sayfa rengine geçişle uzatıldı. Belgede "Doveify Demo OSGB" ve "DENEME — GEÇERSİZ" yazıyor.
7. **OSGB kart görseli:** `public/products/osgb-yonetim.webp` (sayfadaki dashboard ekranı). Eski `osgb-web.webp` artık kullanılmıyor, silinmedi.

Emre onayı (23.12.2026, "hepsini onaylıyorum"): 1280'de iki satırlı iki H1, OSGB kart görseli, fiş/etiket, raf, SMS/WhatsApp ve emlak fiyat metinleri.

### YAPILMADI

- `osgb.doveify.io` metinleri (ayrı repo). `DESIGN-LOCK.md` değişmedi (Fiyat bölümü ve kart sırası LOCK'a işlenmedi).
- Lighthouse ölçülmedi.

### BEKLEYEN KARAR (Emre)

1. **Taksit sayısı:** tanıtım PDF'i s.14 "3 taksit" ve "Ocak 2027 sonuna kadar geçerlidir" diyor; site paket gereği 5 taksit yazıyor, tarih yazmıyor. PDF düzeltilmeli ya da site değişmeli.
2. **Emre onayı bekleyen çeviri:** `content/en/cases/isg-uzaktan-egitim.ts` (tamamı); kuru temizleme EN'de 2 SSS + 3 özellik; EN kart metni "Online training software for OSGBs, installed under their own brand.".
3. **Kuru temizleme canlı adresi** `kurutemizleme-proto.netlify.app`; rozet CANLI iken adreste "proto" geçiyor.
4. EN OSGB sayfasında 375'te `Unlimited` rakamı sağ kenara dayanıyor (genişlik 175px, sütun 148px); SEO-2 öncesinden, dokunulmadı.
5. Ekranlardaki kişi ve firma adları (ör. "Kuzey Yapı İnşaat A.Ş.") demo verisi kabul edildi.

### DOĞRULAMA

| Kontrol | Sonuç |
|---|---|
| `npx tsc --noEmit` / `npm run build` / `npm run lint` | exit 0 / 0 / 0 (lint: eski 2 `<img>` uyarısı) |
| JSON-LD | 34/34 sayfa parse; SSS işaretlemesi görünen metinle aynı |
| `offers` | Kuru 20000, OSGB 60000 TRY; emlakta `price` yok, `minPrice` 7500; diğer sayfalarda yok |
| Title ≤60 / meta ≤140 | 34/34 |
| Sayfalarda `prototip` / `prototype` | yok. Repoda kalan: `cases.ts` rozet tipi ve etiketi (kullanan sistem yok), eski rapor ve belgeler, `heartbeat.svg` |
| Uzaktan eğitim sayfası | TR ve EN 200, kırık görsel 0, sitemap 34 URL |
| Kartlar | 7 kart 375 ve 1280'de baştan sona geziliyor |
| Yatay taşma | değişen sayfalarda sayfa kayması 0 (EN OSGB notu: karar 4) |

**H1 ölçümü (prod build)**

| H1 | 375 satır / hero | 1280 satır / hero | Kapı |
|---|---|---|---|
| Kuru Temizleme Programı | 2 / 740px | **2** / 560px | sınırı aştı, Emre onayıyla uygulandı |
| Emlak Ofisi Programı | 2 / 714px | 1 / 560px | geçti, uygulandı |
| OSGB Yönetim Programı | 2 / 714px | **2** / 560px | sınırı aştı, Emre onayıyla uygulandı |
| İSG Uzaktan Eğitim Programı | 2 / 714px | 2 / 560px | geçti, uygulandı |

**Yönetmelik karşılaştırması (2 Nisan 2026, sayı 33212):** resmigazete.gov.tr yanıt vermedi; metin alomaliye.com'daki tam metinden okundu. SSS cevapları uyuşuyor: madde 12 (uzaktan verilebilen konular, kayıt, ileri sarma/sekme, kısa soru), madde 16 (60 puan, en fazla iki sınav daha), madde 7 (işe başlama yüz yüze). Yayından önce resmî sayfadan bir kez bakılması iyi olur.

Ekran: `docs/qa/SEO2-{375,1280}-{kuru,emlak,osgb,isg,kuru-en,osgb-en,isg-en,home}.png`.

### Değişen dosyalar

- **Yeni:** `content/{tr,en}/cases/isg-uzaktan-egitim.ts`, `src/pages/sistemler/isg-uzaktan-egitim.tsx`, `src/pages/en/systems/ohs-online-training.tsx`, `docs/qa/SEO2-*.png`, `public/systems/isg-uzaktan-egitim/*.webp` (4), `public/products/{isg-uzaktan-egitim,osgb-yonetim}.webp`, `public/og/isg-uzaktan-egitim{,-en}.png`
- **İçerik:** `content/{cases,contact,locale,products}.ts`, `content/{tr,en}/products.ts`, `content/tr/cases/{kuru-temizleme,emlak-ofis-paneli,osgb-yonetim}.ts`, `content/en/cases/{kuru-temizleme,osgb-yonetim}.ts`, `public/llms.txt`
- **Kod:** `src/components/HomePageV2/CasePage.tsx`, `src/utils/{case-props,jsonld}.ts`, `scripts/{sitemap.js,og.py}`; üretilen `public/sitemap.xml`
- `RAPOR-DOVEIFY-IO.md`, `PROJECT-STATE.md`

---

## PAKET SEO-1 — teknik SEO + GEO temeli (Faz 1)

> Branch `feature/SEO-1-teknik-temel` (Emre açtı; `git branch --show-current` → `feature/SEO-1-teknik-temel`, exit 0; taban P8 commit'i `87115c8`).
> Git: yalnız salt-okunur (`git branch --show-current`, `git log`, `git grep`, referans için `git show HEAD:<dosya>`). Commit yok (CLAUDE.md).
> Kararlar: Emre, 02.12.2026 — plan onayı, uygulama kararları ve "DUR kararı ve son düzeltme".

### YAPILDI

1. **Title / meta** — plan tablosundaki "Sonra" değerleri aynen. Build çıktısında ölçüldü: 32 sayfanın tümünde title ≤60, meta description ≤140 (en uzun 140: EN "7 questions" yazısı, değişmedi).
   - TR: `/`, Clinic OS, OSGB, Emlak, Kuru, TurkİSG, Kendi Yazılımınız (title + meta, Kendi Yazılımınız yalnız title); Broker's Brain (meta).
   - EN: `/en/`, Clinic OS, Broker's Brain, Real Estate, OSGB, Dry Cleaning, TurkİSG, Your Own Software; SaaS ve "Tools are rented" yazılarının description'ı (EN çeviri frontmatter; TR yazılar değişmedi).
2. **H1** — değişmedi. Ana sayfa ve `/en/` H1'i SEO-1 boyunca hiç değişmedi. Sistem sayfalarında "Ad: arama kelimesi" H1'i uygulanıp ölçüldü (10/12 sayfa kapıyı geçmedi), Emre kararıyla **12 sayfanın hepsi SEO-1 öncesi H1'ine (sistem adı) döndü**: `content.h1` alanı kaldırıldı, `CasePage.tsx` H1 işaretlemesi `git show HEAD:` ile aynı (`{content.name}`); dosyada HEAD'e göre fark yalnız JSON-LD satırları. Ölçüm aşağıda: 24/24 birebir aynı.
3. **Fiyat** — hiçbir yerde fiyat ifadesi yok; SoftwareApplication'da `offers` yok.
4. **hreflang** — `tr-TR`, `en`, `x-default` (TR sürüm); self-canonical. `SiteHead.tsx` (head), `LangSwitch.tsx` (dil linkleri), `scripts/sitemap.js` (sitemap alternates) aynı değerle; kaynak `content/locale.ts` `HREFLANG`. `og:locale` tr_TR / en_GB aynen.
5. **JSON-LD** — her sayfada tek `<script type="application/ld+json">`, `{ @context, @graph }` (`src/utils/jsonld.ts`):
   - `Organization`+`ProfessionalService` `https://doveify.io/#org`: name, legalName, url, logo, email, telephone `+90 542 805 08 15`, areaServed TR/AE/GB, iki PostalAddress (İstanbul TR, London GB; sokak yok), knowsAbout (5), founder → Person, sameAs = sitedeki LinkedIn + Instagram.
   - `Person` `https://doveify.io/emre-dagli/#person`: name, jobTitle, worksFor → org, hasCredential `EducationalOccupationalCredential` { "A Sınıfı İş Güvenliği Uzmanlığı", certificate }. `url` ve `sameAs` yok.
   - `WebSite` `https://doveify.io/#website`: inLanguage `["tr-TR","en"]`, publisher → org.
   - Sayfa düğümleri aynı `@graph`'ta, içerikleri değişmedi: SoftwareApplication (+ `provider` → org), FAQPage (görünen SSS ile birebir), Service, Article (`author` → Person, `publisher` → org).
   - `BreadcrumbList` ana sayfa dışındaki tüm sayfalarda: sistem = Ana sayfa › Sistem adı; yazı = Ana sayfa › Bilgi Bankası › Yazı; diğerleri = Ana sayfa › Sayfa.
6. **Sitemap lastmod** — `scripts/sitemap.js` (`prebuild`):
   - Her URL için sayfanın kaynak dosyalarında `git log -1 --format=%cs -- <dosya>`; birden çok dosyada en yenisi.
   - Yazılarda frontmatter `dateModified`, yoksa `date` (değişmedi).
   - **Fallback:** `git log` boş dönerse ya da git yoksa (sığ klon, git kurulu değil) o URL için `<lastmod>` **hiç yazılmaz**. Build tarihi ya da uydurma tarih kullanılmaz (betikte `new Date` yok). Test: PATH'ten git çıkarılarak çalıştırıldı → 32 URL'nin yalnız 10'unda (yazılar, kendi `date`'leriyle) `<lastmod>` var, 22'sinde yok; git ile 32/32.
   - Şu anki değerler: P8 sayfaları 2026-11-15, gizlilik 2026-11-05; bu paket commit'lenince sonraki build'de güncellenir.
7. **`public/llms.txt`** — site özeti, iletişim, 6 sistem sayfası, Kendi Yazılımınız, 5 yazı (tek satır açıklamalı), EN bölümü.

### YAPILMADI

- Anahtar kelimeli H1 (ana sayfa + 12 sistem sayfası) — CD kararına bırakıldı (bekleyen karar 1).
- Görünür yazar satırı (Faz 2).
- Person `url` (`/emre-dagli/` yok, Faz 2) ve kişisel `sameAs` (LinkedIn URL'si bilinmiyor).
- URL/slug değişikliği, redirect, `netlify.toml`, `next.config.js`, CSS, `.env*` — dokunulmadı.

### BEKLEYEN KARAR

1. **H1 anahtar kelimesi (ana sayfa + 12 sistem sayfası):** mevcut H1 stili mobilde satıra 16–18 karakter alıyor; anahtar kelimeli H1 hero'yu +75–252px büyütüyor. CD yerleşim/stil kararı bekliyor.
   - Ölçülen değerler (geri alınmadan önce): ana sayfa 375'te hero 727 → 979px (+252); sistem sayfaları 375'te 3–4 satır, +75–114px (10/12 sayfa kapıyı geçmedi).
2. **Fiyat gereken yerler:** SoftwareApplication `offers` (6 sistem × TR/EN). Rich Results Test, SoftwareApplication için `offers` veya `aggregateRating` olmadan "zorunlu alan eksik" uyarısı verir; fiyat gelene kadar beklenen durum. Brief'teki OSGB "… den başlayan" fiyat ifadesi hiçbir yere yazılmadı.
3. **Kuru temizleme adı** (dokunulmadı): kart TR `KURU TEMİZLEME` / EN `DRY CLEANING`; H1, footer, JSON-LD `name` ve breadcrumb `Kuru Temizleme Paneli` / `Dry Cleaning Panel`; meta "Kuru temizleme programı…"; title "Kuru Temizleme Programı — …"; slug `/sistemler/kuru-temizleme/`, `/en/systems/dry-cleaning-panel/`; `llms.txt` "Kuru Temizleme Paneli".
4. **Alt alan adları:** `web.doveify.io`, `app.turkisgai.doveify.io`, `clinic.doveify.io` (ayrıca `osgb.doveify.io`, `turkisgai.doveify.io`, `brokerbrain.doveify.io`, `emlak.doveify.io`) **bu repoda değil**; sitede yalnız link.
5. **Person sameAs:** Emre'nin kişisel LinkedIn URL'si.
6. **Not:** OSGB meta'sındaki "2015'ten beri OSGB'de çalışan bir İSG uzmanı tasarladı" ve Clinic OS meta'sındaki "Aylık abonelik yok" brief değerleri; sayfa gövdesinde geçmiyor. Article `author` Person ama sayfada yazar adı görünmüyor (Faz 2).
7. **Netlify sitemap kontrolü:** deploy sonrası `https://doveify.io/sitemap.xml`'de sistem sayfalarında `<lastmod>` yoksa Netlify sığ klon yapıyordur (fallback çalışmış demektir, hata değil); istenirse Netlify'da tam klon ayarı ayrı karar.

### DOĞRULAMA

| Kontrol | Sonuç |
|---|---|
| `npx tsc --noEmit ; echo "exit: $?"` | exit: 0 |
| `npm run build ; echo "exit: $?"` | exit: 0 (34 sayfa, `sitemap.xml: 32 URLs`) |
| `npm run lint ; echo "exit: $?"` | exit: 0 (yalnız eski 2 `<img>` uyarısı: ImageBlock, Nav) |
| `git grep -n "\[FİYAT\]" ; echo "exit: $?"` | eşleşme yok, exit: 1 ✅ (repo genelinde; belgelerdeki köşeli parantezli yazım da kaldırıldı) |
| JSON-LD `JSON.parse` | 32 sayfa, 32 blok, 32 başarılı; her sayfada 1 blok; `offers`/`price` 0 |
| Title ≤60 / meta ≤140 | 32/32 ✅ |
| hreflang | 32/32 `tr-TR` / `en` / `x-default` |
| Sitemap fallback (git yok) | `<lastmod>` 10/32 (yalnız yazılar), build tarihi yok ✅ |
| Hero ölçümü (12 sistem × 375/1280) | 24/24 SEO-1 öncesiyle birebir ✅ |

**12 sistem sayfası — hero (SEO-1 öncesi / şimdi), prod build:**

| Sayfa | 1280 satır | 1280 hero px | 375 satır | 375 hero px |
|---|---|---|---|---|
| `/sistemler/clinic-os/` | 1 / 1 | 560 / 560 | 1 / 1 | 677 / 677 |
| `/sistemler/brokers-brain/` | 1 / 1 | 560 / 560 | 1 / 1 | 702 / 702 |
| `/sistemler/emlak-ofis-paneli/` | 1 / 1 | 560 / 560 | 1 / 1 | 677 / 677 |
| `/sistemler/osgb-yonetim/` | 1 / 1 | 560 / 560 | 1 / 1 | 677 / 677 |
| `/sistemler/kuru-temizleme/` | 1 / 1 | 560 / 560 | 2 / 2 | 714 / 714 |
| `/sistemler/turkisg-ai/` | 1 / 1 | 560 / 560 | 1 / 1 | 758 / 758 |
| `/en/systems/clinic-os/` | 1 / 1 | 560 / 560 | 1 / 1 | 702 / 702 |
| `/en/systems/brokers-brain/` | 1 / 1 | 560 / 560 | 1 / 1 | 702 / 702 |
| `/en/systems/real-estate-office-panel/` | 2 / 2 | 560 / 560 | 2 / 2 | 714 / 714 |
| `/en/systems/osgb-management/` | 1 / 1 | 560 / 560 | 2 / 2 | 766 / 766 |
| `/en/systems/dry-cleaning-panel/` | 1 / 1 | 560 / 560 | 1 / 1 | 677 / 677 |
| `/en/systems/turkisg-ai/` | 1 / 1 | 560 / 560 | 1 / 1 | 784 / 784 |

Ekran: `docs/qa/SEO1-1280-osgb-hero.png`, `docs/qa/SEO1-375-osgb-hero.png` (şimdiki hali).

**`/sistemler/osgb-yonetim/` render edilmiş `<head>` (seçili satırlar):**
```html
<title>OSGB Yazılımı — OSGB Yönetim Programı | Doveify</title>
<meta name="description" content="OSGB'ler için kaynak kodu size ait yönetim yazılımı. 2015'ten beri OSGB'de çalışan bir İSG uzmanı tasarladı."/>
<link rel="canonical" href="https://doveify.io/sistemler/osgb-yonetim/"/>
<link rel="alternate" hrefLang="tr-TR" href="https://doveify.io/sistemler/osgb-yonetim/"/>
<link rel="alternate" hrefLang="en" href="https://doveify.io/en/systems/osgb-management/"/>
<link rel="alternate" hrefLang="x-default" href="https://doveify.io/sistemler/osgb-yonetim/"/>
<meta property="og:title" content="OSGB Yazılımı — OSGB Yönetim Programı | Doveify"/>
<meta property="og:image" content="https://doveify.io/og/osgb-yonetim.png"/>
<meta property="og:locale" content="tr_TR"/>
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[
  Organization+ProfessionalService #org, Person #person, WebSite #website,
  SoftwareApplication (provider → #org, offers yok), FAQPage (5 soru), BreadcrumbList (Ana sayfa › OSGB Yönetim)]}</script>
```

**Rich Results Test (yayından sonra):**
```
https://search.google.com/test/rich-results?url=https://doveify.io/
https://search.google.com/test/rich-results?url=https://doveify.io/sistemler/osgb-yonetim/
https://search.google.com/test/rich-results?url=https://doveify.io/sistemler/clinic-os/
https://search.google.com/test/rich-results?url=https://doveify.io/en/systems/brokers-brain/
https://search.google.com/test/rich-results?url=https://doveify.io/kendi-yaziliminiz/
https://search.google.com/test/rich-results?url=https://doveify.io/bilgi-bankasi/
https://search.google.com/test/rich-results?url=https://doveify.io/bilgi-bankasi/araclar-kiralanir-bilgi-kiralanmaz/
https://search.google.com/test/rich-results?url=https://doveify.io/en/knowledge-base/saas-mi-ozel-yazilim-mi/
```
Beklenen: Breadcrumb ve Article geçerli; SoftwareApplication `offers` eksik uyarısı (bekleyen karar 2); FAQPage zengin sonucu Google 2023'ten beri yalnız resmî/sağlık sitelerinde gösteriyor (işaretleme yine geçerli).

### Değişen dosyalar (HEAD `87115c8`'e göre)

- **Yeni:** `src/utils/jsonld.ts`, `public/llms.txt`, `RAPOR-DOVEIFY-IO.md`, `docs/qa/SEO1-1280-osgb-hero.png`, `docs/qa/SEO1-375-osgb-hero.png`
- **İçerik:** `content/locale.ts` (`HREFLANG`), `content/meta.ts` (`telephone`), `content/kb.ts` (`titleShort`), `content/{tr,en}/meta.ts`, `content/{tr,en}/ownSoftware.ts`, `content/{tr,en}/cases/{clinic-os,brokers-brain,emlak-ofis-paneli,osgb-yonetim,kuru-temizleme,turkisg-ai}.ts` (12; yalnız meta), `content/en/bilgi/{saas-mi-ozel-yazilim-mi,araclar-kiralanir-bilgi-kiralanmaz}.md`
- **Bileşen:** `src/components/HomePageV2/{SiteHead,LangSwitch,CasePage,OwnSoftwarePage,KbPages,ContactPage,LegalPage}.tsx`
- **Betik / üretilen:** `scripts/sitemap.js`, `public/sitemap.xml`
- `PROJECT-STATE.md`
- `content/cases.ts`: geçici `h1` alanı kaldırıldı → HEAD ile aynı (değişmiş görünmemeli).

Commit önerisi (Emre): `seo: SEO-1 teknik temel`.
