# KTÜ Web Sitesi Yeniden Tasarım Projesi

**Ders:** Web Tasarımı
**Grup No:** 12

## Grup Üyeleri

| Ad Soyad | Numara |
|---|---|
| Mevlana Hazarbey | 445223 |
| Halime Asude Güven | 445200 |

**Yayın linki (GitHub Pages):** https://mevlana61.github.io/ktu-web-sitesi/

## Kim Neyi Yaptı?

Proje iki kişi birlikte geliştirilmiştir. Sunumda her üye kendi sorumluluk alanını anlatacaktır.

- **Mevlana Hazarbey:** Ana sayfa (`index.html`): header ve menü, KTÜ logosu, hero video, Hızlı Erişim, Sayılarla KTÜ, Fakülteler ve Haberler bölümleri, footer, mobil uyum (`@media`) ve ana sayfa CSS'i. Hero videonun siteye eklenmesi.
- **Halime Asude Güven:** Alt sayfalar: Tarihçe (`tarihce.html`), Tanıtım (`tanitim.html`), Haberler (`haberler.html`), Harita (`harita.html`), İletişim formu (`iletisim.html`) ve bunların CSS'i. İletişim formunun mesaj gösteren JavaScript'i (`js/main.js`). README ve GitHub yayını.

## Sayfalar

| Sayfa | Tür |
|---|---|
| Ana Sayfa | Hero video + 4 seçmeli bölüm |
| Tarihçe | Kurumsal tanıtım (zaman çizgisi) |
| Tanıtım | Genel tanıtım metni |
| Haberler | Liste |
| Harita | Kampüs ve fakülte haritası |
| İletişim | Form |

## Kullanılan Hazır Şablon

Hazır şablon kullanılmamıştır. Tüm sayfalar sıfırdan yazılmıştır.

## Kullanılan Yapay Zekâ Araçları

**Claude (Anthropic)** kullanılmıştır.

- **Hangi bölümlerde:** Ana sayfa ve alt sayfaların HTML/CSS kodları, footer, mobil uyum (`@media`), harita sayfasının düzeni ve README.
- **Amaç:** Kod yazımı, hata çözme, KTÜ içeriğinin resmi kaynaklardan doğrulanması ve adım adım yönlendirme.
- Yapay zekâ ile hazırlanan kodlar grup üyeleri tarafından projeye yerleştirilmiş ve sunumda açıklanacaktır.

## Kütüphaneler ve Araçlar

- Font Awesome 6.5.1 (simgeler), cdnjs üzerinden
- Google Fonts: Jost (yazı tipi)
- Google My Maps (harita gömme)
- Visual Studio Code ve Live Server (geliştirme)
- HandBrake (videonun MP4'e çevrilmesi)

## Video ve Görsel Kaynakları

- **Hero video:** KTÜ Kanuni Kampüsü'nde grup üyeleri tarafından çekilmiştir (`video/hero.mp4`).
- **Logo:** KTÜ resmi logosu (ktu.edu.tr).
- Sitede başka görsel kullanılmamıştır.

## İçerik Kaynakları

Tüm içerik Karadeniz Teknik Üniversitesi'ne aittir: ktu.edu.tr, ktu.edu.tr/en/history, ktu.edu.tr haber sayfaları ve KTÜ'nün resmi belgeleri. Haber başlıkları KTÜ haberlerinden Türkçeleştirilmiş, haberlerin linkleri verilmiştir.

## Klasör Yapısı

- `index.html`, `tarihce.html`, `tanitim.html`, `haberler.html`, `harita.html`, `iletisim.html` (depo kökünde)
- `css/style.css`
- `img/ktu-logo.png`
- `video/hero.mp4`
- `js/`
