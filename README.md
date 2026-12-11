# Ghibli Mekânlar

BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi (2026–2027 Güz)

| | |
|---|---|
| Öğrenci no | G231210051 |
| Konu ve varyant | K23 Ghibli Arşivi · d · Mekânlar |
| API | https://ghibliapi.vercel.app/locations |
| Ek kural | 9 · Paylaş |
| Kalıcı veri yöntemi | AsyncStorage (`@react-native-async-storage/async-storage`) |
| APK | [APK bağlantısı](https://expo.dev/accounts/0rkun/projects/bsm447-odev-G231210051/builds/279acf2f-0872-4e61-b951-13513b72b049) |
| Ekran kaydı (en fazla 1 dk) | [Ekran kaydını izle](https://github.com/OrkunKunduzcu/bsm447-odev-G231210051/blob/main/kayit/ekran-kaydi.mp4) |

## Uygulama

React Native + Expo ile yazılmış tek uygulama, üç ekran:

- **Liste:** Ghibli API'den mekânları çeker, arama kutusu listeyi büyük/küçük harfe duyarsız süzer.
- **Detay:** Seçilen mekânın iklimi, arazisi ve ilk filmi (ikinci istekle) gösterilir. Kaydet / Kaydedilenlerden çıkar ve Paylaş düğmeleri buradadır.
- **Kaydedilenler:** Kaydedilen mekânlar AsyncStorage'ta saklanır, uygulama kapatılıp açılınca yerinde durur.

Liste ve Kaydedilenler alt sekmelerde (Bottom Tab), Detay ise Stack Navigator ile bunların üstünde açılır.

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](screenshots/liste.png) | ![Detay](screenshots/detay.png) | ![Kaydedilenler](screenshots/kaydedilenler.png) |

## Çalıştırma

```bash
npm install
npx expo start
```