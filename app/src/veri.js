// Sitedeki butun metin ve bagli isler buradan gelir. Yeni is eklemek icin ISLER listesine bir satir yazmak yeter.
const canli = (slug) => `https://${slug}.87-192-37-55.sslip.io/`;
export const AD = 'MUBADEV';
export const GITHUB = 'https://github.com/muratonat91';

export const ISLER = [
  { id: 'parca-pazari', tur: 'uygulama', ad: 'Parça Pazarı', metin: 'Parçanızın çizimini yükleyin, delikleri ve bükümleri dosyadan okusun, işi yapabilecek atölyeler fiyat versin. STEP, STL, DXF ve PDF okur.', adres: canli('parca-pazari') },
  { id: 'cukur-dedektoru', tur: 'elektronik', ad: 'Çukur ve tümsek dedektörü', metin: 'ESP32-S3’lü küçük bir araç, ivmeölçerle yolu saniyede 100 kez ölçüp veriyi kablosuz gönderiyor. Bilgisayar çukuru tümsekten üç ayrı yöntemle ayırıyor ve sonuçları web sayfasında karşılaştırıyor.', adres: `${GITHUB}/TURTEP_MURAT_ONAT_BASAR`, dugme: 'Kodunu GitHub’da gör' },
  { id: 'telegram-blog-arsivi', tur: 'saas', ad: 'Dergim', metin: 'Telegram’a attığınız bağlantı, fotoğraf ve videoları kendi derginize dönüştürür. Yazının tamamını saklar, konusuna göre gruplar.', adres: canli('telegram-blog-arsivi') },
  { id: 'pazar-yeri', tur: 'uygulama', ad: 'Pazar Yeri', metin: 'Farklı mağazaları tek sepette toplayan alışveriş sitesi. Satıcı ve yönetici panelleri, kargo takibi, iade ve kampanyalar içinde.', adres: canli('pazar-yeri') },
  { id: 'randevu-defteri', tur: 'saas', ad: 'Randevu Defteri', metin: 'Berber, kuaför ve güzellik salonları için müşteri ve randevu takibi. Aynı saate ikinci randevuyu vermez.', adres: canli('randevu-defteri') },
  { id: 'mobil-antrenor-kapinda', tur: 'site', ad: 'Mobil Antrenör', adres: canli('mobil-antrenor-kapinda') },
  { id: 'usta-berber', tur: 'site', ad: 'Usta Berber', adres: canli('usta-berber') },
  { id: 'boyaci-kapinda', tur: 'site', ad: 'Boyacı Kapında', adres: canli('boyaci-kapinda') },
  { id: 'kuzey-kahve', tur: 'site', ad: 'Kuzey Kahve', adres: canli('kuzey-kahve') },
];
// Kadranin konumlari, soldan saga
export const KONUMLAR = [
  { id: 'kapali', ad: 'Kapalı', aci: -84 },
  { id: 'elektronik', ad: 'Elektronik', aci: -42, birim: 'elektronik projesi' },
  { id: 'site', ad: 'Web sitesi', aci: 0, birim: 'web sitesi' },
  { id: 'uygulama', ad: 'Web uygulaması', aci: 42, birim: 'web uygulaması' },
  { id: 'saas', ad: 'SaaS', aci: 84, birim: 'SaaS ürünü' },
];
