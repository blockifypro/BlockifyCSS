# ⚡ BlockifyCSS Framework v1.2 (Ultra-Premium Edition)

**BlockifyCSS**, modern web uygulamaları ve içerik yönetim sistemleri (WordPress, Elementor, PHP, Laravel vb.) için geliştirilmiş; **Bootstrap'in hazır bileşen hızını Tailwind CSS'in JIT esnekliğiyle** birleştiren hibrit, hafif, güvenli ve zengin bir CSS & JS framework'üdür.

---

## 🌟 Ana Mimari Özellikleri

- **⚡ Client-Side JIT Motoru:** Node.js veya PostCSS derleme süreçlerine ihtiyaç duymadan doğrudan HTML içerisinde `bfy-w-[350px]`, `mob:bfy-bg-[#253685]`, `hover:bfy-bg-[#4f46e5]` gibi dinamik ve responsive özel sınıflar tanımlayın.
- **🌙 Sıfır Parlama Dark Mode (Zero-Flicker):** Sayfa render edilmeden önce `localStorage` hafızasından temayı okuyan IIFE motoru sayesinde açılıştaki beyaz ekran patlamaları (white flash) engellenir.
- **🎨 5 Hazır Tema Önayarı (Theme Presets):** `data-theme="light"`, `dark`, `cyberpunk`, `emerald` ve `sunset` ile tek tıkla tüm projenin renk atmosferini değiştirin.
- **💎 Glassmorphism Derinlik Sistemi:** `bfy-bg-glass-xs` ile `bfy-bg-glass-xl` arasında 6 farklı blur seviyesi ve karanlık moda otomatik adapte olan cam kaplamaları.
- **🔥 Dinamik Hover Renk Yönetimi (`hover:bfy-*`):** Arka plan (`hover:bfy-bg-*`), yazı (`hover:bfy-text-*`), kenarlık (`hover:bfy-border-*`) ve butonlar için yumuşak renk geçişleri.
- **🛡️ Dahili Güvenlik & XSS Koruması:** `BFYToast` ve `Tooltip` motorlarında otomatik HTML escaping ve `textContent` sanitizasyonu.
- **📐 %100 WordPress & Elementor Uyumlu Breakpoints:** `mob` (767.98px), `tab` (768px), `desk` (1024px) ve `desk-xl` (1440px) sınırları.

---

## 📦 Hızlı Kurulum

Projenizin `<head>` alanına derlenmiş üretim dosyalarını dahil etmeniz yeterlidir:

```html
<!-- BlockifyCSS CSS & JS Varlıkları -->
<link rel="stylesheet" href="css/blockify.min.css">
<script src="js/blockify.js"></script>
```

---

## 📚 29 Modülün Detaylı Rehberi

### 1. 🪗 Accordion (Akordeon Paneller)
SSS (Sıkça Sorulan Sorular) ve katlanabilir içerik blokları.
- **Sınıflar:** `.bfy-accordion`, `.bfy-accordion-item`, `.bfy-accordion-button`, `.bfy-accordion-collapse`
- **Kullanım:**
```html
<div class="bfy-accordion">
  <div class="bfy-accordion-item">
    <button class="bfy-accordion-button">Başlık 1</button>
    <div class="bfy-accordion-collapse show">İçerik metni buraya gelir.</div>
  </div>
</div>
```

---

### 2. 🚨 Alerts (Uyarı Banner'ları)
Kapatılabilir ve durum odaklı renkli bildirim alanları.
- **Sınıflar:** `.bfy-alert`, `.bfy-alert-success`, `.bfy-alert-danger`, `.bfy-alert-warning`, `.bfy-alert-info`, `data-bfy-dismiss="alert"`
- **Kullanım:**
```html
<div class="bfy-alert bfy-alert-success">
  İşlem başarıyla gerçekleştirildi!
  <button type="button" class="bfy-alert-close" data-bfy-dismiss="alert">&times;</button>
</div>
```

---

