# Personel Yönetim Uygulaması

React öğrenirken yaptığım küçük bir personel yönetim projesi. Şirketteki çalışanları listeleyip yeni personel ekleyebiliyoruz, departmana göre filtreleyip favorilere ekleyebiliyoruz.

## Neler Var?

- Personelleri listeleme
- Yeni personel ekleme
- Personel silme
- Departmana göre filtreleme
- İsme göre arama yapma
- Favorilere ekleme (Redux ile)
- Favori personelleri ayrı sayfada görme

## Kullandıklarım

- **React** - arayüz için
- **Vite** - projeyi ayağa kaldırmak için
- **Redux Toolkit** - favoriler kısmı için (state yönetimi)
- **Axios** - veri çekmek için
- **json-server** - sahte backend olarak kullanıyorum (db.json içindeki verileri API gibi sunuyor)

## Kurulum

Önce projeyi indirdikten sonra gerekli paketleri yüklemek için:

```bash
npm install
```

## Çalıştırma

Bu projede 2 tane şeyi aynı anda çalıştırmamız lazım. Biri json-server (yani sahte backend), diğeri de React uygulamasının kendisi.

**1. Terminalde json-server'ı başlat:**

```bash
npm run server
```

Bu komut `http://localhost:3001` adresinde çalışır.

**2. Yeni bir terminal aç ve React uygulamasını başlat:**

```bash
npm run dev
```

Sonra tarayıcıdan `http://localhost:5173` adresine gidersen uygulamayı görebilirsin.

> Not: json-server çalışmazsa veri gelmez ve uyarı verir. İki terminali de açık tutmayı unutma :)

## Klasör Yapısı

```
src/
├── components/        // bileşenler burada
│   ├── Navbar.jsx
│   ├── PersonelListesi.jsx
│   ├── PersonelKart.jsx
│   ├── PersonelEkle.jsx
│   └── Filtre.jsx
├── redux/             // redux ile ilgili dosyalar
│   ├── store.js
│   └── favorilerSlice.js
├── App.jsx
└── main.jsx
```

## Yaparken Öğrendiklerim

- `useState` ve `useEffect` hook'larını daha iyi anladım
- Axios ile API isteği atmayı öğrendim (GET, POST, DELETE)
- Redux Toolkit ile global state yönetimini denedim
- Component'leri parçalara bölmenin ne kadar mantıklı olduğunu gördüm
- json-server gerçekten çok kullanışlıymış :)

## Yapılacaklar (Belki)

- [ ] Personel düzenleme özelliği eklenebilir
- [ ] Form validasyonu daha iyi yapılabilir
- [ ] Tasarım biraz daha güzelleştirilebilir
- [ ] Personel detay sayfası eklenebilir
