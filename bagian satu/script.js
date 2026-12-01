/* =========================================================
   1. PRELOADER
========================================================= */
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.classList.remove('loading');
        }, 500);
    }
});

/* =========================================================
   2. SCROLL REVEAL
========================================================= */
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* =========================================================
   3. NAVBAR SCROLL EFFECT
========================================================= */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* =========================================================
   4. MOBILE MENU TOGGLE (Hamburger)
========================================================= */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Cegah scroll saat menu kebuka
        if (navLinks.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

    // Tutup menu saat link diklik
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto'; // Balikin scroll
        });
    });
}

/* =========================================================
   5. ACTIVE NAVIGATION
========================================================= */
const sections = document.querySelectorAll('section[id], header[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* =========================================================
   6. CUSTOM CURSOR GLOW
========================================================= */
const cursorGlow = document.getElementById('cursorGlow');

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.style.opacity = '1';
    });

    function animateGlow() {
        glowX += (mouseX - glowX) * 0.1;
        glowY += (mouseY - glowY) * 0.1;
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
        requestAnimationFrame(animateGlow);
    }
    animateGlow();

    document.addEventListener('mouseleave', () => {
        cursorGlow.style.opacity = '0';
    });
}
/* FEATURED DESTINATIONS — MANAGE AND OPEN DETAILS */
(() => {
 const grid=document.querySelector('#destinations .dest-grid'),header=document.querySelector('#destinations .section-header'); if(!grid||!header)return;
 const key='summitfund-featured-destinations'; let saved=[]; try{saved=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
 saved.forEach(item=>{if(!item.id)item.id=String(Date.now())+'-'+Math.random().toString(16).slice(2)}); try{localStorage.setItem(key,JSON.stringify(saved))}catch{}; let editingId=null; const actions=document.createElement('div'); actions.className='destination-actions'; actions.innerHTML='<button class="add-destination-toggle" type="button"><i class="fa-solid fa-plus"></i> Tambah Destinasi</button>'; header.appendChild(actions);
 const form=document.createElement('form'); form.className='destination-form'; form.hidden=true; form.innerHTML=`<div class="destination-form-heading"><h3>Tambahkan destinasi</h3><p>Lengkapi informasi dan cerita singkat destinasi.</p></div><label>Nama gunung<input name="name" placeholder="Contoh: Gunung Prau" required maxlength="60"></label><label>Lokasi<input name="location" placeholder="Contoh: Dieng, Jawa Tengah" required maxlength="80"></label><label>Ketinggian<input name="height" placeholder="Contoh: 2.565 m" required maxlength="20"></label><label>Pilih foto<input name="upload" type="file" accept="image/*"></label><label>Atau URL foto<input name="imageUrl" type="url" placeholder="https://..."></label><label class="destination-description-field">Penjelasan singkat<textarea name="description" placeholder="Ceritakan karakter atau hal menarik dari gunung ini." maxlength="700" rows="3"></textarea></label><div class="destination-form-actions"><button class="destination-cancel" type="button">Batal</button><button class="destination-submit" type="submit">Simpan Destinasi</button></div><p class="destination-form-message" aria-live="polite"></p>`; header.insertAdjacentElement('afterend',form);
 const toast=document.createElement('div'); toast.className='destination-toast'; toast.setAttribute('role','status'); toast.setAttribute('aria-live','polite'); document.body.appendChild(toast); let toastTimer; const notify=m=>{toast.textContent=m;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),3000)};
 const href=card=>{const id=card.dataset.destinationId;if(id)return `detail.html?customId=${encodeURIComponent(id)}`;const title=card.querySelector('h3')?.textContent.trim()||'Gunung',p=card.querySelectorAll('.dest-info p'),prov=p[0]?.textContent.trim()||'Indonesia',height=p[1]?.textContent.trim().replace(/\s*m$/i,'')||'',foto=card.querySelector('img')?.src||'';return 'detail.html?'+new URLSearchParams({gunung:title,prov,tinggi:height,foto})};
 const makeCard=item=>{const card=document.createElement('article');card.className='dest-card reveal visible user-destination';card.dataset.destinationId=item.id;card.tabIndex=0;card.setAttribute('role','link');card.setAttribute('aria-label',`Lihat penjelasan ${item.name}`);const img=document.createElement('img');img.src=item.image;img.alt=item.name;img.loading='lazy';const info=document.createElement('div');info.className='dest-info';const title=document.createElement('h3');title.textContent=item.name;const loc=document.createElement('p'),pin=document.createElement('i');pin.className='fa-solid fa-location-dot';loc.append(pin,document.createTextNode(' '+item.location));const alt=document.createElement('p'),mount=document.createElement('i');mount.className='fa-solid fa-mountain';alt.append(mount,document.createTextNode(' '+item.height));const arrow=document.createElement('span');arrow.className='btn-arrow';arrow.setAttribute('aria-hidden','true');arrow.innerHTML='<i class="fa-solid fa-arrow-right"></i>';const controls=document.createElement('div');controls.className='destination-card-controls';controls.innerHTML='<button type="button" data-action="edit" aria-label="Edit destinasi"><i class="fa-solid fa-pen"></i></button><button type="button" data-action="delete" aria-label="Hapus destinasi"><i class="fa-solid fa-trash"></i></button>';info.append(title,loc,alt,arrow,controls);card.append(img,info);return card};
 const render=()=>{grid.querySelectorAll('.user-destination').forEach(c=>c.remove());saved.forEach(item=>grid.appendChild(makeCard(item)))}; render();
 const reset=()=>{form.reset();editingId=null;form.hidden=true;form.querySelector('.destination-form-heading h3').textContent='Tambahkan destinasi';form.querySelector('.destination-submit').textContent='Simpan Destinasi';form.querySelector('.destination-form-message').textContent=''};
 actions.querySelector('button').onclick=()=>{if(form.hidden){reset();form.hidden=false;form.querySelector('[name="name"]').focus()}else reset()};form.querySelector('.destination-cancel').onclick=reset;
 const compress=file=>new Promise((resolve,reject)=>{if(!file.type.startsWith('image/'))return reject(Error('Pilih file gambar yang valid.'));if(file.size>8*1024*1024)return reject(Error('Ukuran foto maksimal 8 MB.'));const reader=new FileReader();reader.onerror=()=>reject(Error('Foto tidak bisa dibaca.'));reader.onload=()=>{const image=new Image();image.onerror=()=>reject(Error('Format foto tidak didukung.'));image.onload=()=>{const scale=Math.min(1,1400/Math.max(image.width,image.height)),canvas=document.createElement('canvas');canvas.width=Math.round(image.width*scale);canvas.height=Math.round(image.height*scale);canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);const data=canvas.toDataURL('image/jpeg',.72);data.length>650000?reject(Error('Foto terlalu besar setelah diproses. Pilih foto yang lebih kecil.')):resolve(data)};image.src=reader.result};reader.readAsDataURL(file)});
 form.addEventListener('submit',async e=>{e.preventDefault();const message=form.querySelector('.destination-form-message');message.textContent='';const values=new FormData(form),previous=editingId?saved.find(x=>x.id===editingId):null,file=values.get('upload');let image=String(values.get('imageUrl')||'').trim()||previous?.image||'';try{if(file&&file.size)image=await compress(file);if(!image)throw Error('Pilih foto atau isi URL foto terlebih dahulu.');const item={id:editingId||(crypto.randomUUID?crypto.randomUUID():String(Date.now())),name:String(values.get('name')).trim(),location:String(values.get('location')).trim(),height:String(values.get('height')).trim(),description:String(values.get('description')||'').trim(),image};const index=saved.findIndex(x=>x.id===item.id);if(index>=0)saved[index]=item;else saved.push(item);localStorage.setItem(key,JSON.stringify(saved));render();reset();notify(index>=0?'Destinasi berhasil diperbarui.':'Destinasi berhasil ditambahkan.')}catch(error){message.textContent=error.message||'Penyimpanan browser penuh. Gunakan foto yang lebih kecil.'}});
 grid.addEventListener('click',e=>{const card=e.target.closest('.dest-card');if(!card)return;const control=e.target.closest('[data-action]');if(!control){location.href=href(card);return}e.preventDefault();e.stopPropagation();const index=saved.findIndex(x=>x.id===card.dataset.destinationId);if(index<0)return;if(control.dataset.action==='delete'){if(!confirm(`Hapus ${saved[index].name} dari Featured Destinations?`))return;saved.splice(index,1);localStorage.setItem(key,JSON.stringify(saved));render();notify('Destinasi berhasil dihapus.');return}const item=saved[index];editingId=item.id;for(const field of ['name','location','height','description'])form.querySelector(`[name="${field}"]`).value=item[field]||'';form.querySelector('[name="imageUrl"]').value=item.image.startsWith('data:')?'':item.image;form.querySelector('.destination-form-heading h3').textContent=`Edit ${item.name}`;form.querySelector('.destination-submit').textContent='Simpan Perubahan';form.hidden=false;form.scrollIntoView({behavior:'smooth',block:'center'})});
 grid.addEventListener('keydown',e=>{if(e.target.matches('[data-action]'))return;const card=e.target.closest('.dest-card');if(card&&e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();location.href=href(card)}});
 document.querySelectorAll('.dest-grid .dest-card').forEach(card=>{card.tabIndex=0;card.setAttribute('role','link')});
 document.querySelectorAll('.journal-card').forEach(card=>{card.tabIndex=0;card.setAttribute('role','link');card.addEventListener('click',()=>location.href='Journal.html');card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();location.href='Journal.html'}})});
})();


