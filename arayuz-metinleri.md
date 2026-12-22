# Bursa Belediyesi Şikâyet Hattı — Çağrı Merkezi Arayüz Metinleri

- **Hazırlayan:** Arda Kaçmaz (`İçerik` — Takım Rigel)
- **Hedef Kitle:** Çağrı merkezi görevlileri (günde ~800 yazılı vatandaş şikâyetini hızlı ve hatasız yönlendirmek için)

---

## 1. Üst Başlık ve Giriş Alanı
- **Uygulama Adı:** Bursa Belediyesi Akıllı Şikâyet Yönlendirme Yardımcısı
- **Alt Başlık:** Vatandaş şikâyetlerini `Su`, `Yol`, `Temizlik`, `Ulaşım` ve `Park` birimlerine saniyeler içinde sınıflandırır; emin olmadığı durumları görevli incelemesine bırakır.
- **Metin Kutusu Etiketi:** Vatandaş Şikâyet Metni
- **Metin Kutusu Örnek İpucu (Placeholder):** `Örn: "çöpler toplanmıyo koku var" veya "otobüs 40 dk gelmedi 1/K hattı"`
- **Ana Düğme:** `Birimi Tahmin Et`
- **İkincil Düğme:** `Örnek Şikâyet Dene` / `Temizle`

---

## 2. Birim Kartları ve Kısa Açıklamaları

| Birim Kodu | Gösterilecek Ad | Kapsam Özeti |
| --- | --- | --- |
| `su` | **Su ve Kanalizasyon (BUSKİ)** | Su kesintisi, boru patlağı, basınç, sayaç, logar ve mazgal arızaları |
| `yol` | **Yol ve Kaldırım (Fen İşleri)** | Asfalt, çukur, kaldırım, kasis, yaya geçidi ve sokak aydınlatması |
| `temizlik` | **Temizlik İşleri** | Çöp toplama, konteyner, koku, moloz, pazar temizliği ve ilaçlama |
| `ulasim` | **Toplu Ulaşım (BURULAŞ)** | Otobüs hatları, Bursaray, tramvay, durak, BursaKart ve sefer saatleri |
| `park` | **Park ve Bahçeler** | Salıncak, kaydırak, bank, çim sulama, ağaç budama ve spor aletleri |
| `belirsiz` | **İnsan İncelemesi Gerekli** | Düşük güven skoru, çoklu birim içeren veya kapsam dışı başvurular |

---

## 3. Sonuç ve Güven Skoru Mesajları
- **Yüksek Güven (`>= %75`):**
  > **Önerilen Birim: [Birim Adı]** (%[Skor] güven) — Metindeki anahtar ifadeler bu birimle güçlü şekilde eşleşiyor. Onaylayıp yönlendirebilirsiniz.
- **Orta Güven (`%60 – %74`):**
  > **Önerilen Birim: [Birim Adı]** (%[Skor] güven) — Yönlendirmeden önce metni hızlıca gözden geçirmeniz önerilir.
- **Düşük Güven / Eşit Skor (`< %60` veya iki birim arasında fark `< %15`):**
  > **İnsan İncelemesine Bırakıldı** — Sistem bu şikâyetten yeterince emin olamadı (birden fazla birim içeriyor veya kapsam dışı olabilir). Lütfen ilgili birimi elle seçin.

---

## 4. Durum Mesajları (Boş, Yükleniyor, Hata)
- **Boş Girdi Uyarısı:** "Lütfen sınıflandırmak için en az bir kelimelik şikâyet metni girin."
- **Çok Uzun Metin Uyarısı:** "Şikâyet metni 1.000 karakteri aşmamalıdır."
- **Yükleniyor Durumu:** "Şikâyet metni analiz ediliyor..."
- **Hata Durumu:** "Sınıflandırma sırasında geçici bir hata oluştu. Şikâyeti manuel olarak yönlendirebilirsiniz."

---

## 5. KVKK ve Kişisel Veri Uyarı Notu (Arayüz Altı)
> **Gizlilik Notu:** Bu ekran yalnızca şikâyet konusunu belirler. Lütfen metin kutusuna vatandaşın T.C. kimlik numarası, telefon numarası veya tam kimlik bilgilerini yazmadan yönlendirme yapın.
