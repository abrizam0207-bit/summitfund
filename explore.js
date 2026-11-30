const itemsPerPage = 10;
const totalPages = Math.ceil(dataGunung.length / itemsPerPage);

// Array gambar dummy (biar gantian)
const gambarDummy = [
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800&auto=format&fit=crop"
];

function renderPagination() {
    const container = document.querySelector('.page-numbers');
    container.innerHTML = ''; // Kosongkan dulu

    // Bikin tombol 1 sampai 14
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('a');
        btn.href = 'javascript:void(0)';
        btn.className = 'page-btn' + (i === 1 ? ' active' : '');
        btn.textContent = i;
        btn.onclick = () => showPage(i);
        container.appendChild(btn);
    }

    // Tombol Next (Panah)
    const nextBtn = document.createElement('a');
    nextBtn.href = 'javascript:void(0)';
    nextBtn.className = 'page-btn arrow-btn';
    nextBtn.id = 'nextBtn';
    nextBtn.style.border = '1px solid rgba(255,255,255,0.2)';
    nextBtn.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
    nextBtn.onclick = () => {
        // Cari halaman aktif sekarang
        const currentActive = document.querySelector('.page-btn.active');
        if(currentActive) {
            let currentPage = parseInt(currentActive.textContent);
            if(currentPage < totalPages) showPage(currentPage + 1);
        }
    };
    container.appendChild(nextBtn);
}

function renderGrid() {
    const mainSection = document.querySelector('.explore-main');
    
    // Hapus grid lama kalau ada
    const oldGrid = document.querySelectorAll('.page-content');
    oldGrid.forEach(el => el.remove());

    // Bikin grid baru untuk setiap halaman
    for (let page = 1; page <= totalPages; page++) {
        const grid = document.createElement('div');
        grid.className = 'explore-grid page-content';
        grid.id = 'page-' + page;
        if (page !== 1) grid.style.display = 'none'; // Sembunyikan selain hal 1

        // Ambil 10 data untuk halaman ini
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageData = dataGunung.slice(startIndex, endIndex);

        // Looping bikin card
        pageData.forEach((gunung, index) => {
            const imgUrl = gambarDummy[index % gambarDummy.length];
            const cardHTML = `
                <div class="explore-card reveal">
                    <img src="${imgUrl}" alt="${gunung.nama}">
                    <div class="explore-card-info">
                        <div>
                            <h3>${gunung.nama}</h3>
                            <p><i class="fa-solid fa-mountain"></i> ${gunung.tinggi} mdpl</p>
                            <p><i class="fa-solid fa-location-dot"></i> ${gunung.prov}</p>
                        </div>
                        <a href="#" class="explore-arrow"><i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            `;
            grid.innerHTML += cardHTML;
        });

        // Taruh grid sebelum div pagination
        const pagination = document.querySelector('.pagination');
        mainSection.insertBefore(grid, pagination);
    }
}

function showPage(pageNumber) {
    // Sembunyikan semua halaman
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(page => page.style.display = 'none');

    // Tampilkan halaman yang dipilih
    const activePage = document.getElementById('page-' + pageNumber);
    if(activePage) {
        activePage.style.display = 'grid';
    }

    // Ubah status tombol
    const buttons = document.querySelectorAll('.page-numbers .page-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    const clickedBtn = Array.from(buttons).find(btn => btn.textContent == pageNumber);
    if (clickedBtn) {
        clickedBtn.classList.add('active');
    }
    
    // Scroll ke atas
    const mainSection = document.querySelector('.explore-main');
    if (mainSection) {
        const yOffset = -50;
        const y = mainSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({top: y, behavior: 'smooth'});
    }
}

// Jalanin pas halaman selesai loading
document.addEventListener('DOMContentLoaded', () => {
    renderGrid();       // Bikin 14 grid berisi 140 gunung
    renderPagination(); // Bikin tombol 1-14
});