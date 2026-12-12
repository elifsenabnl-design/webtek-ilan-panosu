# Staj ve İş İlanı Panosu

Elif Sena Benli  
Yayın adresi: https://elifsenabnl-design.github.io/webtek-ilan-panosu/

## Yaptıklarım

**Adım 0 (Git ve GitHub Pages):** "GitHub'da depo açtım, bilgisayara git clone ile indirdim, ilk dosyayı git push ile gönderdim ve Pages'i açtım."

**Adım 1 (Anlamsal iskelet):** "Sayfayı header, main, section gibi anlamsal (semantic) HTML5 öğelerle böldüm çünkü hem sayfa yapısını okunabilir/bakımı kolay hale getirdim hem de ekran okuyucular ve arama motorları için sayfa hiyerarşisini netleştirdim."

**Adım 2 (Başvuru formu):** "Forma text, number, select (veya email/tel) alanları koydum, doğrulamayı HTML5 form doğrulama öznitelikleri (required, min, max, pattern) ve/veya JavaScript kontrolü ile yaptım. Telefon için type="tel" (ve inputmode="tel" / pattern) kullandım."

**Adım 3 (Tema):** "Renk tonumu CSS özel değişkenleri (:root içinde --ana-renk, --ikincil-renk vb.) olarak belirledim çünkü tüm sayfadaki renk uyumunu tek merkezden yönetmek istedim. Tek bir değişken değişince tüm arayüzdeki ilgili bileşenlerin rengi anında ve tutarlı şekilde güncellendi."

**Adım 4 (Duyarlı ızgara):** "İlanları CSS Grid (display: grid) ile ızgara yaptım, ekran daralınca media query (@media) ve repeat(auto-fit, minmax(...)) / 1fr düzeni sayesinde sütun sayısını azaltıp kartların taşmadan alt alta dizilmesini sağladım."

**Adım 5 (JSON'dan ilan üretmek):** "İlanları fetch (ve async/await ile .json()) ile JSON dosyasından çektim. if (!response.ok) (ve try/catch) kontrolünü ekledim çünkü ağ hatası, dosya bulunamaması veya bozuk JSON durumunda uygulamanın sessizce çökmesini önleyip kullanıcıya anlaşılır bir hata mesajı gösterebilmek istedim."

**Adım 6 (Süzgeç ve arama):** "Alan ve arama için Array.prototype.filter() kullandım. Küçük harfe çevirirken .toLowerCase() (veya .toLocaleLowerCase('tr-TR')) kullandım çünkü büyük-küçük harf farkından dolayı kullanıcı aramalarının eşleşmeme sorununu ortadan kaldırmak istedim."

**Adım 7 (Başvuracaklarım):** "Listeyi localStorage (localStorage.setItem / JSON.stringify ve JSON.parse) ile tarayıcıda sakladım. Tıklamayı olay delegasyonu (event delegation ile üst kapsayıcıda addEventListener('click', ...) ve e.target.closest(...)) ile dinledim çünkü dinamik olarak oluşturulan veya filtrelenen ilan kartlarına tek tek olay bağlamak yerine tek bir dinleyiciyle performansı korumak ve yeni eklenen öğeleri de kapsamak istedim."

**Adım 8 (Modüller):** "Veri çekme kısmını api.js (veya veri.js / ilanServisi.js) dosyasına taşıdım, export (named veya default export) ile dışarı açıp import ile aldım."

## Yapay zekâ kullanımı

Bu ödevde Claude yapay zekâ aracını kullandım. Git ve GitHub kurulumunda,
hata mesajlarını anlamada ve kod parçalarının yazılmasında yardım aldım. Kodların ne
işe yaradığını adım adım anlatmasını istedim. Deneyin kutularını kendim yaptım,
README'deki adım açıklamalarını kendi sözlerimle yazdım.