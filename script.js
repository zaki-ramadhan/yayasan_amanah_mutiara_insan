document.addEventListener('DOMContentLoaded', () => {
  // Inisialisasi Komponen Utama
  lucide.createIcons();
  syncPhotoCounts();
  initInfiniteScroll();
  initScrollSpy();
  initGlobalEventListeners();
  initCopyToClipboard();
});

// --- 1. NAVIGASI & SCROLL SPY ---
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('flex');
    menu.classList.toggle('active');
  }
}

function toggleAccordion(element) {
  const items = document.querySelectorAll('.accordion-item');
  const currentItem = element.parentElement;
  const isOpen = currentItem.classList.contains('active');

  items.forEach(item => {
    item.classList.remove('active', 'bg-emerald-800');
    item.classList.add('bg-slate-50');

    // Reset warna teks judul
    const title = item.querySelector('div:first-child');
    title.classList.remove('text-white');
    title.classList.add('text-slate-700');

    // Reset warna teks konten
    const content = item.querySelector('.accordion-content');
    content.classList.remove('text-emerald-50');
    content.classList.add('text-slate-600');
  });

  if (!isOpen) {
    currentItem.classList.add('active', 'bg-emerald-800');
    currentItem.classList.remove('bg-slate-50');

    const title = currentItem.querySelector('div:first-child');
    title.classList.remove('text-slate-700');
    title.classList.add('text-white');

    const content = currentItem.querySelector('.accordion-content');
    content.classList.remove('text-slate-600');
    content.classList.add('text-emerald-50');
  }
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id], nav[id="home"]');
  const navLinks = document.querySelectorAll('.group');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  window.addEventListener('scroll', () => {
    let current = "";
    const scrollPos = window.pageYOffset + 120;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < (section.offsetTop + section.offsetHeight)) {
        current = section.getAttribute('id');
      }
    });

    // Update Desktop Nav (Tailwind Transitions)
    navLinks.forEach(link => {
      const indicator = link.querySelector('.line-indicator');
      const href = link.getAttribute('href').replace('#', '') || 'home';
      const isActive = href === current;

      link.classList.toggle('text-emerald-600', isActive);
      if (indicator) {
        indicator.classList.toggle('scale-x-100', isActive);
        indicator.classList.toggle('scale-x-0', !isActive);
      }
    });

    // Update Mobile Nav (Tailwind States)
    mobileLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '') || 'home';
      const isActive = href === current;

      link.className = isActive
        ? "mobile-link rounded-lg border-l-4 border-emerald-600 bg-emerald-50 p-3 font-semibold text-emerald-700"
        : "mobile-link rounded-lg border-l-4 border-transparent p-3 font-semibold text-gray-600 hover:bg-gray-50";
    });
  }, { passive: true });
}

// --- 2. INFINITE SLIDER ---
function initInfiniteScroll() {
  const track = document.getElementById('slider-track');
  if (track) {
    track.innerHTML += track.innerHTML; // Duplikasi konten untuk loop
  }
}

// --- 3. PROGRAM SECTION LOGIC ---
const PROGRAM_DATA = {
  pendidikan: {
    title: "Pendidikan Anak Bangsa",
    desc: "Program beasiswa dan pendampingan belajar khusus bagi anak yatim dan dhuafa.",
    list: ["Beasiswa SPP", "Pembinaan Karakter", "Alat Tulis & Seragam"],
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022",
    msg: "Halo Admin, saya tertarik donasi PROGRAM PENDIDIKAN."
  },
  sosial: {
    title: "Sosial & Kemanusiaan",
    desc: "Bantuan pangan dan kesehatan untuk meringankan beban sesama.",
    list: ["Paket Sembako", "Layanan Kesehatan", "Tanggap Bencana"],
    img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070",
    msg: "Halo Admin, saya tertarik donasi PROGRAM SOSIAL."
  },
  agama: {
    title: "Keagamaan & Akhlak",
    desc: "Pembangunan sarana ibadah dan pembinaan santri penghafal Al-Qur'an.",
    list: ["Wakaf Quran", "Renovasi Musholla", "Beasiswa Santri"],
    img: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=2064",
    msg: "Halo Admin, saya tertarik donasi PROGRAM KEAGAMAAN."
  }
};

function switchProgram(key) {
  const container = document.getElementById('program-content');
  const data = PROGRAM_DATA[key];
  if (!container || !data) return;

  container.classList.add('opacity-0');

  setTimeout(() => {
    document.getElementById('pg-title').innerText = data.title;
    document.getElementById('pg-desc').innerText = data.desc;
    document.getElementById('pg-image').style.backgroundImage = `url('${data.img}')`;
    document.getElementById('pg-wa-link').href = `https://wa.me/6285882235171?text=${encodeURIComponent(data.msg)}`;

    // Update List
    document.getElementById('pg-list').innerHTML = data.list.map(item => `
      <li class="flex items-center gap-3 font-medium text-slate-700">
        <i data-lucide="check-circle-2" class="w-5 h-5 text-orange-600"></i> ${item}
      </li>
    `).join('');

    document.querySelectorAll('.tab-btn').forEach(btn => {
      const isSelected = btn.getAttribute('data-program') === key;
      const iconBox = btn.querySelector('.icon-box');

      if (isSelected) {
        // Style Tab Aktif (Oranye)
        btn.className = "tab-btn shrink-0 w-max lg:w-full text-left p-4 md:p-6 rounded-2xl bg-orange-600 text-white shadow-xl flex items-center gap-4 transition-all group";
        if (iconBox) iconBox.className = "icon-box w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-white";
      } else {
        // Style Tab Tidak Aktif (Putih)
        btn.className = "tab-btn shrink-0 w-max lg:w-full text-left p-4 md:p-6 rounded-2xl bg-white text-slate-700 shadow-sm flex items-center gap-4 hover:bg-emerald-50 transition-all border border-slate-100 group cursor-pointer";
        if (iconBox) iconBox.className = "icon-box w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600";
      }
    });

    lucide.createIcons();
    container.classList.remove('opacity-0');
  }, 300);
}

