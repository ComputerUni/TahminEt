# 🎮 Sayı Bulmaca (Number Guessing Game)

Sayı Bulmaca, kullanıcının bir sayı tuttuğu ve bilgisayarın bu sayıyı tahmin etmeye çalıştığı, React Native ve Expo kullanılarak geliştirilmiş eğlenceli ve interaktif bir mobil uygulamadır.

## 📋 Proje Hakkında

Bu proje, kullanıcının belirlediği bir sayıyı bilgisayarın akıllı tahmin algoritmalarıyla bulmaya çalıştığı bir oyun simülasyonudur. Kullanıcı bilgisayara "Daha Yüksek" veya "Daha Düşük" ipuçları vererek onu yönlendirir. Oyun bittiğinde, bilgisayarın kaç hamlede bildiği kullanıcıya gösterilir.

Uygulama, modern bir arayüz, akıcı animasyonlar ve şık bir arka plan tasarımı sunar.

## ✨ Özellikler

- **Modern ve Şık Arayüz:** `expo-linear-gradient` ile oluşturulmuş estetik arka planlar.
- **İnteraktif Oynanış:** Kullanıcı ve bilgisayar arasında etkileşimli oyun akışı.
- **Akıllı Tahmin Sistemi:** Bilgisayar, kullanıcının verdiği ipuçlarına (yukarı/aşağı) göre tahmin aralığını daraltır.
- **Oyun Özeti:** Oyun sonunda toplam hamle sayısını ve tutulan sayıyı gösteren özet ekranı.
- **Responsive Tasarım:** Farklı ekran boyutlarına uyum sağlayan bileşenler.


## 🛠 Kullanılan Teknolojiler

Bu proje aşağıdaki teknolojiler ve kütüphaneler kullanılarak geliştirilmiştir:

- **[React Native](https://reactnative.dev/):** Mobil uygulama geliştirme framework'ü.
- **[Expo](https://expo.dev/):** React Native uygulamalarını geliştirmek, derlemek ve dağıtmak için kullanılan platform.
- **[Expo Linear Gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/):** Renk geçişli arka planlar için kullanılmıştır.
- **[React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/):** Performanslı animasyonlar için.
- **[Expo Status Bar](https://docs.expo.dev/versions/latest/sdk/status-bar/):** Durum çubuğu kontrolü için.

## 🚀 Kurulum

Projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları izleyin:

1.  **Depoyu Klonlayın (veya indirin):**
    ```bash
    git clone <repo-url>
    cd SayiBulmaca
    ```

2.  **Bağımlılıkları Yükleyin:**
    ```bash
    npm install
    ```

3.  **Uygulamayı Başlatın:**
    ```bash
    npx expo start
    ```

4.  **Uygulamayı Çalıştırın:**
    - **Telefonunuzda:** Expo Go uygulamasını (App Store veya Google Play'den) indirin ve terminaldeki QR kodunu taratın.
    - **Emülatörde:** Terminalde `a` (Android) veya `i` (iOS) tuşuna basarak emülatörde çalıştırın.

## 📂 Proje Yapısı

Proje dosyaları modüler bir yapıda düzenlenmiştir:

```
SayiBulmaca/
├── App.js                  # Uygulamanın ana giriş noktası ve navigasyon mantığı
├── components/             # Yeniden kullanılabilir UI bileşenleri
│   ├── Button.js           # Özelleştirilmiş buton bileşeni
│   ├── ComputerGuess.js    # Bilgisayarın tahminlerini gösteren bileşen
│   ├── ComputerNumber.js   # Seçilen sayıyı gösteren kart bileşeni
│   └── Title.js            # Başlık metinleri için stilize edilmiş bileşen
├── screens/                # Uygulamanın farklı ekranları
│   ├── HomeScreen.js       # Karşılama ekranı
│   ├── GameStartScreen.js  # Kullanıcının sayı girdiği başlangıç ekranı
│   ├── GameScreen.js       # Oyunun oynandığı ana ekran
│   └── GameOverScreen.js   # Oyun sonu ve özet ekranı
├── constants/              # Renkler ve sabit değerler (varsa)
└── assets/                 # Görseller ve fontlar
```

## 📸 Ekranlar

1.  **Home Screen:** Oyuna giriş yapılan ekran.
2.  **Start Game Screen:** Kullanıcının 1 ile 99 arasında bir sayı belirlediği ekran.
3.  **Game Screen:** Bilgisayarın tahmin yaptığı ve kullanıcının yönlendirdiği ekran.
4.  **Game Over Screen:** Sonucun gösterildiği ve "Yeni Oyun" butonunun bulunduğu ekran.

*Bu proje React Native öğrenme sürecinin bir parçası olarak geliştirilmiştir.*