/* SUMMITFUND LANGUAGE SWITCHER */
(() => {
  const translations = {
    "Home": ["Beranda", "Home", "ホーム", "الرئيسية"],
    "Explore": ["Jelajahi", "Explore", "探す", "استكشف"],
    "About": ["Tentang", "About", "私たちについて", "من نحن"],
    "Menu": ["Menu", "Menu", "メニュー", "القائمة"],
    "Scroll Down": ["Gulir ke bawah", "Scroll Down", "下にスクロール", "مرر للأسفل"],
    "DISCOVER THE BEAUTY OF NATURE": ["TEMUKAN KEINDAHAN ALAM", "DISCOVER THE BEAUTY OF NATURE", "自然の美しさを発見", "اكتشف جمال الطبيعة"],
    "Find Your Next": ["Temukan", "Find Your Next", "次の", "اكتشف"],
    "Adventure.": ["Petualanganmu.", "Adventure.", "冒険へ。", "مغامرتك القادمة"],
    "Discover breathtaking destinations": ["Temukan destinasi yang menakjubkan", "Discover breathtaking destinations", "息をのむ絶景に出会おう", "اكتشف وجهات تخطف الأنفاس"],
    "and experience the beauty of the mountains.": ["dan rasakan keindahan pegunungan.", "and experience the beauty of the mountains.", "山々の美しさを体験しよう。", "واستمتع بجمال الجبال"],
    "Explore Destinations": ["Jelajahi Destinasi", "Explore Destinations", "目的地を探す", "استكشف الوجهات"],
    "Featured Destinations": ["Destinasi Pilihan", "Featured Destinations", "おすすめの山", "وجهات مميزة"],
    "View All Destinations": ["Lihat Semua Destinasi", "View All Destinations", "すべての目的地を見る", "عرض جميع الوجهات"],
    "Tambah Destinasi": ["Tambah Destinasi", "Add Destination", "目的地を追加", "أضف وجهة"],
    "The World Is Bigger": ["Dunia Lebih Luas", "The World Is Bigger", "世界はもっと広い", "العالم أوسع"],
    "Than Your Comfort Zone.": ["dari Zona Nyamanmu.", "Than Your Comfort Zone.", "あなたの居心地のよい場所の外へ。", "من منطقة راحتك"],
    "ABOUT SUMMITFUND": ["TENTANG SUMMITFUND", "ABOUT SUMMITFUND", "SUMMITFUNDについて", "عن SUMMITFUND"],
    "Our Story": ["Cerita Kami", "Our Story", "私たちの物語", "قصتنا"],
    "Mountain Journal": ["Jurnal Pendakian", "Mountain Journal", "登山ジャーナル", "يوميات الجبال"],
    "View More Articles": ["Lihat Artikel Lainnya", "View More Articles", "記事をもっと見る", "عرض المزيد من المقالات"],
    "Gallery": ["Galeri", "Gallery", "ギャラリー", "معرض الصور"],
    "Lihat Semua": ["Lihat Semua", "View All", "すべて見る", "عرض الكل"],
    "Stay Inspired. Keep Exploring.": ["Terus Terinspirasi. Terus Menjelajah.", "Stay Inspired. Keep Exploring.", "好奇心を胸に、探検を続けよう。", "ابقَ ملهمًا، وواصل الاستكشاف"],
    "Subscribe to our journal and discover new places worth exploring.": ["Berlangganan jurnal kami dan temukan tempat baru yang layak dijelajahi.", "Subscribe to our journal and discover new places worth exploring.", "ジャーナルを購読して、新しい旅先を見つけましょう。", "اشترك في مجلتنا واكتشف أماكن جديدة تستحق الاستكشاف"],
    "Your email address": ["Alamat email kamu", "Your email address", "メールアドレス", "بريدك الإلكتروني"],
    "Subscribe": ["Berlangganan", "Subscribe", "購読する", "اشترك"],
    "All rights reserved.": ["Hak cipta dilindungi.", "All rights reserved.", "無断転載を禁じます。", "جميع الحقوق محفوظة"],
    "Explore Indonesia's Majestic Mountains": ["Jelajahi Pegunungan Megah Indonesia", "Explore Indonesia's Majestic Mountains", "インドネシアの雄大な山々を探そう", "استكشف جبال إندونيسيا الشامخة"],
    "Search mountain...": ["Cari gunung...", "Search mountain...", "山を検索...", "ابحث عن جبل..."],
    "All": ["Semua", "All", "すべて", "الكل"],
    "Bali & Nusa Tenggara": ["Bali & Nusa Tenggara", "Bali & Nusa Tenggara", "バリ・ヌサトゥンガラ", "بالي ونوسا تنجارا"],
    "Showing 1-140 of 140 mountains": ["Menampilkan 1–140 dari 140 gunung", "Showing 1-140 of 140 mountains", "全140座中 1～140座を表示", "عرض ١–١٤٠ من أصل ١٤٠ جبلًا"],
    "READY FOR YOUR NEXT SUMMIT?": ["SIAP UNTUK PENDAKIAN BERIKUTNYA?", "READY FOR YOUR NEXT SUMMIT?", "次の山頂を目指しませんか？", "هل أنت مستعد لقمتك القادمة؟"],
    "Plan Your Adventure Now": ["Rencanakan Petualanganmu", "Plan Your Adventure Now", "冒険を計画しよう", "خطط لمغامرتك الآن"],
    "Explore more mountains and start your journey today.": ["Jelajahi lebih banyak gunung dan mulai perjalananmu hari ini.", "Explore more mountains and start your journey today.", "さらに山を探して、今日から旅を始めましょう。", "استكشف المزيد من الجبال وابدأ رحلتك اليوم"],
    "Explore Maps": ["Jelajahi Peta", "Explore Maps", "地図を見る", "استكشف الخرائط"],
    "More Than": ["Lebih dari", "More Than", "ただの旅ではない", "أكثر من"],
    "Just a Journey": ["Sekadar Perjalanan", "Just a Journey", "旅そのもの以上", "مجرد رحلة"],
    "OUR STORY": ["CERITA KAMI", "OUR STORY", "私たちの物語", "قصتنا"],
    "A Journey": ["Sebuah Perjalanan", "A Journey", "旅の始まり", "رحلة"],
    "Born from Passion": ["Lahir dari Gairah", "Born from Passion", "情熱から生まれた", "ولدت من الشغف"],
    "Learn More": ["Pelajari Lebih Lanjut", "Learn More", "詳しく見る", "اعرف المزيد"],
    "Our Mission": ["Misi Kami", "Our Mission", "私たちの使命", "مهمتنا"],
    "Our Vision": ["Visi Kami", "Our Vision", "私たちのビジョン", "رؤيتنا"],
    "Our Values": ["Nilai Kami", "Our Values", "私たちの価値観", "قيمنا"],
    "WHY CHOOSE US": ["MENGAPA MEMILIH KAMI", "WHY CHOOSE US", "選ばれる理由", "لماذا تختارنا"],
    "Because Nature": ["Karena Alam", "Because Nature", "自然が", "لأن الطبيعة"],
    "Makes Life Better": ["Membuat Hidup Lebih Baik", "Makes Life Better", "暮らしを豊かにする", "تجعل الحياة أفضل"],
    "Let's Explore Together": ["Jelajahi Bersama Kami", "Let's Explore Together", "一緒に探検しよう", "لنستكشف معًا"],
    "Ready to Start Your Next Adventure?": ["Siap Memulai Petualangan Berikutnya?", "Ready to Start Your Next Adventure?", "次の冒険を始めませんか？", "هل أنت مستعد لبدء مغامرتك القادمة؟"],
    "Join Summitfund and be part of our journey.": ["Bergabunglah dengan Summitfund dan jadilah bagian dari perjalanan kami.", "Join Summitfund and be part of our journey.", "Summitfundと一緒に旅を始めましょう。", "انضم إلى Summitfund وكن جزءًا من رحلتنا"],
    "Explore Now": ["Jelajahi Sekarang", "Explore Now", "今すぐ探検", "استكشف الآن"],
    "Summitfund - Find Your Next Adventure": ["Summitfund - Temukan Petualanganmu", "Summitfund - Find Your Next Adventure", "Summitfund - 次の冒険へ", "Summitfund - اكتشف مغامرتك القادمة"],
    "Our Story - Summitfund": ["Cerita Kami - Summitfund", "Our Story - Summitfund", "私たちの物語 - Summitfund", "قصتنا - Summitfund"],
    "Detail Gunung - Summitfund": ["Detail Gunung - Summitfund", "Mountain Details - Summitfund", "山の詳細 - Summitfund", "تفاصيل الجبل - Summitfund"],
    "Mountain Journal - Summitfund": ["Jurnal Pendakian - Summitfund", "Mountain Journal - Summitfund", "登山ジャーナル - Summitfund", "يوميات الجبال - Summitfund"],
    "Explore Indonesia - Summitfund": ["Jelajahi Indonesia - Summitfund", "Explore Indonesia - Summitfund", "インドネシアを探検 - Summitfund", "استكشف إندونيسيا - Summitfund"],
    "Mountain": ["Gunung", "Mountain", "山", "جبل"],
    "Location": ["Lokasi", "Location", "場所", "الموقع"],
    "Ketinggian": ["Ketinggian", "Elevation", "標高", "الارتفاع"],
    "Tingkat Kesulitan": ["Tingkat Kesulitan", "Difficulty", "難易度", "مستوى الصعوبة"],
    "Estimasi Waktu": ["Estimasi Waktu", "Estimated Time", "所要時間", "الوقت المتوقع"],
    "Galeri Pendakian": ["Galeri Pendakian", "Hiking Gallery", "登山ギャラリー", "معرض صور التسلق"],
    "Informasi Pendakian": ["Informasi Pendakian", "Hiking Information", "登山情報", "معلومات التسلق"],
    "Pesan Guide Sekarang": ["Pesan Pemandu Sekarang", "Book a Guide Now", "ガイドを予約", "احجز مرشدًا الآن"],
    "Menengah": ["Menengah", "Moderate", "中級", "متوسط"],
    "2-3 Hari": ["2-3 Hari", "2-3 Days", "2～3日", "٢–٣ أيام"],
    "Kembali ke Home": ["Kembali ke Beranda", "Back to Home", "ホームに戻る", "العودة إلى الرئيسية"],
    "Kembali ke Journal": ["Kembali ke Jurnal", "Back to Journal", "ジャーナルに戻る", "العودة إلى اليوميات"],
    "Baca Selengkapnya": ["Baca Selengkapnya", "Read More", "続きを読む", "اقرأ المزيد"],
    "Tim Summitfund": ["Tim Summitfund", "Summitfund Team", "Summitfundチーム", "فريق Summitfund"],
    "Tanggal": ["Tanggal", "Date", "日付", "التاريخ"],
    "Waktu": ["Waktu", "Time", "時間", "الوقت"],
    "Cerita Pendaki": ["Cerita Pendaki", "Hiker Stories", "登山者の物語", "قصص المتسلقين"],
    "Nama Gunung": ["Nama Gunung", "Mountain Name", "山の名前", "اسم الجبل"],
    "Memuat cerita...": ["Memuat cerita...", "Loading story...", "ストーリーを読み込み中...", "جارٍ تحميل القصة..."],
    "Summitfund is here to inspire you to explore the beauty of nature and find a greater purpose beyond the ordinary.": ["Summitfund hadir untuk menginspirasi kamu menjelajahi keindahan alam dan menemukan makna yang lebih besar.", "Summitfund is here to inspire you to explore the beauty of nature and find a greater purpose beyond the ordinary.", "Summitfundは、自然の美しさを探求し、日常を超えた目的を見つけるきっかけを届けます。", "يسعى Summitfund إلى إلهامك لاستكشاف جمال الطبيعة واكتشاف هدف أعمق يتجاوز المألوف"],
    "Summitfund was founded with a simple belief: that every journey into nature can bring new perspective, stronger mindset, and a fuller life.": ["Summitfund didirikan dengan keyakinan sederhana: setiap perjalanan ke alam dapat membuka sudut pandang baru, menguatkan diri, dan membuat hidup lebih bermakna.", "Summitfund was founded with a simple belief: that every journey into nature can bring new perspective, stronger mindset, and a fuller life.", "Summitfundは、自然への旅が新しい視点と強い心、より豊かな人生をもたらすという信念から生まれました。", "تأسس Summitfund على إيمان بسيط: أن كل رحلة إلى الطبيعة تمنحنا منظورًا جديدًا وعزيمة أقوى وحياة أغنى"],
    "What started as a small idea among outdoor enthusiasts has grown into a platform that connects people with extraordinary destinations across the world.": ["Berawal dari gagasan kecil para pencinta alam, Summitfund berkembang menjadi platform yang menghubungkan orang dengan destinasi istimewa di seluruh dunia.", "What started as a small idea among outdoor enthusiasts has grown into a platform that connects people with extraordinary destinations across the world.", "アウトドア愛好家の小さなアイデアから始まり、世界の特別な目的地と人々をつなぐプラットフォームへと成長しました。", "بدأت الفكرة صغيرة بين عشاق الطبيعة، ثم أصبحت منصة تربط الناس بوجهات استثنائية حول العالم"],
    "To inspire and empower everyone to explore nature, discover new experiences, and live a more meaningful life.": ["Menginspirasi dan memberi kesempatan bagi semua orang untuk menjelajahi alam, menemukan pengalaman baru, dan menjalani hidup yang lebih bermakna.", "To inspire and empower everyone to explore nature, discover new experiences, and live a more meaningful life.", "誰もが自然を探求し、新しい体験に出会い、より豊かな人生を送れるよう後押しします。", "إلهام الجميع وتمكينهم من استكشاف الطبيعة واكتشاف تجارب جديدة وعيش حياة أكثر معنى"],
    "To become the leading platform for nature exploration and outdoor inspiration worldwide.": ["Menjadi platform terdepan untuk penjelajahan alam dan inspirasi kegiatan luar ruang di seluruh dunia.", "To become the leading platform for nature exploration and outdoor inspiration worldwide.", "世界中の自然探訪とアウトドアの魅力を届ける主要なプラットフォームを目指します。", "أن نصبح المنصة الرائدة لاستكشاف الطبيعة والإلهام للأنشطة الخارجية حول العالم"],
    "Adventure, Sustainability, Community, and a Better Tomorrow.": ["Petualangan, keberlanjutan, kebersamaan, dan masa depan yang lebih baik.", "Adventure, Sustainability, Community, and a Better Tomorrow.", "冒険、持続可能性、コミュニティ、そしてより良い明日。", "المغامرة والاستدامة والمجتمع وغد أفضل"],
    "At Summitfund, we believe in the power of nature to inspire, heal, and bring people together.": ["Di Summitfund, kami percaya alam memiliki kekuatan untuk menginspirasi, memulihkan, dan menyatukan manusia.", "At Summitfund, we believe in the power of nature to inspire, heal, and bring people together.", "Summitfundは、自然には人々にひらめきを与え、癒やし、つなぐ力があると信じています。", "نؤمن في Summitfund بقدرة الطبيعة على الإلهام والشفاء وجمع الناس"],
    "Curated destinations & travel guides": ["Destinasi pilihan dan panduan perjalanan", "Curated destinations & travel guides", "厳選した目的地と旅行ガイド", "وجهات مختارة وأدلة سفر"],
    "A growing community of explorers": ["Komunitas penjelajah yang terus berkembang", "A growing community of explorers", "広がり続ける探検者のコミュニティ", "مجتمع متنامٍ من المستكشفين"],
    "Commitment to sustainable travel": ["Komitmen terhadap perjalanan berkelanjutan", "Commitment to sustainable travel", "持続可能な旅への取り組み", "الالتزام بالسفر المستدام"],
    "Persiapan sederhana untuk perjalanan yang aman.": ["Persiapan sederhana untuk perjalanan yang aman.", "Simple preparation for a safe trip.", "安全な旅のためのシンプルな準備。", "استعدادات بسيطة لرحلة آمنة"],
    "Barang penting yang tidak boleh ketinggalan.": ["Barang penting yang tidak boleh ketinggalan.", "Essential items you should not leave behind.", "忘れずに持っていきたい必需品。", "أغراض أساسية لا ينبغي نسيانها"],
    "Langkah kecil untuk alam yang lebih baik.": ["Langkah kecil untuk alam yang lebih baik.", "Small steps toward a healthier natural world.", "自然をより良くするための小さな一歩。", "خطوات صغيرة نحو طبيعة أفضل"],
    "Menaklukkan Raksasa Lombok": ["Menaklukkan Raksasa Lombok", "Conquering Lombok's Giant", "ロンボクの巨峰に挑む", "تسلق عملاق لومبوك"],
    "Gunung Rinjani adalah impian bagi setiap pendaki sejati. Berdiri megah di Lombok, Nusa Tenggara Barat, Rinjani tidak hanya menawarkan puncak, tetapi juga sebuah mahakarya alam yang bernama Danau Segara Anak. Perjalanan menuju puncak adalah ujian ketangguhan fisik dan mental, melewati savana yang terik dan hutan tropis yang rimbun.": ["Gunung Rinjani adalah impian bagi setiap pendaki sejati. Berdiri megah di Lombok, Nusa Tenggara Barat, Rinjani tidak hanya menawarkan puncak, tetapi juga sebuah mahakarya alam yang bernama Danau Segara Anak. Perjalanan menuju puncak adalah ujian ketangguhan fisik dan mental, melewati savana yang terik dan hutan tropis yang rimbun.", "Mount Rinjani is a dream for every dedicated hiker. Rising majestically on Lombok in West Nusa Tenggara, it offers more than a summit: it is also home to the natural masterpiece of Segara Anak Lake. The journey to the top tests both physical and mental endurance, crossing sunlit savannas and lush tropical forests.", "リンジャニ山は、本格的な登山者にとって憧れの山です。西ヌサ・トゥンガラ州ロンボク島にそびえ、山頂だけでなく、自然の傑作であるセガラ・アナ湖も楽しめます。頂上までの道のりでは、日差しの強いサバンナや緑豊かな熱帯雨林を越え、体力と精神力が試されます。", "يُعد جبل رينجاني حلمًا لكل متسلق شغوف. يرتفع شامخًا في جزيرة لومبوك بمقاطعة نوسا تنجارا الغربية، ولا يقدم قمة فحسب، بل يضم أيضًا تحفة طبيعية هي بحيرة سيجارا أناك. ويختبر الطريق إلى القمة القدرة البدنية والذهنية عبر السافانا المشمسة والغابات الاستوائية الكثيفة."],
    "Salah satu momen paling epik adalah mendaki ke Plawangan Sembalun. Dari sini, Anda bisa melihat siluet Gunung Agung di Bali saat langit mulai terang. Danau Segara Anak, yang berwarna biru kehijauan, terlihat begitu tenang di tengah kawah raksasa. Banyak pendaki yang memilih untuk turun dan berendam di air panas alami (Aik Kalak) di tepi danau untuk mengobati pegal-pegal setelah perjalanan panjang.": ["Salah satu momen paling epik adalah mendaki ke Plawangan Sembalun. Dari sini, Anda bisa melihat siluet Gunung Agung di Bali saat langit mulai terang. Danau Segara Anak, yang berwarna biru kehijauan, terlihat begitu tenang di tengah kawah raksasa. Banyak pendaki yang memilih untuk turun dan berendam di air panas alami (Aik Kalak) di tepi danau untuk mengobati pegal-pegal setelah perjalanan panjang.", "One of the most memorable moments is climbing to Plawangan Sembalun. From here, you can see Mount Agung in Bali silhouetted against the brightening sky. The turquoise waters of Segara Anak Lake look peaceful within the vast crater. Many hikers descend to soak in the natural hot springs at Aik Kalak by the lake and soothe their muscles after the long trek.", "特に忘れられないのは、プラワンガン・センバルンへの登りです。空が明るくなる頃、ここからバリ島のアグン山のシルエットを望めます。巨大な火口の中にたたずむ青緑色のセガラ・アナ湖はとても穏やかです。長い道のりで疲れた体を癒やすため、湖畔の天然温泉アイク・カラクに立ち寄る登山者も多くいます。", "من أروع اللحظات الصعود إلى بلاوانغان سيمبالون. ومن هناك يمكن رؤية جبل أغونغ في بالي كظلّ مع بدء بزوغ الضوء. تبدو مياه بحيرة سيجارا أناك الفيروزية هادئة وسط الفوهة الهائلة. وينزل كثير من المتسلقين للاستحمام في الينابيع الساخنة الطبيعية في آيك كالاك قرب البحيرة، طلبًا للراحة بعد الرحلة الطويلة."],
    "Rinjani mengajarkan kita tentang batas kemampuan diri dan keindahan yang tak ternilai. Namun, medannya yang ekstrem menuntut persiapan fisik berbulan-bulan, logistik yang matang, dan pemandu lokal yang berpengalaman. Jika Anda siap dengan tantangannya, Rinjani akan memberikan salah satu pengalaman pendakian paling tak terlupakan di Asia Tenggara.": ["Rinjani mengajarkan kita tentang batas kemampuan diri dan keindahan yang tak ternilai. Namun, medannya yang ekstrem menuntut persiapan fisik berbulan-bulan, logistik yang matang, dan pemandu lokal yang berpengalaman. Jika Anda siap dengan tantangannya, Rinjani akan memberikan salah satu pengalaman pendakian paling tak terlupakan di Asia Tenggara.", "Rinjani teaches us about our limits and the priceless beauty of nature. Its rugged terrain demands months of physical preparation, careful planning, and an experienced local guide. If you are ready for the challenge, Rinjani offers one of the most unforgettable hiking experiences in Southeast Asia.", "リンジャニ山は、自分の限界と、かけがえのない自然の美しさを教えてくれます。しかし険しい山道に備え、数か月前から体力づくりを行い、装備や行程を整え、経験豊富な現地ガイドを手配する必要があります。その挑戦に備えた人には、東南アジアでも忘れられない登山体験が待っています。", "يعلّمنا رينجاني حدود قدراتنا وجمال الطبيعة الذي لا يُقدّر بثمن. لكن تضاريسه الوعرة تتطلب إعدادًا بدنيًا لأشهر، وتجهيزًا جيدًا، ومرشدًا محليًا خبيرًا. وإذا كنت مستعدًا للتحدي، فسيمنحك رينجاني واحدة من أكثر تجارب التسلق رسوخًا في الذاكرة بجنوب شرق آسيا."],
    "Sangat Sulit": ["Sangat Sulit", "Very Difficult", "非常に難しい", "صعب للغاية"],
    "3-4 Hari": ["3-4 Hari", "3-4 Days", "3～4日", "٣–٤ أيام"],
    "Menyapa Fajar di Lautan Pasir": ["Menyapa Fajar di Lautan Pasir", "Greeting the Dawn over the Sea of Sand", "砂の海に昇る朝日", "استقبل الفجر فوق بحر الرمال"],
    "Gunung Bromo bukan sekadar gunung; ia adalah ikon Jawa Timur yang telah mendunia. Terkenal dengan kawahnya yang menganga lebar dan lautan pasir yang luas, Bromo menawarkan pemandangan surealis yang seolah bukan berasal dari bumi. Berdiri di Penanjakan saat matahari terbit, Anda akan disuguhi panorama magis di mana kabut tipis menyelimuti kaki gunung, menciptakan ilusi seolah Bromo sedang melayang di atas awan.": ["Gunung Bromo bukan sekadar gunung; ia adalah ikon Jawa Timur yang telah mendunia. Terkenal dengan kawahnya yang menganga lebar dan lautan pasir yang luas, Bromo menawarkan pemandangan surealis yang seolah bukan berasal dari bumi. Berdiri di Penanjakan saat matahari terbit, Anda akan disuguhi panorama magis di mana kabut tipis menyelimuti kaki gunung, menciptakan ilusi seolah Bromo sedang melayang di atas awan.", "Mount Bromo is more than a mountain; it is an iconic landmark of East Java known around the world. Its vast sea of sand and enormous crater create an almost otherworldly landscape. Watch the sunrise from Penanjakan as mist gathers around the mountain, making Bromo appear to float above the clouds.", "ブロモ山は単なる山ではなく、世界に知られる東ジャワの象徴です。広大な砂の海と大きな火口が、まるで別世界のような景色を生み出します。日の出の時間にペナンジャカンに立つと、山麓を包む霧の中でブロモ山が雲の上に浮かんでいるように見えます。", "جبل برومو أكثر من مجرد جبل؛ فهو معلم شهير في جاوة الشرقية يعرفه العالم. يخلق بحر الرمال الشاسع والفوهة الهائلة مشهدًا يبدو من عالم آخر. شاهد الشروق من بينانجاكان، حيث يلف الضباب سفح الجبل فيبدو برومو كأنه يطفو فوق السحاب."],
    "Pendakian ke Bromo sangat bersahabat bagi pemula. Anda bisa menyewa kuda atau jeep 4x4 untuk menembus lautan pasir. Udara di sini dingin dan berdebu, jadi masker dan jaket tebal adalah teman wajib. Jangan lupa untuk mendaki 250 anak tangga menuju bibir kawahnya. Bau belerang akan menyambut, namun rasa takjub saat melihat kepulan asap dari perut bumi akan membayar semua usaha Anda.": ["Pendakian ke Bromo sangat bersahabat bagi pemula. Anda bisa menyewa kuda atau jeep 4x4 untuk menembus lautan pasir. Udara di sini dingin dan berdebu, jadi masker dan jaket tebal adalah teman wajib. Jangan lupa untuk mendaki 250 anak tangga menuju bibir kawahnya. Bau belerang akan menyambut, namun rasa takjub saat melihat kepulan asap dari perut bumi akan membayar semua usaha Anda.", "Bromo is accessible to beginners. You can ride a horse or take a 4x4 jeep across the sea of sand. The air is cold and dusty, so bring a mask and a warm jacket. Climb the 250 steps to the crater rim; the sulfur scent and rising volcanic steam make the effort worthwhile.", "ブロモ山は初心者にも比較的登りやすく、砂の海を馬や四輪駆動車で進むこともできます。空気は冷たく砂ぼこりが舞うため、マスクと厚手の上着を用意しましょう。火口へ続く250段の階段を上ると硫黄の匂いが漂いますが、地中から立ち上る噴煙の光景が疲れを忘れさせてくれます。", "يُعد برومو مناسبًا للمبتدئين. يمكنك استئجار حصان أو ركوب سيارة دفع رباعي لعبور بحر الرمال. الطقس بارد ومغبر، لذا أحضر كمامة وسترة دافئة. اصعد ٢٥٠ درجة إلى حافة الفوهة؛ فرائحة الكبريت ومشهد الأبخرة البركانية يستحقان العناء."],
    "Bagi suku Tengger, Bromo adalah tempat suci. Setiap tahun, mereka menggelar upacara Yadnya Kasada dengan melemparkan sesajen ke kawah. Menghormati budaya lokal dan menjaga kebersihan lautan pasir adalah kunci utama. Jadi, kapan Anda ingin merasakan sensasi berjalan di atas lautan pasir dan menyaksikan kemegahan alam yang luar biasa ini?": ["Bagi suku Tengger, Bromo adalah tempat suci. Setiap tahun, mereka menggelar upacara Yadnya Kasada dengan melemparkan sesajen ke kawah. Menghormati budaya lokal dan menjaga kebersihan lautan pasir adalah kunci utama. Jadi, kapan Anda ingin merasakan sensasi berjalan di atas lautan pasir dan menyaksikan kemegahan alam yang luar biasa ini?", "Bromo is sacred to the Tengger people, who hold the annual Yadnya Kasada ceremony by offering gifts into the crater. Respect local traditions and keep the sea of sand clean. When will you experience this extraordinary landscape for yourself?", "テンゲル族にとってブロモ山は聖なる場所です。毎年、ヤドニャ・カサダの儀式で供物を火口へ捧げます。地域の文化を尊重し、砂の海をきれいに保ちましょう。この壮大な自然の中を歩く体験を、あなたもしてみませんか。", "يُعد برومو مكانًا مقدسًا لدى شعب تنغر، ويقيمون كل عام مراسم يادنيا كاسادا بإلقاء القرابين في الفوهة. احترم التقاليد المحلية وحافظ على نظافة بحر الرمال. متى ستخوض تجربة السير في هذا المشهد الطبيعي المذهل؟"],
    "Atap Tertinggi Tanah Jawa": ["Atap Tertinggi Tanah Jawa", "The Highest Roof of Java", "ジャワ島の最高峰", "أعلى قمة في جاوة"],
    "Mahameru. Nama yang begitu megah untuk gunung tertinggi di Pulau Jawa ini. Gunung Semeru selalu menyimpan daya tarik mistis dan tantangan tersendiri. Terletak di Taman Nasional Bromo Tengger Semeru, perjalanan menuju puncaknya dimulai dari Ranu Pani, melewati bukit-bukit bernama Ranu Kumbolo yang memesona, sebelum akhirnya tiba di Kalimati (kamp terakhir).": ["Mahameru. Nama yang begitu megah untuk gunung tertinggi di Pulau Jawa ini. Gunung Semeru selalu menyimpan daya tarik mistis dan tantangan tersendiri. Terletak di Taman Nasional Bromo Tengger Semeru, perjalanan menuju puncaknya dimulai dari Ranu Pani, melewati bukit-bukit bernama Ranu Kumbolo yang memesona, sebelum akhirnya tiba di Kalimati (kamp terakhir).", "Mahameru is the grand name of Java's highest mountain. Semeru holds a powerful mystique and a challenge of its own. In Bromo Tengger Semeru National Park, the route begins at Ranu Pani, passes the beautiful hills and lake of Ranu Kumbolo, and continues to Kalimati, the final camp.", "マハメルは、ジャワ島最高峰にふさわしい壮大な名です。スメル山には神秘的な魅力と独自の厳しさがあります。ブロモ・テンゲル・スメル国立公園にある登山道はラヌ・パニから始まり、美しいラヌ・クンボロを経て最終キャンプのカリマティへ続きます。", "ماها ميرُو هو الاسم المهيب لأعلى جبل في جزيرة جاوة. يحمل جبل سيميرو سحرًا غامضًا وتحديًا خاصًا. يبدأ المسار في متنزه برومو تنغر سيميرو الوطني من رانو باني، مرورًا بتلال وبحيرة رانو كومبولو الجميلة، وصولًا إلى كاليماتي، المخيم الأخير."],
    "Puncak sebenarnya dari Semeru adalah Mahameru, namun letusan kawah Jonggring Saloko seringkali membatasi akses pendaki. Meski begitu, perjalanan menembus pasir dan kerikil terjal (tanjakan cinta) di tengah malam untuk mencapai puncak adalah ujian sejati. Jika cuaca mendukung, Anda akan disuguhi pemandangan kepulan asap kawah yang mengeluarkan lava pijar, sebuah pertunjukan alam yang mengingatkan kita akan kedahsyatan Sang Pencipta.": ["Puncak sebenarnya dari Semeru adalah Mahameru, namun letusan kawah Jonggring Saloko seringkali membatasi akses pendaki. Meski begitu, perjalanan menembus pasir dan kerikil terjal (tanjakan cinta) di tengah malam untuk mencapai puncak adalah ujian sejati. Jika cuaca mendukung, Anda akan disuguhi pemandangan kepulan asap kawah yang mengeluarkan lava pijar, sebuah pertunjukan alam yang mengingatkan kita akan kedahsyatan Sang Pencipta.", "Semeru's true summit is Mahameru, though eruptions from Jonggring Saloko crater often restrict access. The midnight climb over steep sand and loose gravel, known as the Love Slope, is a true test. When conditions allow, glowing lava and plumes from the crater create a humbling display of nature's power.", "スメル山の真の頂はマハメルですが、ジョングリン・サロコ火口の噴火により登山が制限されることがあります。それでも、夜中に急な砂礫の斜面「タンjakan・チンタ」を越える道のりは大きな試練です。条件が整えば、火口から立ち上る噴煙や赤く輝く溶岩を目にし、自然の力を実感できます。", "قمة سيميرو الحقيقية هي ماها ميرُو، لكن ثوران فوهة جونغرينغ سالوكو يقيّد الوصول إليها كثيرًا. ويُعد الصعود ليلًا عبر الرمال والحصى الحاد، المعروف بمنحدر الحب، اختبارًا حقيقيًا. وعندما تسمح الظروف، تمنحك أعمدة الدخان والحمم المتوهجة مشهدًا يذكّر بقوة الطبيعة."],
    "Mendaki Semeru bukan untuk yang lemah hati. Suhu yang bisa mencapai titik beku, angin kencang, dan jalur yang menanjak tajam menuntut fisik prima. Namun, keindahan Ranu Kumbolo di pagi hari dan rasa bangga berdiri di puncak tertinggi Jawa adalah hadiah yang tiada tara. Ingatlah, alam adalah guru terbaik bagi mereka yang mau mendengarkannya.": ["Mendaki Semeru bukan untuk yang lemah hati. Suhu yang bisa mencapai titik beku, angin kencang, dan jalur yang menanjak tajam menuntut fisik prima. Namun, keindahan Ranu Kumbolo di pagi hari dan rasa bangga berdiri di puncak tertinggi Jawa adalah hadiah yang tiada tara. Ingatlah, alam adalah guru terbaik bagi mereka yang mau mendengarkannya.", "Semeru is not for the faint-hearted. Freezing temperatures, strong winds, and steep trails demand excellent fitness. In return, sunrise over Ranu Kumbolo and the pride of standing on Java's highest summit are extraordinary rewards. Nature is the best teacher for those willing to listen.", "スメル山は、覚悟のある登山者向けの山です。氷点近くまで下がる気温、強風、急斜面に備えた体力が必要です。その先には、朝のラヌ・クンボロの美しさと、ジャワ島最高峰に立つ喜びが待っています。耳を傾ける人にとって、自然は最高の教師です。", "لا يناسب تسلق سيميرو ضعاف القلوب؛ فالطقس الذي قد يبلغ التجمد والرياح القوية والمنحدرات الحادة تتطلب لياقة عالية. لكن جمال رانو كومبولو عند الشروق وفخر الوقوف على أعلى قمة في جاوة مكافأة لا تضاهى. تذكّر أن الطبيعة أفضل معلم لمن يصغي إليها."],
    "Jalur Sabana dan Panorama Jawa Tengah": ["Jalur Sabana dan Panorama Jawa Tengah", "Savanna Trails and Central Java Views", "サバンナの道と中部ジャワの眺望", "مسارات السافانا وإطلالات جاوة الوسطى"],
    "Gunung Merbabu di Jawa Tengah dikenal dengan jalur hutan pegunungan dan padang sabananya. Dari kawasan puncak, pendaki dapat menikmati panorama beberapa gunung di sekitarnya saat cuaca cerah.": ["Gunung Merbabu di Jawa Tengah dikenal dengan jalur hutan pegunungan dan padang sabananya. Dari kawasan puncak, pendaki dapat menikmati panorama beberapa gunung di sekitarnya saat cuaca cerah.", "Mount Merbabu in Central Java is known for its mountain forests and open savanna trails. On a clear day, hikers at the summit can enjoy views of several surrounding peaks.", "中部ジャワのムルバブ山は、山地の森と広がるサバンナの登山道で知られています。晴れた日には、山頂から周囲の山々を見渡せます。", "يشتهر جبل ميربابو في جاوة الوسطى بغاباته الجبلية ومسارات السافانا المفتوحة. وفي الأيام الصافية، يستمتع المتسلقون من القمة بإطلالات على عدة جبال مجاورة."],
    "Jalur Selo, Suwanting, dan Wekas memiliki karakter serta durasi berbeda. Pilih jalur sesuai kondisi fisik dan cek aturan serta status operasional resmi sebelum berangkat.": ["Jalur Selo, Suwanting, dan Wekas memiliki karakter serta durasi berbeda. Pilih jalur sesuai kondisi fisik dan cek aturan serta status operasional resmi sebelum berangkat.", "The Selo, Suwanting, and Wekas routes differ in terrain and duration. Choose one that suits your fitness, and check official rules and trail status before setting out.", "セロ、スワンティン、ウェカスの各ルートは、地形や所要時間が異なります。体力に合ったルートを選び、出発前に公式の規則と登山道の状況を確認してください。", "تختلف مسارات سيلو وسوانتينغ وويكاس في طبيعتها ومدتها. اختر المسار المناسب للياقتك، وتحقق من القواعد الرسمية وحالة المسارات قبل الانطلاق."],
    "Siapkan air dan perlengkapan menghadapi perubahan cuaca. Ikuti arahan petugas, jangan keluar dari jalur, dan bawa kembali semua sampah.": ["Siapkan air dan perlengkapan menghadapi perubahan cuaca. Ikuti arahan petugas, jangan keluar dari jalur, dan bawa kembali semua sampah.", "Bring enough water and gear for changing weather. Follow ranger instructions, stay on the trail, and carry all rubbish back with you.", "天候の変化に備えて水と装備を用意しましょう。係員の指示に従い、登山道を外れず、ごみはすべて持ち帰ってください。", "أحضر كمية كافية من الماء ومعدات تناسب تغير الطقس. اتبع تعليمات المسؤولين، ولا تخرج عن المسار، وأعد جميع نفاياتك معك."],
    "Sulit": ["Sulit", "Difficult", "難しい", "صعب"],
    "Mudah": ["Mudah", "Easy", "易しい", "سهل"],
    "1-2 Hari": ["1-2 Hari", "1-2 Days", "1～2日", "يوم إلى يومين"],
    "Pilih bahasa": ["Pilih bahasa", "Choose language", "言語を選択", "اختر اللغة"]
  };
  const translationLookup = new Map();
  Object.values(translations).forEach(choices => choices.forEach(value => translationLookup.set(value, choices)));
  const languages = ["id", "en", "ja", "ar"];
  const storageKey = "summitfund-language";
  const getLanguage = () => {
    try { const saved = localStorage.getItem(storageKey); return languages.includes(saved) ? saved : "id"; }
    catch { return "id"; }
  };
  let currentLanguage = getLanguage();
  const langIndex = languages.indexOf(currentLanguage);
  const translateNode = node => {
    if (node.nodeType !== Node.TEXT_NODE || !node.nodeValue.trim()) return;
    const value = node.nodeValue.trim().replace(/\s+/g, " ");
    const choices = translationLookup.get(value);
    if (!choices) return;
    node.nodeValue = choices[languages.indexOf(currentLanguage)];
  };
  const applyLanguage = language => {
    currentLanguage = language;
    const index = languages.indexOf(language);
    document.documentElement.lang = language;
    const titleChoices = translationLookup.get(document.title);
    if (titleChoices) document.title = titleChoices[index];
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[placeholder]").forEach(el => {
      const choices = translationLookup.get(el.getAttribute("placeholder"));
      if (choices) el.setAttribute("placeholder", choices[index]);
    });
    document.querySelectorAll("[aria-label]").forEach(el => {
      const choices = translationLookup.get(el.getAttribute("aria-label"));
      if (choices) el.setAttribute("aria-label", choices[index]);
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateNode(node);
    document.querySelectorAll(".language-switcher, #languagePicker").forEach(select => { select.value = language; });
    try { localStorage.setItem(storageKey, language); } catch {}
    document.dispatchEvent(new CustomEvent("summitfund:languagechange", { detail: { language } }));
  };
  const addSwitcher = nav => {
    const existingPicker = nav.querySelector("#languagePicker");
    if (existingPicker) {
      existingPicker.addEventListener("change", () => applyLanguage(existingPicker.value));
      existingPicker.value = currentLanguage;
      return;
    }
    if (nav.querySelector(".language-switcher")) return;
    const select = document.createElement("select");
    select.className = "language-switcher";
    select.setAttribute("aria-label", "Pilih bahasa");
    select.innerHTML = '<option value="id">ID</option><option value="en">EN</option><option value="ja">JP</option><option value="ar">AR</option>';
    select.value = currentLanguage;
    select.addEventListener("change", () => applyLanguage(select.value));
    const hamburger = nav.querySelector(".hamburger");
    nav.insertBefore(select, hamburger || null);
  };
  document.querySelectorAll(".navbar").forEach(addSwitcher);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "childList") record.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) translateNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) {
          const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
          let child;
          while ((child = walker.nextNode())) translateNode(child);
        }
      });
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
  window.SummitI18n = { getLanguage: () => currentLanguage };
  applyLanguage(currentLanguage);
})();