### 3. 📐 Alignment (Hizalama Utilitileri)
Metin ve dikey/yatay eleman hizalamaları.
- **Sınıflar:** `.bfy-text-left`, `.bfy-text-center`, `.bfy-text-right`, `.bfy-align-items-center`, `.bfy-justify-content-center`
- **Kullanım:**
```html
<div class="bfy-text-center">Ortalanmış Metin</div>
<div class="bfy-d-flex bfy-align-items-center bfy-justify-content-center">Tam Ortalanmış Kutu</div>
```

---

### 4. ✨ Animations (Giriş & Scroll Animasyonları)
IntersectionObserver destekli kaydırma animasyonları.
- **Sınıflar:** `.bfy-animate-on-scroll`, `.bfy-slideInUp`, `.bfy-fadeIn`, `.bfy-zoomIn`, `.bfy-pulse`
- **Kullanım:**
```html
<div class="bfy-animate-on-scroll bfy-slideInUp">
  Aşağıdan yukarı süzülerek gelen kart.
</div>
```

---

### 5. 🏷️ Badges (Rozetler ve Etiketler)
Durum göstergeleri, pill rozetler ve canlı durum noktaları.
- **Sınıflar:** `.bfy-badge`, `.bfy-badge-primary`, `.bfy-badge-pill`, `.bfy-badge-dot`
- **Kullanım:**
```html
<span class="bfy-badge bfy-badge-primary">Yeni</span>
<span class="bfy-badge-dot bfy-badge-success"></span> Live Status
```

---

### 6. 🖼️ Borders (Kenarlıklar ve Radius)
Kenarlık kalınlıkları, renkler ve köşe yuvarlatma ölçeği.
- **Sınıflar:** `.bfy-border`, `.bfy-border-primary`, `.bfy-rounded-sm`, `.bfy-rounded-md`, `.bfy-rounded-lg`, `.bfy-rounded-pill`
- **Kullanım:**
```html
<div class="bfy-border bfy-border-primary bfy-rounded-lg bfy-p-3">
  Yuvarlatılmış İndigo Kenarlıklı Kutu
</div>
```

---

### 7. 🔘 Buttons (Butonlar ve Hover Efektleri)
Renk varyantları, boyutlar, şekiller ve dinamik hover renkleri.
- **Sınıflar:** `.bfy-btn`, `.bfy-btn-primary`, `.bfy-btn-sm`, `.bfy-btn-lg`, `.bfy-btn-pill`, `.bfy-btn-circle`, `.hover:bfy-btn-danger`
- **Kullanım:**
```html
<button class="bfy-btn bfy-btn-primary bfy-btn-pill">Primary Pill</button>
<button class="bfy-btn bfy-btn-light hover:bfy-btn-danger">Üzerine Gelince Kırmızı</button>
```

---

### 8. 🃏 Cards & Glassmorphism (Kartlar ve Cam Efekti)
Katmanlı kart tasarımları, süzülme gölgeleri ve Glassmorphic derinlik.
- **Sınıflar:** `.bfy-card`, `.bfy-card-body`, `.bfy-bg-glass`, `.bfy-bg-glass-xs` .. `.xl`
- **Kullanım:**
```html
<div class="bfy-card bfy-bg-glass-md bfy-p-4">
  <h3 class="bfy-card-title">Cam Effect Kart</h3>
</div>
```

---

### 9. 🎨 Colors & Theme Presets (Renkler ve Hazır Temalar)
Renk token'ları ve tek tıkla değiştirilebilir 5 hazır tema önayarı.
- **Temalar:** `light`, `dark`, `cyberpunk`, `emerald`, `sunset`
- **Kullanım:**
```javascript
// JS ile tema değiştirme
BFYTheme.setTheme('cyberpunk');
```
```html
<!-- HTML ile varsayılan tema seçimi -->
<html data-theme="sunset">
```

---

### 10. 📦 Container (Kapsayıcı Sistemi)
WordPress ve Elementor standartlarıyla tam uyumlu sayfa kapsayıcıları.
- **Sınıflar:** `.bfy-container`, `.bfy-container-fluid`
- **Kullanım:**
```html
<div class="bfy-container">
  <!-- Masaüstünde 960px, Widescreen'de 1320px kapsayıcı -->
</div>
```

