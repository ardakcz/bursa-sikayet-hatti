# Bursa Belediyesi Şikâyet Hattı — İçerik, Proje Önerisi, İstem Günlüğü ve Etik/Güvenlik Dokümanı

- **Ders:** Yapay Zekâya Giriş (2026-2027 Güz)
- **Takım:** Rigel (Başkan: Sinan Timur)
- **Rol ve Sorumlu:** İçerik — Arda Kaçmaz (`222503074`)
- **Not:** Bu dosya, takımın ana `README.md` dosyasına doğrudan eklenmek üzere Hafta 11–14 değerlendirme ölçütlerine göre hazırlanmıştır.

---

## 1. Proje Önerisi (1 Sayfalık Özet — Hafta 11 Ölçütü)

### Kime Yönelik?
Bursa Belediyesi çağrı merkezi görevlileri ve bilgi işlem birimi (sorumlu: Kerem Bey). Günde ortalama 800 yazılı vatandaş şikâyetini inceleyip ilgili müdürlüğe aktaran operatörlerin iş yükünü azaltmak ve yönlendirme süresini günlerden saniyelere indirmek hedeflenir.

### Ne Yapar?
- Vatandaşın serbest metin olarak yazdığı şikâyeti 5 temel belediye birimine sınıflandırır: `su`, `yol`, `temizlik`, `ulaşım`, `park`.
- Türkçe yazım hataları (`toplanmıyo`, `otobus`, `konteynir`) ve 2–3 kelimelik kısa şikâyetlerde (`"su kesik"`, `"çukur var"`) çalışır.
- Güven skoru eşiğin altında kaldığında veya metin birden fazla birimi ilgilendirdiğinde şikâyeti otomatik yönlendirmek yerine **"İnsan İncelemesi"** kuyruğuna bırakır.
- Birim bazında hata analizi yapılabilmesi için etiketli veri seti (`75` örnek) ve anahtar kelime sözlüğü sunar.

### Ne Yapmaz?
- Vatandaşa otomatik hukuki veya bağlayıcı yanıt göndermez; nihai onay çağrı merkezi görevlisindedir.
- 5 ana birim dışındaki konuları (emlak vergisi, nikah randevusu, iş başvurusu, zabıta gürültü ihbarı) tahmin etmeye zorlamaz; insan incelemesine aktarır.
- Kişisel veri (T.C. kimlik no, telefon, adres) toplamaz veya üçüncü taraf sunuculara göndermez.

### Hangi Veriyi Kullanır?
- Tamamen sentetik ve anonimleştirilmiş `veri-seti/sikayetler.csv` (75 etiketli Bursa şikâyet örneği: 60 birim örneği + 15 belirsiz/kapsam dışı test örneği).
- `veri-seti/anahtar-kelimeler.json` (Bag-of-Words modeli için 5 birimlik anahtar kelime, güçlü kelime ve yazım normalleştirme sözlüğü).

---

## 2. İstem Günlüğü (Rol + Bağlam + Ölçüt — Hafta 14 Ölçütü)

### İstem 1 — Veri Seti Tasarımı
- **Rol:** Belediye çağrı merkezi veri analisti.
- **Bağlam:** Bursa Belediyesi günde 800 yazılı vatandaş şikâyeti alıyor; şikâyetler `su`, `yol`, `temizlik`, `ulaşım`, `park` birimlerine ayrılacak.
- **Ölçüt:** Her birim için en az 12 örnek + 15 adet kapsam dışı/çoklu birim (`belirsiz`) örneği üret; gerçekçi yazım hataları, kısa metinler ve Bursa yerel terimleri (`BUSKİ`, `Bursaray`, `1/K`, `Görükle`) içersin; hiçbir kişisel veri (ad, telefon, TC) bulunmasın.

### İstem 2 — Birim Bazında Hata Analizi
- **Rol:** Doğal dil işleme kalite denetçisi.
- **Bağlam:** Basit Bag-of-Words sınıflandırıcısı kullanan bir şikâyet yönlendirme aracı geliştiriyoruz.
- **Ölçüt:** Genel doğruluk yüzdesi yerine, hangi iki birimin birbiriyle karışacağını (ör. park içi aydınlatma, yolda su borusu patlağı) tablo hâlinde çıkar ve "emin değilse insana bırak" kuralı için somut güven eşiği öner.

### İstem 3 — Çağrı Merkezi Mikro-Kopya (Arayüz Metinleri)
- **Rol:** Kamu hizmetleri UX yazarı.
- **Bağlam:** Çağrı merkezi görevlileri gün içinde yüzlerce şikâyeti hızlıca tarıyor.
- **Ölçüt:** Kısa, anlaşılır Türkçe uyarılar yaz; yüksek/orta/düşük güven durumlarını net ayır ve KVKK uyarı notunu ekle.

---

## 3. Etik ve Güvenlik (Hafta 13–14 Ölçütü)
- **Gizli Anahtar Güvenliği:** Bu içerik ve Bag-of-Words veri seti tamamen istemci/yerel çalışacak şekilde tasarlanmıştır; herhangi bir API anahtarı veya parola içermez.
- **Kişisel Verilerin Korunması (KVKK):** Veri setindeki tüm şikâyetler anonim ve kurgusaldır. Gerçek vatandaş adı, T.C. kimlik numarası, telefon numarası veya tam ev adresi içermez. Arayüz metinlerinde operatörler için KVKK hatırlatması yer alır.
- **İnsan Denetimi (Human-in-the-Loop):** Sistem kritik belediye şikâyetlerinde tam otomatik karar vermez; belirsiz veya çoklu birim içeren metinleri bilinçli olarak insan operatöre yönlendirir.
- **Yapay Zekâ Kullanım Beyanı:** Veri seti taslağı ve dokümantasyon yapısının oluşturulmasında yapay zekâ araçlarından destek alınmış; tüm Bursa yerel terimleri, yazım hatası örnekleri ve birim sınırları ekip tarafından incelenip doğrulanmıştır.

---

## 4. 5 Dakikalık Sunumda İçerik Rolünün (Arda) Anlatacağı Bölüm
1. **Veri Seti Gerçekçiliği (45 sn):** 75 örneklik Bursa şikâyet veri setinin nasıl yazım hataları (`toplanmıyo`), kısa metinler (`su kesik`) ve yerel ifadeler (`BUSKİ`, `1/K`, `Bursaray`) ile kurgulandığı.
2. **Birim Bazında Hata & İnsan Eşiği (45 sn):** `belirsiz` kategorisinin neden kritik olduğu (ör. parktaki su patlağı veya emlak vergisi sorusunun yanlış birime gitmesini engellemek).
3. **KVKK ve Etik (30 sn):** Kişisel veri anonimleştirmesi ve insan onaylı yönlendirme ilkesi.
