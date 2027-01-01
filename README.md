# MUBADEV

Elektronik, web sitesi, web uygulaması ve SaaS işlerini bir ölçü aletinin kadranıyla gezdiren tanıtım sitesi.

![Ana sayfa](ekran.png)

| | |
| --- | --- |
| Canlı adres | https://mubadev.87-192-37-55.sslip.io/ |
| Tür | Tanıtım sitesi |

## Neler var

- Çevrilebilen kadran: tıklayınca ya da tutamağı sürükleyince seçilen türdeki işler aletin ekranında listelenir
- Dokuz iş: bir elektronik projesi, iki web uygulaması, iki SaaS ürünü ve dört tanıtım sitesi
- İletişim formu

## Klasörler

- `app/src/veri.js`: sitedeki işler ve metinleri; yeni iş buraya bir satırla eklenir
- `app/src`: arayüz (React)
- `app/public/isler`: ekran görüntüleri

## Bilgisayarda çalıştırma

```
cd app
npm install
npm run build
npx vite preview
```

Form mesajları fabrika panelindeki **Talepler** sayfasına düşer; bilgisayarda çalıştırınca gönderilmez.