---

### 11. 👁️ Display (Görünürlük Modları)
Ekran tipleri ve responsive gizleme/gösterme sınıfları.
- **Sınıflar:** `.bfy-d-block`, `.bfy-d-flex`, `.bfy-d-grid`, `.bfy-d-none`, `.desk:bfy-d-none`
- **Kullanım:**
```html
<div class="bfy-d-block desk:bfy-d-none">Sadece Mobil ve Tablette Görünür</div>
```

---

### 12. 🔽 Dropdowns (Açılır Menüler)
Açılır menüler, menü başlıkları ve bölücüler.
- **Sınıflar:** `.bfy-dropdown`, `data-bfy-dropdown-toggle`, `.bfy-dropdown-menu`, `.bfy-dropdown-item`
- **Kullanım:**
```html
<div class="bfy-dropdown">
  <button class="bfy-btn bfy-btn-primary" data-bfy-dropdown-toggle>Menü ▼</button>
  <div class="bfy-dropdown-menu">
    <a href="#" class="bfy-dropdown-item">Profil</a>
    <a href="#" class="bfy-dropdown-item">Ayarlar</a>
  </div>
</div>
```

---

### 13. 🧩 Flexbox & Gutters (Esnek Hizalama)
Flex yönleri, oranlama ve eleman arası boşluk sınıfları (`g-0` .. `5`).
- **Sınıflar:** `.bfy-d-flex`, `.bfy-flex-col`, `.bfy-flex-1`, `.bfy-g-3`, `.bfy-justify-content-space-between`
- **Kullanım:**
```html
<div class="bfy-d-flex bfy-g-3 bfy-align-items-center">
  <div class="bfy-flex-1">Sol Kolon</div>
  <div class="bfy-flex-1">Sağ Kolon</div>
</div>
```

---

### 14. 📝 Forms & Floating Labels (Formlar ve Süzülen Etiketler)
Form girdileri, placeholder çakışması önlenmiş Floating Labels ve Switches.
- **Sınıflar:** `.bfy-form-control`, `.bfy-form-select`, `.bfy-form-floating`, `.bfy-form-switch`
- **Kullanım:**
```html
<div class="bfy-form-floating">
  <input type="email" class="bfy-form-control" id="em" placeholder="name@example.com">
  <label for="em">E-Posta Adresi</label>
</div>
```

---

### 15. 📊 Grid System (12-Sütunlu Izgara)
Esnek ve duyarlı 12 sütunlu izgara düzeni.
- **Sınıflar:** `.bfy-grid`, `.bfy-grid-cols-12`, `.bfy-grid-col-span-8`, `.bfy-grid-col-span-4`
- **Kullanım:**
```html
<div class="bfy-grid bfy-grid-cols-12 bfy-gap-3">
  <div class="bfy-grid-col-span-8">8 Sütun Ana İçerik</div>
  <div class="bfy-grid-col-span-4">4 Sütun Yan Menü</div>
</div>
```

---

### 16. 🪟 Modals (Pop-up Pencereler)
Backdrop blur arka planlı ve ESC tuşu kapatma destekli diyalog pencereleri.
- **Sınıflar:** `.bfy-modal`, `data-bfy-modal-target="#modalID"`, `data-bfy-modal-close`
- **Kullanım:**
```html
<button class="bfy-btn bfy-btn-primary" data-bfy-modal-target="#myModal">Modal Aç</button>

<div class="bfy-modal" id="myModal">
  <div class="bfy-modal-dialog">
    <div class="bfy-modal-content">
      <div class="bfy-modal-header">Pencere Başlığı</div>
      <div class="bfy-modal-body">Pencere İçeriği</div>
    </div>
  </div>
</div>
```

---

