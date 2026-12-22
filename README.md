# Bursa Belediyesi Şikâyet Hattı — Yapay Zekâya Giriş (Takım Rigel)

- **Öğrenci:** Arda Kaçmaz (`222503074`)
- **Rol:** İçerik (`veri-seti`, `arayuz-metinleri`, `birim-hata-analizi`, `etik ve güvenlik`)
- **Canlı Uygulama (Telefona Uyumlu):** https://ardakcz.github.io/bursa-sikayet-hatti/

---

## 1. Proje Önerisi (Hafta 11)
- **Kime Yönelik:** Bursa Belediyesi çağrı merkezi görevlileri (Bilgi İşlem Sorumlusu Kerem Bey).
- **Ne Yapar:** Günde ~800 yazılı şikâyeti `su`, `yol`, `temizlik`, `ulaşım`, `park` birimlerine Bag-of-Words modeliyle sınıflandırır; yazım hatalı ve kısa metinlerde çalışır; emin olmadığında **insan incelemesine** bırakır.
- **Ne Yapmaz:** Vatandaşa otomatik bağlayıcı cevap vermez, kapsam dışı belediye sorularını (emlak vergisi, nikah, iş başvurusu) zorla tahmin etmez, kişisel veri toplamaz.
- **Hangi Veriyi Kullanır:** Tamamen anonim `veri-seti/sikayetler.csv` (75 etiketli örnek) ve `veri-seti/anahtar-kelimeler.json`.

## 2. Dal ve Geri Alma Pratiği (Hafta 10)
- `ozellik-hata-analizi` dalında 75 örneklik canlı birim hata analizi özelliği geliştirilip `main` dalına birleştirildi.
- `main` dalında bilerek bozuk bir güven eşiği değişikliği (`commit`) yapılıp hemen ardından `revert` commit'i ile geri alındı (commit geçmişinde görülebilir).

## 3. Ajanın Yaptığı ve Benim Reddettiğim Adımlar + Ajan İzleme (Hafta 12)
### Reddedilen Adımlar
1. **Harici LLM API Anahtarı Önerisi (Reddedildi):** İlk taslakta şikâyetleri dış API'ye göndermeyi önerdi; vatandaş verisinin dış sunucuya çıkması (KVKK) ve gizli anahtar riski nedeniyle reddedilip yerel Bag-of-Words yaklaşımı seçildi.
2. **Sadece Genel Doğruluk Göstergesi (Reddedildi):** Hocanın notu (*"doğruluk yerine birim bazında hataları inceleyin"*) gereği tek yüzde yerine 6 satırlık birim hata tablosu istendi.
3. **Kapsam Dışı Metinleri En Yakın Birime Zorlama (Reddedildi):** `"emlak vergisi"` gibi soruları rastgele bir birime atamak yerine `< 2 puan` / `< %60 güven` altında `belirsiz (insan incelemesi)` kuralı eklendi.

### Çok Adımlı Ajan İzleme (`Düşün → Araç → Sonuç`)
- **Adım 1 — Düşün:** 5 birim için Bursa'ya özgü şikâyet örnekleri ve yazım hataları planlandı. **Araç:** `sikayetler.csv` ve `anahtar-kelimeler.json` oluşturuldu. **Sonuç:** 75 etiketli, sıfır kişisel verili veri seti doğrulandı.
- **Adım 2 — Düşün:** Kısa ve yazım hatalı metinler için Türkçe karakter normalleştirici tasarlandı. **Araç:** `app.js` içinde `normallestir()` ve güven eşiği yazıldı. **Sonuç:** `"çöpler toplanmıyo koku var"` → `temizlik`, `"parkın yanındaki yolda su borusu..."` → `belirsiz (insan)` olarak çalıştı.
- **Adım 3 — Düşün:** Birim bazında hata analizi canlı test modülü eklendi. **Araç:** `index.html` + `app.js` `topluTestCalistir()` eklendi. **Sonuç:** 75 örneğin birim bazında doğru/yanlış/insan tablosu tek tıkla üretiliyor.

## 4. İstem Günlüğü (Rol + Bağlam + Ölçüt)
1. **Veri Seti İstemi:** *Rol:* Belediye veri analisti · *Bağlam:* Günde 800 Bursa şikâyeti · *Ölçüt:* 5 birim × 12 + 15 belirsiz örnek, yazım hatalı/kısa metinler, KVKK uyumlu.
2. **Sınıflandırıcı İstemi:** *Rol:* NLP geliştirici · *Bağlam:* Yerel Bag-of-Words çağrı merkezi aracı · *Ölçüt:* Türkçe karakter katlama, `-miyo` düzeltmesi, `< %60` veya yakın skorda `insan incelemesi`.
3. **Hata Analizi İstemi:** *Rol:* Kalite denetçisi · *Bağlam:* Yanlış ekip çıkışını önleme · *Ölçüt:* Genel doğruluk yerine birim bazlı doğru/yanlış/insan tablosu.

## 5. Etik ve Güvenlik (Hafta 13–14)
- **Gizli Anahtar Yok:** Uygulama %100 istemci tarafında çalışır; hiçbir API anahtarı veya şifre içermez.
- **KVKK ve Kişisel Veri Koruması:** Veri seti sentetiktir; T.C. kimlik no, telefon, gerçek isim barındırmaz. Arayüzde KVKK uyarı notu görünür.
- **İnsan Denetimi:** Düşük güvenli ve çoklu birim şikâyetleri bilinçli olarak çağrı merkezi görevlisine devredilir.
- **YZ Kullanım Beyanı:** Taslak kod ve veri seti üretiminde yapay zekâ desteği alınmış; tüm yerel Bursa terimleri, eşikler ve güvenlik kontrolleri ekipçe doğrulanmıştır.
