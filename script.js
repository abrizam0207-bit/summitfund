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

/* HERO PARALLAX: copy shifts down slightly as the page scrolls down. */
const heroContent = document.querySelector('.hero-content');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let heroParallaxFrame = 0;

function updateHeroParallax() {
    heroParallaxFrame = 0;
    if (!heroContent || reduceMotion.matches) return;

    const hero = heroContent.closest('.hero');
    const scrollAmount = Math.min(Math.max(window.scrollY, 0), hero ? hero.offsetHeight : 400);
    heroContent.style.setProperty('--hero-parallax-y', String(scrollAmount * 0.18) + 'px');
}

window.addEventListener('scroll', () => {
    if (!heroParallaxFrame) heroParallaxFrame = window.requestAnimationFrame(updateHeroParallax);
}, { passive: true });
reduceMotion.addEventListener?.('change', updateHeroParallax);
updateHeroParallax();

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