### 17. 🧭 Navbar (Navigasyon Barları & Mobil Drawer)
Markalama barları ve mobil uyumlu hamburger çekmecesi.
- **Sınıflar:** `.bfy-navbar`, `.bfy-navbar-brand`, `data-bfy-navbar-toggle`, `.bfy-navbar-collapse`
- **Kullanım:**
```html
<nav class="bfy-navbar">
  <a href="#" class="bfy-navbar-brand">⚡ Logomuz</a>
  <button class="bfy-navbar-toggle" data-bfy-navbar-toggle="#navMenu">☰</button>
  <div class="bfy-navbar-collapse" id="navMenu">
    <ul class="bfy-navbar-nav">
      <li class="bfy-nav-item"><a href="#" class="bfy-nav-link active">Ana Sayfa</a></li>
    </ul>
  </div>
</nav>
```

---

### 18. 📌 Position & Z-Index (Konumlandırma)
Konumlandırma modları ve katman sıralamaları.
- **Sınıflar:** `.bfy-position-relative`, `.bfy-position-absolute`, `.bfy-position-fixed`, `.bfy-position-sticky`, `.bfy-top-0`, `.bfy-right-0`, `.bfy-z-100`
- **Kullanım:**
```html
<div class="bfy-position-relative">
  <span class="bfy-badge bfy-badge-danger bfy-position-absolute bfy-top-0 bfy-right-0">Bildirim</span>
</div>
```

---

### 19. ⏳ Preloader (Tam Sayfa Açılış Ekranı)
Sayfa yüklenirken gösterilen ve `data-bfy-preloader-delay="2000"` ile gecikmesi ayarlanabilen sistem.
- **Kullanım:**
```html
<div class="bfy-preloader bfy-glass" data-bfy-preloader-delay="1500">
  <div class="bfy-preloader-logo">⚡ BlockifyCSS</div>
  <div class="bfy-spinner-border bfy-text-primary"></div>
</div>
```

---

### 20. 📈 Progress Bars (İlerleme Çubukları & Animasyonlar)
Çizgili desenli (`.bfy-progress-bar-striped`), hareketli animasyonlu (`.bfy-progress-bar-animated`) ve kaydırınca dolan çubuklar.
- **Kullanım:**
```html
<div class="bfy-progress bfy-progress-lg">
  <div class="bfy-progress-bar bfy-progress-bar-striped bfy-progress-bar-animated bfy-bg-primary" style="width: 75%;">%75</div>
</div>
```

---

### 21. 📏 Sizing (Boyut Utilitileri)
Genişlik ve yükseklik yüzdeleri.
- **Sınıflar:** `.bfy-w-100`, `.bfy-w-75`, `.bfy-w-50`, `.bfy-w-25`, `.bfy-h-100`
- **Kullanım:**
```html
<div class="bfy-w-50 bfy-bg-primary bfy-p-3">%50 Genişlikte Kutu</div>
```

---

### 22. 💀 Skeleton (Shimmer Yüklenme Ekranları)
Veri çekilirken gösterilen parlama animasyonlu taslak ekranları.
- **Sınıflar:** `.bfy-skeleton`, `.bfy-skeleton-text`, `.bfy-skeleton-avatar`, `.bfy-skeleton-title`, `.bfy-skeleton-button`
- **Kullanım:**
```html
<div class="bfy-card bfy-p-4">
  <div class="bfy-skeleton bfy-skeleton-title bfy-w-75 bfy-mb-3"></div>
  <div class="bfy-skeleton bfy-skeleton-text bfy-mb-2"></div>
</div>
```

---

### 23. 📐 Spacing (Margin & Padding Boşluk Ölçeği)
0'dan 5'e kadar oranlanmış iç ve dış boşluk adımları.
- **Sınıflar:** `.bfy-p-0` .. `5`, `.bfy-m-0` .. `5`, `.bfy-pt-*`, `.bfy-pb-*`, `.bfy-mt-*`, `.bfy-mb-*`
- **Kullanım:**
```html
<div class="bfy-p-4 bfy-mb-3 bfy-bg-light">Padding: 1.5rem | Margin-Bottom: 1rem</div>
```

---

