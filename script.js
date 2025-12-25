// 1. Inisialisasi Utama saat DOM Siap
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  syncPhotoCounts();
  initInfiniteScroll();
});

// 2. Perbaikan Infinite Scroll Seamless
function initInfiniteScroll() {
  const track = document.getElementById('slider-track');
  if (track) {
    const cards = track.innerHTML;
    track.innerHTML = cards + cards;
  }
}

// 3. Navigasi Mobile
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('active');
}

// 4. Accordion Logic
function toggleAccordion(headerElement) {
  const item = headerElement.parentElement;
  const allItems = document.querySelectorAll('.accordion-item');
  const isActive = item.classList.contains('active');

  allItems.forEach(i => {
    i.classList.remove('active', 'bg-emerald-800');
    i.classList.add('bg-slate-50');
    const head = i.querySelector('div[onclick]');
    if (head) {
      head.classList.remove('text-white');
      head.classList.add('text-slate-700');
    }
    const content = i.querySelector('.accordion-content');
    if (content) {
      content.classList.remove('text-emerald-50');
      content.classList.add('text-slate-600');
    }
  });

  if (!isActive) {
    item.classList.add('active', 'bg-emerald-800');
    item.classList.remove('bg-slate-50');
    headerElement.classList.add('text-white');
    headerElement.classList.remove('text-slate-700');
    const activeContent = item.querySelector('.accordion-content');
    if (activeContent) {
      activeContent.classList.add('text-emerald-50');
      activeContent.classList.remove('text-slate-600');
    }
  }
}

// 5. Program Section Logic (SUDAH DIGABUNG DENGAN WHATSAPP & ANIMASI)
const programData = {
  pendidikan: {
    title: "Pendidikan Anak Bangsa",
    desc: "Program beasiswa, perlengkapan sekolah, dan pendampingan belajar khusus bagi anak yatim dan dhuafa.",
    list: ["Beasiswa SPP Bulanan", "Pembinaan Karakter", "Alat Tulis & Seragam"],
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022",
    waMessage: "Halo Admin Yayasan Amanah Mutiara Insan,%0A%0ASaya tertarik untuk berdonasi pada *PROGRAM PENDIDIKAN* (Beasiswa Yatim/Dhuafa).%0A%0AMohon informasi lebih lanjut mengenai cara penyaluran donasinya. Terima kasih."
  },
  sosial: {
    title: "Sosial & Kemanusiaan",
    desc: "Bantuan pangan, kesehatan, dan tanggap darurat untuk meringankan beban sesama yang membutuhkan.",
    list: ["Paket Sembako Rutin", "Layanan Kesehatan Gratis", "Bantuan Tanggap Bencana"],
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070",
    waMessage: "Halo Admin Yayasan Amanah Mutiara Insan,%0A%0ASaya ingin berkontribusi dalam *PROGRAM SOSIAL & KEMANUSIAAN*.%0A%0ABagaimana cara saya bisa ikut membantu program ini? Mohon arahannya."
  },
  agama: {
    title: "Keagamaan & Akhlak",
    desc: "Pembangunan sarana ibadah dan pembinaan santri penghafal Al-Qur'an yang berakhlak mulia.",
    list: ["Wakaf Quran", "Renovasi Musholla", "Beasiswa Santri Tahfidz"],
    image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=2064",
    waMessage: "Halo Admin Yayasan Amanah Mutiara Insan,%0A%0ASaya berniat untuk berdonasi/wakaf pada *PROGRAM KEAGAMAAN*.%0A%0AApakah ada prosedur khusus untuk donasi program ini? Terima kasih."
  }
};

function switchProgram(key) {
  const container = document.getElementById('program-content');
  if (!container) return;

  // Animasi Fade Out
  container.style.opacity = '0';

  setTimeout(() => {
    const data = programData[key];
    const phone = "6285882235171";

    // Update Konten Teks & Gambar
    document.getElementById('pg-title').innerText = data.title;
    document.getElementById('pg-desc').innerText = data.desc;
    document.getElementById('pg-image').style.backgroundImage = `url('${data.image}')`;

    // UPDATE WHATSAPP LINK SECARA DINAMIS
    const waBtn = document.getElementById('pg-wa-link');
    if (waBtn) {
      waBtn.href = `https://wa.me/${phone}?text=${data.waMessage}`;
    }

    // Update List Benefit
    const listContainer = document.getElementById('pg-list');
    listContainer.innerHTML = data.list.map(item => `
            <li class="flex items-center gap-3 text-slate-700 font-medium">
                <i data-lucide="check-circle-2" class="w-5 h-5 text-orange-600"></i> ${item}
            </li>
        `).join('');

    // Update Styling Tombol Tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
      const iconBox = btn.querySelector('.icon-box');
      const isSelected = btn.getAttribute('data-program') === key;

      if (isSelected) {
        btn.className = "tab-btn shrink-0 w-max lg:w-full text-left p-4 md:p-6 rounded-2xl bg-orange-600 text-white shadow-xl flex items-center gap-4 transition-all group";
        if (iconBox) iconBox.className = "icon-box w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-white";
      } else {
        btn.className = "tab-btn shrink-0 w-max lg:w-full text-left p-4 md:p-6 rounded-2xl bg-white text-slate-700 shadow-sm flex items-center gap-4 hover:bg-emerald-50 transition-all group border border-slate-100";
        if (iconBox) iconBox.className = "icon-box w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600";
      }
    });

    // Refresh Icons & Fade In
    lucide.createIcons();
    container.style.opacity = '1';
  }, 300);
}