// --- 4. GALLERY LOGIC ---
const GALLERY_ALBUMS = {
  "Berbagi Pangan Ramadhan": ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070", "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070"],
  "Cek Kesehatan Gratis": ["https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070"],
  "Program Belajar Ceria": ["https://images.unsplash.com/photo-1544652478-6653e09f18a2?q=80&w=2070"]
};

let currentAlbum = [];
let currentIndex = 0;

function syncPhotoCounts() {
  const map = { "count-pangan": "Berbagi Pangan Ramadhan", "count-kesehatan": "Cek Kesehatan Gratis", "count-belajar": "Program Belajar Ceria" };
  Object.entries(map).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.innerText = `${GALLERY_ALBUMS[key]?.length || 0} Foto`;
  });
}

function openGallery(title) {
  currentAlbum = GALLERY_ALBUMS[title] || [];
  currentIndex = 0;
  if (currentAlbum.length > 0) {
    const modal = document.getElementById('gallery-modal');
    modal.classList.replace('hidden', 'flex');

    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    if (currentAlbum.length <= 1) {
      if (prevBtn) prevBtn.classList.add('hidden');
      if (nextBtn) nextBtn.classList.add('hidden');
    } else {
      if (prevBtn) prevBtn.classList.remove('hidden');
      if (nextBtn) nextBtn.classList.remove('hidden');
    }

    updateModalContent(title);
    document.body.style.overflow = 'hidden';
  }
}

function updateModalContent(title) {
  const img = document.getElementById('modal-image');
  img.style.opacity = '0';
  setTimeout(() => {
    img.src = currentAlbum[currentIndex];
    document.getElementById('modal-title').innerText = title;
    const counter = document.getElementById('modal-counter');
    if (counter) counter.innerText = `Foto ${currentIndex + 1} dari ${currentAlbum.length}`;
    img.style.opacity = '1';
  }, 200);
}

function nextImage() {
  currentIndex = (currentIndex + 1) % currentAlbum.length;
  updateModalContent(document.getElementById('modal-title').innerText);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + currentAlbum.length) % currentAlbum.length;
  updateModalContent(document.getElementById('modal-title').innerText);
}

function closeGallery() {
  const modal = document.getElementById('gallery-modal');
  modal.classList.replace('flex', 'hidden');
  document.body.style.overflow = 'auto';
}

function filterGallery(category) {
  document.querySelectorAll('.gallery-item').forEach(item => {
    const isMatch = category === 'all' || item.getAttribute('data-category') === category;
    item.classList.toggle('hidden', !isMatch);
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    const isMatch = btn.getAttribute('data-filter') === category;
    btn.className = isMatch
      ? "filter-btn bg-emerald-600 text-white px-5 py-2 rounded-xl shadow-md transition-all cursor-pointer"
      : "filter-btn bg-white text-slate-600 border border-slate-200 px-5 py-2 rounded-xl hover:bg-emerald-50 transition-all cursor-pointer";
  });
}

// --- 5. GLOBAL LISTENERS ---
function initGlobalEventListeners() {
  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('gallery-modal');
    if (modal && !modal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    }
  });

  const modalBG = document.getElementById('gallery-modal');
  if (modalBG) {
    modalBG.addEventListener('click', (e) => {
      if (e.target.id === 'gallery-modal') closeGallery();
    });
  }
}

// --- 6. COPY TO CLIPBOARD ---
function initCopyToClipboard() {
  const copyElements = document.querySelectorAll('.copy-text');

  copyElements.forEach(el => {
    el.addEventListener('click', () => {
      // Prioritaskan data-copy, jika tidak ada gunakan innerText (trimmed)
      const textToCopy = el.getAttribute('data-copy') || el.innerText.trim();
      
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast('Teks berhasil disalin!');
      }).catch(err => {
        console.error('Gagal menyalin teks: ', err);
        showToast('Gagal menyalin teks', true);
      });
    });
  });
}

function showToast(message, isError = false) {
  // Cek apakah toast sudah ada, jika ada hapus
  const existingToast = document.getElementById('toast-notification');
  if (existingToast) {
    existingToast.remove();
  }

  // Buat elemen toast
  const toast = document.createElement('div');
  toast.id = 'toast-notification';
  toast.className = `fixed bottom-6 right-6 z-[10000] px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 transition-all duration-300 transform translate-y-20 opacity-0 ${
    isError ? 'bg-red-600 text-white' : 'bg-slate-900 text-white'
  }`;
  
  toast.innerHTML = `
    <i data-lucide="${isError ? 'alert-circle' : 'check-circle-2'}" class="w-5 h-5"></i>
    <span class="font-medium text-sm">${message}</span>
  `;

  document.body.appendChild(toast);
  lucide.createIcons();

  // Animasi masuk
  setTimeout(() => {
    toast.classList.remove('translate-y-20', 'opacity-0');
  }, 10);

  // Hilangkan otomatis
  setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}