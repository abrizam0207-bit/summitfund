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