// 6. Gallery & Modal Logic
const galleryData = {
  "Berbagi Pangan Ramadhan": [
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070",
    "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070",
    "https://images.unsplash.com/photo-1544652478-6653e09f18a2?q=80&w=2070"
  ],
  "Cek Kesehatan Gratis": [
    "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070"
  ],
  "Program Belajar Ceria": [
    "https://images.unsplash.com/photo-1544652478-6653e09f18a2?q=80&w=2070",
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2070",
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070"
  ]
};

let currentAlbum = [];
let currentIndex = 0;

function syncPhotoCounts() {
  const counts = {
    "count-pangan": "Berbagi Pangan Ramadhan",
    "count-kesehatan": "Cek Kesehatan Gratis",
    "count-belajar": "Program Belajar Ceria"
  };
  for (const [id, key] of Object.entries(counts)) {
    const el = document.getElementById(id);
    if (el && galleryData[key]) el.innerText = `${galleryData[key].length} Foto`;
  }
}

function openGallery(title) {
  currentAlbum = galleryData[title] || [];
  currentIndex = 0;
  if (currentAlbum.length > 0) {
    const modal = document.getElementById('gallery-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    updateModalContent(title);
    document.body.style.overflow = 'hidden';
  }
}

function updateModalContent(title) {
  const imgElement = document.getElementById('modal-image');
  const btnPrev = document.querySelector('button[onclick="prevImage()"]');
  const btnNext = document.querySelector('button[onclick="nextImage()"]');
  const counter = document.getElementById('modal-counter');

  imgElement.style.opacity = '0';
  setTimeout(() => {
    imgElement.src = currentAlbum[currentIndex];
    document.getElementById('modal-title').innerText = title;
    if (currentAlbum.length <= 1) {
      if (btnPrev) btnPrev.classList.add('hidden');
      if (btnNext) btnNext.classList.add('hidden');
      if (counter) counter.classList.add('hidden');
    } else {
      if (btnPrev) btnPrev.classList.remove('hidden');
      if (btnNext) btnNext.classList.remove('hidden');
      if (counter) {
        counter.classList.remove('hidden');
        counter.innerText = `Foto ${currentIndex + 1} dari ${currentAlbum.length}`;
      }
    }
    imgElement.style.opacity = '1';
  }, 200);
}

function nextImage() {
  if (currentAlbum.length <= 1) return;
  currentIndex = (currentIndex + 1) % currentAlbum.length;
  updateModalContent(document.getElementById('modal-title').innerText);
}

function prevImage() {
  if (currentAlbum.length <= 1) return;
  currentIndex = (currentIndex - 1 + currentAlbum.length) % currentAlbum.length;
  updateModalContent(document.getElementById('modal-title').innerText);
}

function closeGallery() {
  const modal = document.getElementById('gallery-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = 'auto';
}

// 7. Filter Gallery
function filterGallery(category) {
  const items = document.querySelectorAll('.gallery-item');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach(btn => {
    if (btn.getAttribute('data-filter') === category) {
      btn.classList.add('bg-emerald-600', 'text-white', 'shadow-md');
      btn.classList.remove('bg-white', 'text-slate-600', 'border-slate-200', 'border', 'border-slate-200', 'hover:border-emerald-600', 'hover:bg-emerald-50');
    } else {
      btn.classList.remove('bg-emerald-600', 'text-white', 'shadow-md');
      btn.classList.add('bg-white', 'text-slate-600', 'border-slate-200', 'border', 'border-slate-200', 'hover:border-emerald-600', 'hover:bg-emerald-50');
    }
  });

  items.forEach(item => {
    const itemCategory = item.getAttribute('data-category');
    if (category === 'all' || itemCategory === category) {
      item.style.display = 'block';
      setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 10);
    } else {
      item.style.opacity = '0';
      item.style.transform = 'scale(0.95)';
      setTimeout(() => { item.style.display = 'none'; }, 400);
    }
  });
}

// 8. Event Listeners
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