### 24. 🌀 Spinners (Yükleme Simgeleri)
Dönen ve büyüyen yükleme simgeleri.
- **Sınıflar:** `.bfy-spinner-border`, `.bfy-spinner-grow`
- **Kullanım:**
```html
<div class="bfy-spinner-border bfy-text-primary"></div>
<div class="bfy-spinner-grow bfy-text-success"></div>
```

---

### 25. 📋 Tables (Tablo Yapıları)
Çizgili, süzülmeli, çerçeveli ve mobil duyarlı tablolar.
- **Sınıflar:** `.bfy-table`, `.bfy-table-striped`, `.bfy-table-hover`, `.bfy-table-responsive`
- **Kullanım:**
```html
<div class="bfy-table-responsive">
  <table class="bfy-table bfy-table-hover bfy-table-striped">
    <thead><tr><th>#</th><th>Ad</th></tr></thead>
    <tbody><tr><td>1</td><td>Ahmet</td></tr></tbody>
  </table>
</div>
```

---

### 26. 🗂️ Tabs (Sekmeli İçerik Swaptor)
`nav-tabs` ve `nav-pills` görünümlü canlı sekme geçişleri.
- **Sınıflar:** `.bfy-nav-tabs`, `.bfy-nav-pills`, `data-bfy-tab-target="#paneID"`, `.bfy-tab-pane`
- **Kullanım:**
```html
<ul class="bfy-nav-pills">
  <li class="bfy-nav-item"><a href="#" class="bfy-nav-link active" data-bfy-tab-target="#t1">Sekme 1</a></li>
</ul>
<div class="bfy-tab-content">
  <div class="bfy-tab-pane show active" id="t1">Sekme 1 İçeriği</div>
</div>
```

---

### 27. 🔔 Toast Notification Engine (Canlı Bildirim Motoru)
XSS güvenliği sağlanmış otomatik pop-up bildirim API'si.
- **Kullanım:**
```javascript
BFYToast.show({
  title: 'Tebrikler!',
  message: 'İşleminiz başarıyla kaydedildi.',
  type: 'success', // success | danger | warning | info
  duration: 4000,
  position: 'top-right' // top-right | top-left | bottom-right
});
```

---

### 28. 💬 Tooltip (Sıfır JS Konfigürasyonlu İpucu)
Herhangi bir HTML elemanına öznitelik ekleyerek çalışan otomatik ipucu baloncuğu.
- **Öznitelik:** `data-bfy-tooltip="Metin"`
- **Kullanım:**
```html
<button class="bfy-btn bfy-btn-primary" data-bfy-tooltip="Bu birinci buton için ipucudur!">
  Fareyi Üzerine Getir
</button>
```

---

### 29. 🔤 Typography (Fluid Tipografi & WCAG Uyumlu)
`clamp()` fonksiyonuyla kullanıcının zoom seviyesini bozmayan dinamik font boyutları ve font ağırlıkları.
- **Sınıflar:** `.bfy-fs-1` .. `6`, `.bfy-fw-black`, `.bfy-fw-bold`, `.bfy-fw-semibold`, `.bfy-fw-light`
- **Kullanım:**
```html
<h1 class="bfy-fs-1 bfy-fw-black">Ultra Bold Fluid Başlık</h1>
<p class="bfy-fs-4 bfy-fw-light">İnce Açıklama Metni</p>
```

---

## 🧪 Canlı İnteraktif Dokümantasyon Portalı

Projedeki tüm modülleri ve temaları canlı olarak test etmek için **`demo/`** dizinindeki portalı ziyaret edebilirsiniz:

- **[Dokümantasyon Ana Sayfası (Genel Bakış)](demo/index.html)**
- **[JIT Engine & Arbitrary Value Kılavuzu](demo/jit.html)**
- **[Colors & Presets (Tema Değiştirici)](demo/colors.html)**
- **[Buttons & Dynamic Hover](demo/buttons.html)**
- **[Forms & Floating Labels](demo/forms.html)**
- **[Toast Notification Test Sayfası](demo/toast.html)**

---

## 📄 Lisans
BlockifyCSS, **MIT Lisansı** altında serbestçe kullanılabilir ve geliştirilebilir.