/* Resolve missing mountain photos from licensed Wikimedia Commons files. */
window.MountainImages = (() => {
  const cache = new Map();
  const normalize = value => value.toLowerCase().replace(/^mount\s+|^gunung\s+/, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const keyForCredit = name => normalize(name).replace(/\s+/g, '-');

  async function findPhoto(name) {
    const key = normalize(name);
    if (cache.has(key)) return cache.get(key);
    const promise = (async () => {
      const baseName = name.replace(/\s*\([^)]*\)\s*$/, '').trim();
      try {
        const params = new URLSearchParams({
          action: 'query',
          generator: 'search',
          gsrsearch: baseName + ' mountain',
          gsrnamespace: '6',
          gsrlimit: '20',
          prop: 'imageinfo',
          iiprop: 'url|extmetadata',
          iiurlwidth: '900',
          format: 'json',
          origin: '*'
        });
        const response = await fetch('https://commons.wikimedia.org/w/api.php?' + params.toString());
        if (response.ok) {
          const result = await response.json();
          const pages = Object.values(result.query?.pages || {});
          const baseKey = normalize(baseName);
          const relevant = pages
            .filter(page => page.imageinfo?.[0]?.thumburl && normalize(page.title).includes(baseKey))
            .sort((a, b) => normalize(a.title).length - normalize(b.title).length)[0];
          if (relevant) {
            const image = relevant.imageinfo[0];
            const metadata = image.extmetadata || {};
            const title = relevant.title.replace(/^File:/, '');
            return {
              url: image.thumburl,
              title,
              source: 'https://commons.wikimedia.org/wiki/' + encodeURIComponent(relevant.title.replace(/ /g, '_')),
              license: metadata.LicenseShortName?.value || 'Wikimedia Commons'
            };
          }
        }
      } catch {}
      try {
        const url = 'https://en.wikipedia.org/w/rest.php/v1/search/page?q=' + encodeURIComponent('Mount ' + baseName + ' Indonesia') + '&limit=8';
        const response = await fetch(url, { headers: { Accept: 'application/json' } });
        if (response.ok) {
          const result = await response.json();
          const relevant = (result.pages || [])
            .filter(page => page.thumbnail?.url && normalize(page.title).includes(normalize(baseName)))
            .sort((a, b) => normalize(a.title).length - normalize(b.title).length)[0];
          if (relevant) {
            return {
              url: relevant.thumbnail.url.startsWith('//') ? 'https:' + relevant.thumbnail.url : relevant.thumbnail.url,
              title: relevant.title,
              source: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(relevant.key || relevant.title.replace(/ /g, '_')),
              license: 'Wikipedia article image'
            };
          }
        }
      } catch {}
      return null;
    })();
    cache.set(key, promise);
    return promise;
  }

  async function resolve(img, name = img.dataset.mountain || img.alt || '') {
    if (!img || img.dataset.photoLookup === 'done') return false;
    img.dataset.photoLookup = 'done';
    const photo = await findPhoto(name);
    if (!photo) { img.style.display = 'none'; return false; }
    img.src = photo.url;
    img.alt = name + ' — ' + photo.title;
    img.title = 'Photo: ' + photo.title + ' (' + photo.license + ')';
    img.dataset.photoSource = photo.source;
    const parent = img.parentElement;
    const creditKey = keyForCredit(name);
    if (parent && !Array.from(parent.querySelectorAll('.mountain-photo-credit')).some(link => link.dataset.for === creditKey)) {
      if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
      const credit = document.createElement('a');
      credit.className = 'mountain-photo-credit';
      credit.dataset.for = creditKey;
      credit.href = photo.source;
      credit.target = '_blank';
      credit.rel = 'noopener noreferrer';
      credit.textContent = 'Photo: ' + photo.title + ' · ' + photo.license;
      credit.addEventListener('click', event => event.stopPropagation());
      parent.appendChild(credit);
    }
    return true;
  }
  return { resolve, findPhoto };
})();



