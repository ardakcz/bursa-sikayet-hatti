# Birim Bazında Hata Analizi ve Sınıflandırma Politikası

- **Ders:** Yapay Zekâya Giriş — `Bursa Belediyesi Şikâyet Hattı`
- **Hazırlayan:** Arda Kaçmaz (`İçerik` — Takım Rigel)
- **Hocanın Notu:** *"Basit bir kelime sayma (bag of words) modeli ile başlayın; doğruluk yerine birim bazında hataları inceleyin."*

---

## 1. Neden Tek Başına "Genel Doğruluk" (Accuracy) Yeterli Değil?
Günde 800 şikâyetin işlendiği bir belediye çağrı merkezinde, genel doğruluğun `%85` olması tek başına yeterli bilgi vermez. Hangi birimde, hangi tür hatanın yapıldığı operasyonel açıdan çok farklı maliyetler doğurur:
- **Yüksek Maliyetli Hata (Yanlış Yönlendirme):** `"yolda ana su borusu patlamış"` şikâyetinin `yol` yerine `su` birimine gitmesi gerekir; aksi hâlde Fen İşleri ekibi boşuna gider, su kaybı saatlerce sürer.
- **Düşük Maliyetli Güvenli Çıkış:** Sistem emin olmadığında şikâyeti `belirsiz` (insan incelemesi) kuyruğuna atarsa, çağrı merkezi görevlisi 10 saniyede doğru birime aktarır ve yanlış ekip çıkışı önlenir.

---

## 2. Birim Bazında Beklenen Karışma Noktaları (Confusion Analizi)

| Gerçek Birim | En Sık Karışabileceği Birim | Örnek Zor Şikâyet | Kök Neden | İçerik / Sözlük Çözümü |
| --- | --- | --- | --- | --- |
| `su` | `yol` | `"yıldırımda yağmur suyu mazgalları tıkalı su birikiyor"` | "yol/sokak" kelimeleri | `mazgal`, `logar`, `su borusu` ifadelerine yüksek ağırlık verilmesi |
| `yol` | `park` | `"mahalle parkında aydınlatma yok akşam gidilmiyor"` | "aydınlatma" kelimesinin iki birimde de geçmesi | `park` kelimesi geçtiğinde bağlam önceliği veya eşik altı → insan |
| `ulasim` | `yol` | `"engelli rampası otobüste açılmadı"` | "engelli rampası" normalde kaldırım (`yol`) terimi | `otobüs` güçlü kelime olarak `ulasim` puanını baskın kılar |
| `temizlik` | `park` | `"otobüs durağının arkasındaki parkta çöpler taşmış"` | Çoklu birim (durak + park + çöp) | İki birim skoru yakınsa (`fark < %15`) otomatik insana bırak |
| `belirsiz` | Herhangi biri | `"emlak vergisi ne zaman ödenir"` | Kapsam dışı belediye sorusu | Minimum eşleşme puanı (`< 2`) altında doğrudan `belirsiz` döndür |

---

## 3. Yazım Hataları ve Kısa Metin Stratejisi
Vatandaş şikâyetlerinin önemli bir kısmı telefondan hızlı yazıldığı için Türkçe karaktersiz (`cukur`, `otobus`, `cop`) ve konuşma diliyle (`toplanmiyo`, `gelmiyo`, `akiyo`) gelir.
1. **Ön İşleme (Normalleştirme):** Tüm harfleri küçültme + Türkçe karakter katlama (`ç→c, ğ→g, ı→i, ö→o, ş→s, ü→u`).
2. **Ek/Konuşma Dili Eşleştirme:** `-miyo / -mıyo` son eklerini kök veya `-miyor` biçimine indirgeme (`veri-seti/anahtar-kelimeler.json` içinde hazır tablo verildi).
3. **Kısa Metin Koruması:** `"su kesik"` veya `"çukur var"` gibi 2 kelimelik şikâyetlerde güçlü kelime eşleşmesi varsa yüksek güvenle sınıflandır; tek belirsiz kelimede (`"yardım"`) insana bırak.

---

## 4. "Emin Değilse İnsana Bırak" Karar Kuralı
Kodcu (Mehmet Akif) için önerilen karar eşikleri:
1. Hiçbir birimde eşleşme puanı `>= 2` değilse → **`belirsiz` (İnsan İncelemesi)**
2. En yüksek iki birim arasındaki oran farkı `%15`'ten küçükse (çoklu birim şüphesi) → **`belirsiz` (İnsan İncelemesi)**
3. En yüksek birimin güven skoru `%60`'ın altındaysa → **`belirsiz` (İnsan İncelemesi)**

---

## 5. Model Değerlendirme Şablonu (Kod Hazır Olduğunda Doldurulacak)

| Birim | Test Adedi (`sikayetler.csv`) | Doğru Tahmin | Yanlış Birime Giden | İnsana Bırakılan | Birim Hassasiyeti (Precision) |
| --- | --- | --- | --- | --- | --- |
| `su` | 12 | — | — | — | — |
| `yol` | 12 | — | — | — | — |
| `temizlik` | 12 | — | — | — | — |
| `ulasim` | 12 | — | — | — | — |
| `park` | 12 | — | — | — | — |
| `belirsiz` | 15 | — | — | — | — |
| **Toplam** | **75** | — | — | — | — |
