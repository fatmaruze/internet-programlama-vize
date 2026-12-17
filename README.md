# İnternet Programlama – Take-Home Vize Ödevi

**Ad Soyad:** Fatma Ruze EVLİCE
**Öğrenci No:** 25580094

Bu proje React (Vite) ile hazırlanmıştır. Tek sayfada iki bağımsız bölüm vardır:

1. **Öğrenci Not Takip Paneli** (Soru 1)
2. **Yapılacak İşler Uygulaması** (Soru 2)

Sunucu, veritabanı veya giriş sistemi yoktur; veriler sadece state içinde tutulur, sayfa yenilenince sıfırlanır.

## Kurulum ve Çalıştırma

Node.js (18 veya üzeri) kurulu olmalıdır. Proje klasöründe:

```bash
npm install
npm run dev
```

Terminalde yazan adres (genellikle `http://localhost:5173`) tarayıcıda açılır.

Üretim derlemesi almak için:

```bash
npm run build
npm run preview
```

## Klasör Yapısı

```
src/
  App.jsx                      -> iki paneli alt alta gösterir
  main.jsx                     -> React giriş noktası
  index.css                    -> tüm stiller
  components/
    notlar/
      NotPaneli.jsx            -> öğrenci state'i, ekleme/silme, sayı ve ortalama
      OgrenciFormu.jsx         -> kontrollü form ve doğrulama
      OgrenciListesi.jsx       -> liste ve boş durum mesajı
    gorevler/
      GorevPaneli.jsx          -> görev state'i, filtre, sayaçlar
      GorevFormu.jsx           -> görev ekleme formu
      GorevListesi.jsx         -> checkbox, üstü çizili görünüm, sil
```

## Soru 1 – Öğrenci Not Takip Paneli

- Ad ve not alanları `useState` ile kontrollü form elemanıdır. Gönderimde `e.preventDefault()` ile sayfa yenilenmesi engellenir.
- Boş ad, boş not ve 0–100 dışındaki değerler reddedilir ve kırmızı hata mesajı gösterilir. 0 notu geçerlidir.
- Her kayıt `{ id, ad, not }` şeklindedir. `id` için `crypto.randomUUID()` kullanıldı, böylece aynı isimli öğrencilerin id'leri farklıdır. Not `Number()` ile sayıya çevrilir.
- Ekleme `[...ogrenciler, yeniOgrenci]`, silme `filter` ile yapılır; ikisi de yeni dizi üretir.
- Öğrenci sayısı ve ortalama her render'da güncel listeden hesaplanır. Liste boşsa "Henüz öğrenci eklenmedi" ve ortalamada "—" görünür.

**Kontrol senaryosu sonucu:** Ali 80 ve Ayşe 60 eklenince sayı 2, ortalama 70.00 oldu. Ayşe silinince sayı 1, ortalama 80.00 oldu. Boş not ve 101 reddedildi, 0 notlu öğrenci eklenebildi.

### Ekran Görüntüleri

![Soru 1 - iki öğrenci eklendi](ekran-goruntuleri/soru1-ekleme.png)
![Soru 1 - hata mesajı ve 0 notu](ekran-goruntuleri/soru1-dogrulama.png)

## Soru 2 – Yapılacak İşler

- Görev `{ id, baslik, tamamlandi }` şeklindedir, yeni görevde `tamamlandi: false` olur.
- Sadece boşluktan oluşan başlık `trim()` kontrolü ile reddedilir; eklemeden sonra input temizlenir.
- Checkbox ile durum değiştirme `map` ve `{ ...gorev, tamamlandi: !gorev.tamamlandi }` ile yeni nesne oluşturarak yapılır. Tamamlanan görevin metni üstü çizili ve gri görünür.
- Sil düğmesi `filter` ile sadece ilgili görevi kaldırır.
- Tümü / Aktif / Tamamlanan filtreleri vardır. Sayaçlar (toplam, aktif, tamamlanan) her zaman asıl görev dizisinden hesaplanır.
- Hiç görev yoksa "Henüz görev yok", görev var ama filtreye uyan yoksa "Bu filtrede görev yok" yazar.
- Form elemanları `flex-wrap` ile dar ekranda alt alta geçer, içerik taşmaz.

**Kontrol senaryosu sonucu:** "Ders çalış" ve "Ödev yükle" eklendi, ilki tamamlanınca toplam 2, aktif 1, tamamlanan 1 oldu. Aktif filtresinde sadece "Ödev yükle" göründü. Silinince toplam 1, aktif 0, tamamlanan 1 oldu; Tümü filtresinde tamamlanan görev görünmeye devam etti.

### Ekran Görüntüleri

![Soru 2 - görev tamamlandı](ekran-goruntuleri/soru2-tamamlama.png)
![Soru 2 - aktif filtresi](ekran-goruntuleri/soru2-filtre.png)

## Kısa Açıklama (useState, props ve filtrelenmiş liste)

Her panel kendi verisini `useState` ile tutar; `NotPaneli` öğrenci dizisini, `GorevPaneli` ise görev dizisini ve seçili filtreyi saklar, bu yüzden iki bölüm birbirinden bağımsız çalışır. Form bileşenleri de girilen metni kendi içinde `useState` ile tutar, yani input'un değeri her zaman state'ten gelir. Veriler üst bileşenden alt bileşenlere props ile aktarılır; örneğin `OgrenciListesi` öğrencileri ve `onSil` fonksiyonunu props olarak alır. Alt bileşen bir şey değiştirmek istediğinde state'i kendisi değiştirmez, props ile gelen fonksiyonu (`onEkle`, `onSil`, `onDurumDegistir`) çağırır. State hiçbir zaman doğrudan değiştirilmez; spread, `map` ve `filter` ile yeni dizi ve nesneler oluşturulur. Görev bölümünde asıl görev dizisi state'te durur, filtrelenmiş liste ise her render'da bu diziden hesaplanan geçici bir değişkendir. Filtre değiştiğinde state'teki görevler silinmez, sadece ekranda gösterilen liste değişir. Sayaçlar da filtrelenmiş listeden değil asıl diziden hesaplandığı için filtreden etkilenmez.

## Kullanılan Kaynaklar ve Yapay Zekâ Desteği

- React resmi dokümantasyonu: https://react.dev (useState, props, listeler ve key, formlar)
- Vite dokümantasyonu: https://vite.dev
- MDN Web Docs: `crypto.randomUUID()`, `Array.prototype.map/filter`, CSS Flexbox

**Yapay zekâ desteği:** Bu ödevde Claude (Anthropic) yapay zekâ asistanından destek aldım. Proje iskeleti, bileşenlerin ilk hali, CSS ve bu README'nin taslağı asistan yardımıyla hazırlandı. Kodu satır satır okuyup inceledim, iki kontrol senaryosunu tarayıcıda kendim deneyerek ekran görüntülerini aldım ve kodun nasıl çalıştığını açıklayabilecek durumdayım.