/* ACCESSIBLE GALLERY LIGHTBOX */
(() => {
    const gallery = document.querySelector('#gallery-grid');
    if (!gallery) return;

    const images = Array.from(gallery.querySelectorAll('img'));
    if (!images.length) return;

    const lightbox = document.createElement('div');
    lightbox.className = 'gallery-lightbox';
    lightbox.hidden = true;
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Tampilan foto galeri');
    lightbox.innerHTML = `<button class="gallery-lightbox-close" type="button" aria-label="Tutup galeri">&times;</button><button class="gallery-lightbox-prev" type="button" aria-label="Foto sebelumnya">&#10094;</button><figure><img class="gallery-lightbox-image" alt=""><figcaption></figcaption></figure><button class="gallery-lightbox-next" type="button" aria-label="Foto berikutnya">&#10095;</button>`;
    document.body.appendChild(lightbox);

    const preview = lightbox.querySelector('.gallery-lightbox-image');
    const caption = lightbox.querySelector('figcaption');
    const closeButton = lightbox.querySelector('.gallery-lightbox-close');
    let activeIndex = 0;
    let lastFocusedElement = null;

    const showImage = (index) => {
        activeIndex = (index + images.length) % images.length;
        const image = images[activeIndex];
        preview.src = image.currentSrc || image.src;
        preview.alt = image.alt || `Foto galeri ${activeIndex + 1}`;
        caption.textContent = image.alt || `Foto ${activeIndex + 1} dari ${images.length}`;
    };

    const openGallery = (index) => {
        lastFocusedElement = document.activeElement;
        showImage(index);
        lightbox.hidden = false;
        document.body.classList.add('gallery-open');
        closeButton.focus();
    };

    const closeGallery = () => {
        lightbox.hidden = true;
        document.body.classList.remove('gallery-open');
        if (lastFocusedElement) lastFocusedElement.focus();
    };

    images.forEach((image, index) => {
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', `Buka foto: ${image.alt || `Foto ${index + 1}`}`);
        image.addEventListener('click', () => openGallery(index));
        image.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openGallery(index);
            }
        });
    });

    closeButton.addEventListener('click', closeGallery);
    lightbox.querySelector('.gallery-lightbox-prev').addEventListener('click', () => showImage(activeIndex - 1));
    lightbox.querySelector('.gallery-lightbox-next').addEventListener('click', () => showImage(activeIndex + 1));
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) closeGallery();
    });
    document.addEventListener('keydown', (event) => {
        if (lightbox.hidden) return;
        if (event.key === 'Escape') closeGallery();
        if (event.key === 'ArrowLeft') showImage(activeIndex - 1);
        if (event.key === 'ArrowRight') showImage(activeIndex + 1);
    });
})();
/* HOME PAGE LANGUAGE SWITCHER */
(() => {
    const picker = document.getElementById('languagePicker');
    if (!picker) return;

    const syncLanguageLabels = () => {
        const compact = window.matchMedia('(max-width: 768px)').matches;
        Array.from(picker.options).forEach((option) => {
            option.textContent = compact ? option.dataset.short : option.dataset.long;
        });
    };
    syncLanguageLabels();
    window.addEventListener('resize', syncLanguageLabels, { passive: true });
    const wrapper = picker.closest('.language-picker');
    picker.tabIndex = -1;
    picker.setAttribute('aria-hidden', 'true');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'language-picker-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    const menu = document.createElement('div');
    menu.className = 'language-picker-menu';
    menu.id = 'languagePickerMenu';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'Language options');
    const optionButtons = Array.from(picker.options).map((option) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'language-picker-option';
        item.setAttribute('role', 'option');
        item.dataset.value = option.value;
        const flag = document.createElement('span');
        flag.className = 'language-picker-flag';
        flag.textContent = option.dataset.flag;
        const label = document.createElement('span');
        label.className = 'language-picker-label';
        label.textContent = option.dataset.flag;
        item.append(flag, label);
        item.addEventListener('click', () => {
            picker.value = option.value;
            picker.dispatchEvent(new Event('change', { bubbles: true }));
            menu.hidden = true;
            trigger.setAttribute('aria-expanded', 'false');
            trigger.focus();
        });
        menu.appendChild(item);
        return item;
    });
    wrapper.append(trigger, menu);

    const syncPickerUi = () => {
        const selected = picker.selectedOptions[0];
        if (!selected) return;
        trigger.textContent = selected.dataset.flag;
        trigger.setAttribute('aria-label', selected.dataset.long);
        trigger.setAttribute('aria-controls', menu.id);
        optionButtons.forEach((item) => {
            const active = item.dataset.value === picker.value;
            item.classList.toggle('is-selected', active);
            item.setAttribute('aria-selected', String(active));
        });
    };
    trigger.addEventListener('click', () => {
        menu.hidden = !menu.hidden;
        trigger.setAttribute('aria-expanded', String(!menu.hidden));
        if (!menu.hidden) menu.querySelector('.language-picker-option.is-selected')?.focus();
    });
    document.addEventListener('click', (event) => {
        if (!wrapper.contains(event.target)) {
            menu.hidden = true;
            trigger.setAttribute('aria-expanded', 'false');
        }
    });
    document.addEventListener('keydown', (event) => {
        if (menu.hidden) return;
        if (event.key === 'Escape') {
            menu.hidden = true;
            trigger.setAttribute('aria-expanded', 'false');
            trigger.focus();
        }
    });
    window.addEventListener('resize', syncPickerUi, { passive: true });

    const translations = {
        en: {
            languageLabel: 'Choose language', pageTitle: 'Summitfund - Find Your Next Adventure', home: 'Home', explore: 'Explore', about: 'About', chooseRinjaniRoute: 'Choose a hiking route', mapTerrain: 'SATELLITE TERRAIN', rinjaniTrailMap: 'Rinjani Trail 3D', resetMapView: 'Reset view', rinjaniMapNote: 'Route lines are illustrative previews, not GPS tracks. Check current trail status with the national park before hiking.',
            heroEyebrow: 'DISCOVER THE BEAUTY OF NATURE', scrollDown: 'Scroll Down', aboutEyebrow: 'ABOUT SUMMITFUND', menuLabel: 'Menu', heroTitle: 'Find Your Next<br>Adventure.',
            heroDesc: 'Discover breathtaking destinations<br>and experience the beauty of the mountains.',
            exploreDestinations: 'Explore Destinations', featuredDestinations: 'Featured Destinations', mountRinjani: 'Mount Rinjani', mountBromo: 'Mount Bromo', mountSemeru: 'Mount Semeru', mountMerbabu: 'Mount Merbabu', locationRinjani: 'Lombok, Indonesia', locationEastJava: 'East Java, Indonesia', locationCentralJava: 'Central Java, Indonesia',
            viewAllDestinations: 'View All Destinations', aboutTitle: 'The World Is Bigger<br>Than Your Comfort Zone.',
            aboutText: 'Summitfund is built for those who seek adventure, appreciate nature, and find inspiration beyond the ordinary.',
            ourStory: 'Our Story', mountainJournal: 'Mountain Journal', viewArticles: 'View More Articles',
            journalTipTitle: 'Hiking Tips for Beginners', journalTipText: 'Simple preparation for a safer trip.',
            journalGearTitle: 'Essential Hiking Gear', journalGearText: 'Important items you should not leave behind.',
            journalNatureTitle: 'Protecting the Outdoors', journalNatureText: 'Small steps toward a healthier natural world.',
            gallery: 'Gallery', viewAll: 'View All', newsletterTitle: 'Stay Inspired. Keep Exploring.',
            newsletterText: 'Subscribe to our journal and discover new places worth exploring.',
            emailPlaceholder: 'Your email address', subscribe: 'Subscribe', copyright: '© 2026 Summitfund. All rights reserved.'
        },
        id: {
            languageLabel: 'Pilih bahasa', pageTitle: 'Summitfund - Temukan Petualanganmu', home: 'Beranda', explore: 'Jelajahi', about: 'Tentang', chooseRinjaniRoute: 'Pilih jalur pendakian', mapTerrain: 'MEDAN SATELIT', rinjaniTrailMap: 'Rute Rinjani 3D', resetMapView: 'Atur ulang tampilan', rinjaniMapNote: 'Garis rute hanya pratinjau ilustratif, bukan jejak GPS. Periksa status jalur terkini ke pihak taman nasional sebelum mendaki.',
            heroEyebrow: 'TEMUKAN KEINDAHAN ALAM', scrollDown: 'Gulir ke Bawah', aboutEyebrow: 'TENTANG SUMMITFUND', menuLabel: 'Menu', heroTitle: 'Temukan<br>Petualanganmu.',
            heroDesc: 'Temukan destinasi yang menakjubkan<br>dan rasakan keindahan pegunungan.',
            exploreDestinations: 'Jelajahi Destinasi', featuredDestinations: 'Destinasi Pilihan', mountRinjani: 'Gunung Rinjani', mountBromo: 'Gunung Bromo', mountSemeru: 'Gunung Semeru', mountMerbabu: 'Gunung Merbabu', locationRinjani: 'Lombok, Indonesia', locationEastJava: 'Jawa Timur, Indonesia', locationCentralJava: 'Jawa Tengah, Indonesia',
            viewAllDestinations: 'Lihat Semua Destinasi', aboutTitle: 'Dunia Lebih Luas<br>dari Zona Nyamanmu.',
            aboutText: 'Summitfund hadir untuk para pencari petualangan yang mencintai alam dan menemukan inspirasi di setiap perjalanan.',
            ourStory: 'Kisah Kami', mountainJournal: 'Jurnal Pendakian', viewArticles: 'Lihat Artikel Lainnya',
            journalTipTitle: 'Tips Pendakian untuk Pemula', journalTipText: 'Persiapan sederhana untuk perjalanan yang aman.',
            journalGearTitle: 'Perlengkapan Wajib Mendaki', journalGearText: 'Barang penting yang tidak boleh ketinggalan.',
            journalNatureTitle: 'Menjaga Kelestarian Alam', journalNatureText: 'Langkah kecil untuk alam yang lebih baik.',
            gallery: 'Galeri', viewAll: 'Lihat Semua', newsletterTitle: 'Tetap Terinspirasi. Terus Jelajahi.',
            newsletterText: 'Ikuti jurnal kami dan temukan tempat baru yang menarik untuk dijelajahi.',
            emailPlaceholder: 'Alamat email Anda', subscribe: 'Berlangganan', copyright: '© 2026 Summitfund. Hak cipta dilindungi.'
        },
        ja: {
            languageLabel: '言語を選択', pageTitle: 'Summitfund - 次の冒険を見つけよう', chooseRinjaniRoute: '登山ルートを選択', mapTerrain: '衛星地形', rinjaniTrailMap: 'リンジャニ登山ルート 3D', resetMapView: '表示をリセット', rinjaniMapNote: 'ルート線は参考用のイメージで、GPSデータではありません。登山前に国立公園で最新の登山道情報をご確認ください。',
            home: 'ホーム', explore: '探す', about: '紹介',
            heroEyebrow: '自然の美しさを見つけよう', scrollDown: '下へスクロール', aboutEyebrow: 'SUMMITFUNDについて', menuLabel: 'メニュー',
            heroTitle: '次の冒険を<br>見つけよう。', heroDesc: '心を動かす旅先を見つけて、<br>山々の美しさを体験しよう。',
            exploreDestinations: '旅先を探す', featuredDestinations: 'おすすめの山', mountRinjani: 'リンジャニ山', mountBromo: 'ブロモ山', mountSemeru: 'スメル山', mountMerbabu: 'ムルバブ山',
            locationRinjani: 'インドネシア、ロンボク島', locationEastJava: 'インドネシア、東ジャワ', locationCentralJava: 'インドネシア、中部ジャワ',
            viewAllDestinations: 'すべての旅先を見る', aboutTitle: '世界はあなたの<br>居心地のよい場所より広い。',
            aboutText: 'Summitfundは、冒険を求め、自然を愛し、特別な旅にインスピレーションを見つける人のためにあります。',
            ourStory: '私たちについて', mountainJournal: '登山ジャーナル', viewArticles: '記事をもっと見る',
            journalTipTitle: '初心者向け登山のヒント', journalTipText: '安全な旅のためのシンプルな準備。',
            journalGearTitle: '登山に必要な装備', journalGearText: '忘れずに持っていきたい大切な道具。',
            journalNatureTitle: '自然を守ろう', journalNatureText: '自然をより良くする小さな一歩。',
            gallery: 'ギャラリー', viewAll: 'すべて見る', newsletterTitle: 'インスピレーションを胸に。冒険を続けよう。',
            newsletterText: 'ジャーナルを購読して、新しい旅先を見つけましょう。', emailPlaceholder: 'メールアドレス', subscribe: '購読する', copyright: '© 2026 Summitfund. All rights reserved.'
        },
        ar: {
            languageLabel: 'اختر اللغة', pageTitle: 'Summitfund - اكتشف مغامرتك القادمة', chooseRinjaniRoute: 'اختر مسار التسلق', mapTerrain: 'تضاريس الأقمار الصناعية', rinjaniTrailMap: 'مسار رينجاني ثلاثي الأبعاد', resetMapView: 'إعادة ضبط العرض', rinjaniMapNote: 'خطوط المسارات للعرض التوضيحي وليست مسارات GPS. تحقق من حالة المسارات الحالية لدى إدارة الحديقة الوطنية قبل التسلق.',
            home: 'الرئيسية', explore: 'استكشف', about: 'من نحن',
            heroEyebrow: 'اكتشف جمال الطبيعة', scrollDown: 'مرر للأسفل', aboutEyebrow: 'عن SUMMITFUND', menuLabel: 'القائمة',
            heroTitle: 'اكتشف<br>مغامرتك القادمة.', heroDesc: 'اكتشف وجهات مذهلة<br>واستمتع بجمال الجبال.',
            exploreDestinations: 'استكشف الوجهات', featuredDestinations: 'وجهات مختارة', mountRinjani: 'جبل رينجاني', mountBromo: 'جبل برومو', mountSemeru: 'جبل سيميرو', mountMerbabu: 'جبل ميربابو',
            locationRinjani: 'لومبوك، إندونيسيا', locationEastJava: 'جاوة الشرقية، إندونيسيا', locationCentralJava: 'جاوة الوسطى، إندونيسيا',
            viewAllDestinations: 'عرض جميع الوجهات', aboutTitle: 'العالم أوسع<br>من منطقة راحتك.',
            aboutText: 'صُمم Summitfund لمحبي المغامرة والطبيعة، ولكل من يجد الإلهام في الرحلات الاستثنائية.',
            ourStory: 'قصتنا', mountainJournal: 'يوميات تسلق الجبال', viewArticles: 'عرض المزيد من المقالات',
            journalTipTitle: 'نصائح للمبتدئين في التسلق', journalTipText: 'استعداد بسيط لرحلة أكثر أمانًا.',
            journalGearTitle: 'معدات التسلق الأساسية', journalGearText: 'أغراض مهمة لا ينبغي نسيانها.',
            journalNatureTitle: 'حماية الطبيعة', journalNatureText: 'خطوات صغيرة من أجل طبيعة أفضل.',
            gallery: 'معرض الصور', viewAll: 'عرض الكل', newsletterTitle: 'استلهم وواصل الاستكشاف.',
            newsletterText: 'اشترك في مجلتنا واكتشف أماكن جديدة تستحق الزيارة.', emailPlaceholder: 'بريدك الإلكتروني', subscribe: 'اشترك', copyright: '© 2026 Summitfund. جميع الحقوق محفوظة.'
        }
    };

    const setLanguage = (language) => {
        const dictionary = translations[language] || translations.en;
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        document.title = dictionary.pageTitle;
        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const value = dictionary[element.dataset.i18n];
            if (value !== undefined) element.textContent = value;
        });
        document.querySelectorAll('[data-i18n-html]').forEach((element) => {
            const value = dictionary[element.dataset.i18nHtml];
            if (value !== undefined) element.innerHTML = value;
        });
        document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
            const value = dictionary[element.dataset.i18nAria];
            if (value !== undefined) element.setAttribute('aria-label', value);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
            const value = dictionary[element.dataset.i18nPlaceholder];
            if (value !== undefined) element.setAttribute('placeholder', value);
        });
        picker.value = language;
        picker.setAttribute('aria-label', dictionary.languageLabel);
        syncPickerUi();
        try { localStorage.setItem('summitfund-language', language); } catch (error) { /* storage may be disabled */ }
    };

    picker.addEventListener('change', () => { setLanguage(picker.value); syncPickerUi(); });
    let savedLanguage = 'id';
    try {
        const storedLanguage = localStorage.getItem('summitfund-language');
        if (translations[storedLanguage]) savedLanguage = storedLanguage;
    } catch (error) { /* use Indonesian by default */ }
    setLanguage(savedLanguage);
})();
