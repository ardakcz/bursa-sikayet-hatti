/**
 * Bursa Belediyesi Şikâyet Hattı — Bag-of-Words Sınıflandırıcı ve Birim Hata Analizi
 * Takım Rigel · Yapay Zekâya Giriş (Arda Kaçmaz)
 */

(function () {
  let sozluk = null;

  function normallestir(metin) {
    const tr = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'İ': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u' };
    let s = String(metin || '').toLowerCase();
    s = s.replace(/[çğıİöşü]/g, function (ch) { return tr[ch] || ch; });
    s = s.replace(/[^a-z0-9/ ]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (sozluk && sozluk.yazim_normallestirme_ornekleri) {
      Object.keys(sozluk.yazim_normallestirme_ornekleri).forEach(function (hatali) {
        const dogru = sozluk.yazim_normallestirme_ornekleri[hatali];
        s = s.replace(new RegExp('\\b' + hatali + '\\b', 'g'), dogru);
      });
    }
    return s;
  }

  function siniflandir(hamMetin) {
    const temiz = normallestir(hamMetin);
    const kelimeler = temiz ? temiz.split(' ') : [];
    const skorlar = {};
    const eslesmeler = {};

    Object.keys(sozluk.birimler).forEach(function (kod) {
      const b = sozluk.birimler[kod];
      let puan = 0;
      const bulunan = [];

      b.guclu_kelimeler.forEach(function (gk) {
        if (temiz.includes(gk)) {
          puan += 2.5;
          bulunan.push(gk);
        }
      });

      b.anahtar_kelimeler.forEach(function (ak) {
        if (ak.includes(' ')) {
          if (temiz.includes(ak)) {
            puan += 1.5;
            if (!bulunan.includes(ak)) bulunan.push(ak);
          }
        } else {
          const varMi = kelimeler.some(function (k) {
            return k === ak || (ak.length >= 4 && k.startsWith(ak));
          });
          if (varMi) {
            puan += 1.2;
            if (!bulunan.includes(ak)) bulunan.push(ak);
          }
        }
      });

      skorlar[kod] = Number(puan.toFixed(2));
      eslesmeler[kod] = bulunan;
    });

    const sirali = Object.keys(skorlar)
      .map(function (k) { return { kod: k, puan: skorlar[k] }; })
      .sort(function (a, b) { return b.puan - a.puan; });

    const toplamPuan = sirali.reduce(function (t, x) { return t + x.puan; }, 0);
    const enIyi = sirali[0];
    const ikinci = sirali[1];

    const oranlar = {};
    sirali.forEach(function (x) {
      oranlar[x.kod] = toplamPuan > 0 ? Math.round((x.puan / toplamPuan) * 100) : 0;
    });

    const enIyiOran = oranlar[enIyi.kod];
    const ikinciOran = oranlar[ikinci.kod];
    const fark = enIyiOran - ikinciOran;

    // Emin değilse insana bırak kuralı
    const belirsizMi =
      enIyi.puan < (sozluk.minimum_eslesme_puani || 2) ||
      enIyiOran < Math.round((sozluk.onerilen_guven_esigi || 0.6) * 100) ||
      (ikinci.puan > 0 && fark < 15);

    return {
      birim: belirsizMi ? 'belirsiz' : enIyi.kod,
      gorunenAd: belirsizMi ? 'İnsan İncelemesi Gerekli' : sozluk.birimler[enIyi.kod].gorunen_ad,
      guven: belirsizMi ? enIyiOran : enIyiOran,
      oranlar: oranlar,
      eslesen: belirsizMi ? eslesmeler[enIyi.kod] : eslesmeler[enIyi.kod],
      belirsizMi: belirsizMi
    };
  }

  function sonucuGoster(sonuc) {
    const alan = document.getElementById('sonuc-alani');
    const rozet = document.getElementById('sonuc-rozet');
    const guvenEl = document.getElementById('sonuc-guven');
    const birimEl = document.getElementById('sonuc-birim');
    const aciklamaEl = document.getElementById('sonuc-aciklama');
    const kelimelerEl = document.getElementById('eslesen-kelimeler');
    const cubuklarEl = document.getElementById('skor-cubuklari');

    alan.hidden = false;
    birimEl.textContent = sonuc.gorunenAd;
    guvenEl.textContent = 'Güven skoru: %' + sonuc.guven;

    rozet.className = 'durum-rozet ' + (sonuc.belirsizMi ? 'durum-insan' : sonuc.guven >= 75 ? 'durum-yuksek' : 'durum-orta');
    rozet.textContent = sonuc.belirsizMi
      ? 'İnsan İncelemesine Bırakıldı'
      : sonuc.guven >= 75
        ? 'Yüksek Güvenli Yönlendirme'
        : 'Orta Güven — Kontrol Önerilir';

    aciklamaEl.textContent = sonuc.belirsizMi
      ? 'Sistem bu şikâyetten yeterince emin olamadı (çoklu birim veya kapsam dışı olabilir). Lütfen çağrı merkezi görevlisi olarak birimi elle seçin.'
      : 'Metindeki anahtar ifadeler bu birimle güçlü şekilde eşleşiyor. Onaylayıp ilgili müdürlüğe aktarabilirsiniz.';

    kelimelerEl.innerHTML = sonuc.eslesen.length
      ? sonuc.eslesen.map(function (k) { return '<span class="kelime-etiket">' + k + '</span>'; }).join('')
      : '<span class="kelime-etiket">Güçlü anahtar kelime eşleşmedi</span>';

    cubuklarEl.innerHTML = Object.keys(sonuc.oranlar).map(function (kod) {
      const yuzde = sonuc.oranlar[kod];
      return (
        '<div class="skor-satir">' +
        '<span>' + kod.toUpperCase() + '</span>' +
        '<div class="bar-dis"><div class="bar-ic" style="width:' + yuzde + '%"></div></div>' +
        '<strong>%' + yuzde + '</strong>' +
        '</div>'
      );
    }).join('');
  }

  function csvSatirAyir(satir) {
    const sonuc = [];
    let mevcut = '';
    let tirnak = false;
    for (let i = 0; i < satir.length; i++) {
      const c = satir[i];
      if (c === '"') {
        tirnak = !tirnak;
      } else if (c === ',' && !tirnak) {
        sonuc.push(mevcut);
        mevcut = '';
      } else {
        mevcut += c;
      }
    }
    sonuc.push(mevcut);
    return sonuc;
  }

  async function topluTestCalistir() {
    const res = await fetch('veri-seti/sikayetler.csv');
    const metin = await res.text();
    const satirlar = metin.trim().split(/\r?\n/).slice(1);
    const istatistik = {};
    ['su', 'yol', 'temizlik', 'ulasim', 'park', 'belirsiz'].forEach(function (b) {
      istatistik[b] = { toplam: 0, dogru: 0, yanlis: 0, insan: 0 };
    });

    satirlar.forEach(function (s) {
      const parca = csvSatirAyir(s);
      const sikayet = parca[1];
      const gercek = parca[2];
      if (!istatistik[gercek]) return;
      const tahmin = siniflandir(sikayet).birim;
      istatistik[gercek].toplam += 1;
      if (tahmin === gercek) {
        istatistik[gercek].dogru += 1;
      } else if (tahmin === 'belirsiz') {
        istatistik[gercek].insan += 1;
      } else {
        istatistik[gercek].yanlis += 1;
      }
    });

    const govde = document.getElementById('hata-govde');
    let toplam = 0, dogru = 0, yanlis = 0, insan = 0;
    govde.innerHTML = Object.keys(istatistik).map(function (b) {
      const st = istatistik[b];
      toplam += st.toplam; dogru += st.dogru; yanlis += st.yanlis; insan += st.insan;
      const oran = st.toplam ? Math.round((st.dogru / st.toplam) * 100) : 0;
      return '<tr><td><strong>' + b + '</strong></td><td>' + st.toplam + '</td><td>' + st.dogru + '</td><td>' + st.yanlis + '</td><td>' + st.insan + '</td><td><strong>%' + oran + '</strong></td></tr>';
    }).join('');

    const ozet = document.getElementById('test-ozet');
    ozet.hidden = false;
    ozet.textContent = 'Toplam ' + toplam + ' şikâyet test edildi: ' + dogru + ' doğru, ' + yanlis + ' yanlış birim yönlendirmesi, ' + insan + ' güvenli şekilde insan incelemesine bırakıldı.';
    document.getElementById('hata-tablosu').hidden = false;
  }

  async function baslat() {
    const res = await fetch('veri-seti/anahtar-kelimeler.json');
    sozluk = await res.json();

    const alan = document.getElementById('sikayet-metni');
    document.getElementById('tahmin-btn').addEventListener('click', function () {
      const deger = alan.value.trim();
      if (!deger) {
        alert('Lütfen sınıflandırmak için en az bir kelimelik şikâyet metni girin.');
        return;
      }
      sonucuGoster(siniflandir(deger));
    });

    document.getElementById('temizle-btn').addEventListener('click', function () {
      alan.value = '';
      document.getElementById('sonuc-alani').hidden = true;
    });

    document.querySelectorAll('.ornek-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        alan.value = btn.getAttribute('data-ornek');
        sonucuGoster(siniflandir(alan.value));
      });
    });

    document.getElementById('test-calistir-btn').addEventListener('click', topluTestCalistir);
  }

  baslat();
})();
