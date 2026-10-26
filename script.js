document.addEventListener('DOMContentLoaded', () => {
  // Inisialisasi Komponen Utama
  lucide.createIcons();
  syncPhotoCounts();
  initInfiniteScroll();
  initScrollSpy();
  initGlobalEventListeners();
  initCopyToClipboard();
  updateGalleryControls();

  // Update Tahun Footer Otomatis
  const currentYear = new Date().getFullYear();
  const yearEls = document.querySelectorAll('#footer-year, #footer-year-privacy');
  yearEls.forEach(el => el.innerText = currentYear);
});

window.addEventListener('resize', updateGalleryControls);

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
  const footerLinks = document.querySelectorAll('.footer-link');

  window.addEventListener('scroll', () => {
    let current = "home"; // Default ke home
    const scrollPos = window.pageYOffset + 150; // Offset lebih besar agar deteksi lebih awal

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop) {
        current = section.getAttribute('id') || "home";
      }
    });

    // Update Footer Nav
    footerLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '') || 'home';
      const isActive = href === current;
      link.classList.toggle('text-emerald-600', isActive);
      link.classList.toggle('font-bold', isActive);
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
      let href = link.getAttribute('href');
      if (!href || href === "#") href = "home";
      else href = href.replace('#', '');

      const isActive = href === current;

      if (isActive) {
        // Gunakan style.setProperty untuk memastikan style diterapkan
        link.style.backgroundColor = "rgba(16, 185, 129, 0.1)"; // bg-emerald-500/10
        link.style.color = "#047857"; // text-emerald-700
        link.style.borderLeftColor = "#059669"; // border-emerald-600
        link.style.fontWeight = "700";

        // Tetap tambahkan class untuk transisi
        link.classList.add('bg-emerald-50', 'text-emerald-700', 'border-emerald-600');
        link.classList.remove('text-gray-600', 'border-transparent');
      } else {
        link.style.backgroundColor = "transparent";
        link.style.color = "#4b5563"; // text-gray-600
        link.style.borderLeftColor = "transparent";
        link.style.fontWeight = "600";

        link.classList.remove('bg-emerald-50', 'text-emerald-700', 'border-emerald-600');
        link.classList.add('text-gray-600', 'border-transparent');
      }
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
    title: "Santunan Rutin & Kesejahteraan",
    desc: "Menjamin kesejahteraan anak binaan melalui pemberian santunan berkala, baik mingguan (Jumat) maupun bulanan untuk kebutuhan pokok mereka.",
    list: ["Santunan Jumat Berkah", "Santunan Sembako Bulanan", "Kebutuhan Gizi Anak"],
    img: "assets/doa_bersama_dan_santunan_setiap_jumat_1.jpeg",
    msg: "Halo Admin, saya tertarik donasi PROGRAM SANTUNAN."
  },
  sosial: {
    title: "Aksi Sosial & Kemanusiaan",
    desc: "Program bantuan kemanusiaan yang bersifat situasional maupun rutin seperti distribusi sembako masyarakat dan sunatan massal.",
    list: ["Distribusi Paket Sembako", "Program Sunatan Massal", "Bantuan Logistik Sosial"],
    img: "assets/bantuan_sosial_1.jpeg",
    msg: "Halo Admin, saya tertarik donasi PROGRAM SOSIAL."
  },
  agama: {
    title: "Ibadah & Qurban",
    desc: "Memfasilitasi donatur dalam menunaikan ibadah qurban serta mengadakan doa bersama untuk keberkahan yayasan dan para donatur.",
    list: ["Pelaksanaan Qurban", "Doa Bersama Binaan", "Peringatan Hari Besar"],
    img: "assets/kegiatan_kurban_1.jpeg",
    msg: "Halo Admin, saya tertarik donasi PROGRAM IBADAH/QURBAN."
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
    document.getElementById('pg-wa-link').href = `https://wa.me/6285883054074?text=${encodeURIComponent(data.msg)}`;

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
        btn.className = "tab-btn shrink-0 w-max lg:w-full text-left p-4 md:p-6 rounded-2xl bg-white text-slate-700 shadow-sm flex items-center gap-4 hover:bg-emerald-50 active:bg-emerald-50 active:scale-95 transition-all border border-slate-100 group cursor-pointer";
        if (iconBox) iconBox.className = "icon-box w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600";
      }
    });

    lucide.createIcons();
    container.classList.remove('opacity-0');
  }, 300);
}

// --- 4. GALLERY LOGIC ---
const GALLERY_ALBUMS = {
  "Bantuan Sosial": [
    "assets/bantuan_sosial_1.jpeg",
    "assets/bantuan_sosial_2.jpeg",
    "assets/bantuan_sosial_3.jpeg",
    "assets/bantuan_sosial_4.jpeg",
    "assets/bantuan_sosial_5.jpeg",
    "assets/bantuan_sosial_6.jpeg"
  ],
  "Doa Bersama & Santunan Jumat": [
    "assets/doa_bersama_dan_santunan_setiap_jumat_1.jpeg",
    "assets/doa_bersama_dan_santunan_setiap_jumat_2.jpeg",
    "assets/doa_bersama_dan_santunan_setiap_jumat_3.jpeg",
    "assets/doa_bersama_dan_santunan_setiap_jumat_4.jpeg",
    "assets/doa_bersama_dan_santunan_setiap_jumat_5.jpeg"
  ],
  "Kegiatan Kurban": [
    "assets/kegiatan_kurban_1.jpeg",
    "assets/kegiatan_kurban_2.jpeg",
    "assets/kegiatan_kurban_3.jpeg",
    "assets/kegiatan_kurban_4.jpeg",
    "assets/kegiatan_kurban_5.jpeg",
    "assets/kegiatan_kurban_6.jpeg",
    "assets/kegiatan_kurban_7.jpeg",
    "assets/kegiatan_kurban_8.jpeg"
  ],
  "Program Sunatan Massal": ["assets/program_sunatan.jpeg"],
  "Santunan Bulanan": [
    "assets/santunan_bulanan_1.jpeg",
    "assets/santunan_bulanan_2.jpeg",
    "assets/santunan_bulanan_3.jpeg",
    "assets/santunan_bulanan_4.jpeg"
  ],
  "Santunan Donatur": [
    "assets/santunan_donatur_1.jpeg",
    "assets/santunan_donatur_2.jpeg",
    "assets/santunan_donatur_3.jpeg"
  ]
};

let currentAlbum = [];
let currentIndex = 0;
let currentScale = 1;
let isDragging = false;
let startX, startY;
let translateX = 0;
let translateY = 0;
let initialPinchDistance = 0;
let initialPinchScale = 1;

function syncPhotoCounts() {
  const map = {
    "count-sosial": "Bantuan Sosial",
    "count-jumat": "Doa Bersama & Santunan Jumat",
    "count-kurban": "Kegiatan Kurban",
    "count-sunatan": "Program Sunatan Massal",
    "count-bulanan": "Santunan Bulanan",
    "count-donatur": "Santunan Donatur"
  };
  Object.entries(map).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.innerText = `${GALLERY_ALBUMS[key]?.length || 0} Foto`;
  });
}

function openGallery(title) {
  currentAlbum = GALLERY_ALBUMS[title] || [];
  currentIndex = 0;
  resetZoom();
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
    initImageDrag();
  }
}

function updateModalContent(title) {
  const img = document.getElementById('modal-image');
  img.style.opacity = '0';
  resetZoom();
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
  resetZoom();
}

function zoomIn() {
  if (currentScale < 3) {
    currentScale += 0.25;
    applyZoom();
  }
}

function zoomOut() {
  if (currentScale > 1) {
    currentScale -= 0.25;
    if (currentScale === 1) {
      translateX = 0;
      translateY = 0;
    }
    applyZoom();
  }
}

function resetZoom() {
  currentScale = 1;
  translateX = 0;
  translateY = 0;
  applyZoom();
}

function applyZoom() {
  const img = document.getElementById('modal-image');
  const zoomLevel = document.getElementById('zoom-level');

  if (img) {
    img.style.transform = `scale(${currentScale}) translate(${translateX / currentScale}px, ${translateY / currentScale}px)`;
    img.style.cursor = currentScale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default';
  }

  if (zoomLevel) {
    zoomLevel.innerText = `${Math.round(currentScale * 100)}%`;
  }
}

function initImageDrag() {
  const img = document.getElementById('modal-image');
  if (!img) return;

  const handleStart = (e) => {
    if (e.touches && e.touches.length === 2) {
      // Deteksi awal Pinch
      initialPinchDistance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      initialPinchScale = currentScale;
    } else {
      // Drag biasa (satu jari atau mouse)
      if (currentScale <= 1) return;
      isDragging = true;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      startX = clientX - translateX;
      startY = clientY - translateY;
    }
    if (!e.touches) e.preventDefault();
  };

  const handleMove = (e) => {
    if (e.touches && e.touches.length === 2) {
      // Logika Pinch Zooming
      const currentDistance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = currentDistance / initialPinchDistance;
      let newScale = initialPinchScale * ratio;

      // Batasi scale 1x - 3x
      currentScale = Math.min(3, Math.max(1, newScale));

      if (currentScale === 1) {
        translateX = 0;
        translateY = 0;
      }
      applyZoom();
    } else if (isDragging) {
      // Logika Dragging
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;

      let rawX = clientX - startX;
      let rawY = clientY - startY;

      const container = img.parentElement;
      const imgRect = img.getBoundingClientRect();
      const contRect = container.getBoundingClientRect();

      const limitX = Math.max(0, (imgRect.width - contRect.width) / 2);
      const limitY = Math.max(0, (imgRect.height - contRect.height) / 2);

      translateX = Math.min(limitX, Math.max(-limitX, rawX));
      translateY = Math.min(limitY, Math.max(-limitY, rawY));

      applyZoom();
    }
  };

  const handleEnd = () => {
    isDragging = false;
    applyZoom();
  };

  // Double Tap / Double Click Toggle Zoom
  let lastTap = 0;
  const handleToggleZoom = (e) => {
    if (currentScale > 1) {
      resetZoom();
    } else {
      currentScale = 2.5;
      // Tengahkan posisi saat zoom jika memungkinkan
      translateX = 0;
      translateY = 0;
      applyZoom();
    }
  };

  img.addEventListener('mousedown', handleStart);
  window.addEventListener('mousemove', handleMove);
  window.addEventListener('mouseup', handleEnd);

  // Desktop Double Click
  img.addEventListener('dblclick', (e) => {
    e.preventDefault();
    handleToggleZoom();
  });

  // Touch events
  img.addEventListener('touchstart', (e) => {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;

    if (tapLength < 300 && tapLength > 0) {
      e.preventDefault();
      handleToggleZoom();
      lastTap = 0; // Reset agar tidak trigger triple tap
    } else {
      handleStart(e);
      lastTap = currentTime;
    }
  });

  window.addEventListener('touchmove', handleMove, { passive: false });
  window.addEventListener('touchend', handleEnd);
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
      : "filter-btn bg-white text-slate-600 border border-slate-200 px-5 py-2 rounded-xl hover:bg-emerald-50 active:bg-emerald-50 active:border-emerald-600 active:scale-95 transition-all cursor-pointer";
  });

  // Update controls visibility after filtering
  setTimeout(updateGalleryControls, 100);
}

function updateGalleryControls() {
  const grid = document.getElementById('gallery-grid');
  const controls = document.getElementById('gallery-controls');
  if (!grid || !controls) return;

  // Sembunyikan jika lebar konten <= lebar container (tidak overflow)
  const isOverflowing = grid.scrollWidth > grid.clientWidth;

  if (isOverflowing) {
    controls.classList.remove('hidden');
    controls.classList.add('flex');
    updateGalleryNavButtons(); // Cek status tombol prev/next
  } else {
    controls.classList.add('hidden');
    controls.classList.remove('flex');
  }
}

// Tambahkan event listener scroll pada grid galeri, ulasan, & donasi
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('gallery-grid');
  if (grid) {
    grid.addEventListener('scroll', updateGalleryNavButtons);
  }

  const ulasanTrack = document.getElementById('ulasan-track');
  if (ulasanTrack) {
    ulasanTrack.addEventListener('scroll', updateUlasanNavButtons);
    // Jalankan sekali saat load untuk set status tombol awal
    updateUlasanNavButtons();
  }

  const donasiTrack = document.getElementById('donasi-track');
  if (donasiTrack) {
    donasiTrack.addEventListener('scroll', updateDonasiNavButtons);
    updateDonasiNavButtons();
  }

  const rekeningTrack = document.getElementById('rekening-track');
  if (rekeningTrack) {
    rekeningTrack.addEventListener('scroll', updateRekeningNavButtons);
    updateRekeningNavButtons();
  }
});

function updateDonasiNavButtons() {
  const track = document.getElementById('donasi-track');
  if (!track) return;

  const prevBtns = [document.getElementById('donasi-prev-btn')];
  const nextBtns = [document.getElementById('donasi-next-btn')];

  const isAtStart = track.scrollLeft <= 5;
  const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;

  prevBtns.forEach(btn => { if (btn) btn.disabled = isAtStart; });
  nextBtns.forEach(btn => { if (btn) btn.disabled = isAtEnd; });
}

function scrollDonasi(direction) {
  const track = document.getElementById('donasi-track');
  if (!track) return;

  const scrollAmount = track.clientWidth * 0.8;
  if (direction === 'next') {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  } else {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  }
}
function updateUlasanNavButtons() {
  const track = document.getElementById('ulasan-track');

  // Select both desktop and mobile buttons
  const prevBtns = [
    document.getElementById('ulasan-prev-btn'),
    document.getElementById('ulasan-prev-btn-mobile')
  ];
  const nextBtns = [
    document.getElementById('ulasan-next-btn'),
    document.getElementById('ulasan-next-btn-mobile')
  ];

  if (!track) return;

  const isAtStart = track.scrollLeft <= 5;
  const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;

  // Update all prev buttons
  prevBtns.forEach(btn => {
    if (btn) btn.disabled = isAtStart;
  });

  // Update all next buttons
  nextBtns.forEach(btn => {
    if (btn) btn.disabled = isAtEnd;
  });
}

function scrollUlasan(direction) {
  const track = document.getElementById('ulasan-track');
  if (!track) return;

  const scrollAmount = track.clientWidth * 0.8;
  if (direction === 'next') {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  } else {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  }
}

function updateRekeningNavButtons() {
  const track = document.getElementById('rekening-track');
  
  // Select both desktop and mobile buttons
  const prevBtns = [
    document.getElementById('rekening-prev-btn'),
    document.getElementById('rekening-prev-btn-mobile')
  ];
  const nextBtns = [
    document.getElementById('rekening-next-btn'),
    document.getElementById('rekening-next-btn-mobile')
  ];

  if (!track) return;

  const isAtStart = track.scrollLeft <= 5;
  const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;

  // Update all prev buttons
  prevBtns.forEach(btn => {
    if (btn) btn.disabled = isAtStart;
  });

  // Update all next buttons
  nextBtns.forEach(btn => {
    if (btn) btn.disabled = isAtEnd;
  });
}

function scrollRekening(direction) {
  const track = document.getElementById('rekening-track');
  if (!track) return;

  const scrollAmount = track.clientWidth * 0.8;
  if (direction === 'next') {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  } else {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  }
}

function updateGalleryNavButtons() {
  const grid = document.getElementById('gallery-grid');
  const prevBtn = document.getElementById('gallery-prev-btn');
  const nextBtn = document.getElementById('gallery-next-btn');
  if (!grid || !prevBtn || !nextBtn) return;

  const isAtStart = grid.scrollLeft <= 5; // Toleransi 5px
  const isAtEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 5;

  prevBtn.disabled = isAtStart;
  nextBtn.disabled = isAtEnd;
}

function scrollGallery(direction) {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  const scrollAmount = grid.clientWidth * 0.8; // Geser sekitar 80% lebar kontainer
  if (direction === 'next') {
    grid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  } else {
    grid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  }
}

// --- 5. GLOBAL LISTENERS ---
function initGlobalEventListeners() {
  // Klik di luar untuk menutup mobile menu
  document.addEventListener('click', (e) => {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');

    if (menu && menu.classList.contains('active')) {
      // Jika klik bukan di dalam menu dan bukan di tombol toggle
      if (!menu.contains(e.target) && !btn.contains(e.target)) {
        toggleMobileMenu();
      }
    }
  });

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

    // Fitur Zoom & Navigasi dengan Scroll Mouse
    modalBG.addEventListener('wheel', (e) => {
      if (!modalBG.classList.contains('hidden')) {
        e.preventDefault();

        // Deteksi apakah cursor di atas tombol navigasi
        const isOverNext = e.target.closest('#next-btn');
        const isOverPrev = e.target.closest('#prev-btn');
        const isOverClose = e.target.closest('#close-btn');

        if (isOverClose) {
          // Tidak ada aksi jika di atas tombol close
          return;
        }

        if (isOverNext || isOverPrev) {
          // Navigasi gambar jika di atas tombol panah
          if (e.deltaY > 0) {
            nextImage();
          } else {
            prevImage();
          }
        } else {
          // Zoom jika di area lainnya (gambar/background)
          if (e.deltaY < 0) {
            zoomIn();
          } else {
            zoomOut();
          }
        }
      }
    }, { passive: false });
  }
}

// --- 6. COPY TO CLIPBOARD ---
function initCopyToClipboard() {
  const copyElements = document.querySelectorAll('.copy-text');

  copyElements.forEach(el => {
    el.addEventListener('click', () => {
      // Prioritaskan data-copy, jika tidak ada gunakan innerText (trimmed)
      const textToCopy = el.getAttribute('data-copy') || el.innerText.trim();

      // Gunakan Clipboard API jika tersedia dan dalam secure context
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast('Teks berhasil disalin!');
        }).catch(err => {
          copyFallback(textToCopy);
        });
      } else {
        // Fallback untuk non-HTTPS atau browser lama
        copyFallback(textToCopy);
      }
    });
  });
}

function copyFallback(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;

  // Pastikan tidak terlihat tapi tetap bisa difokuskan
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  textArea.style.top = "0";
  document.body.appendChild(textArea);

  textArea.focus();
  textArea.select();

  try {
    const successful = document.execCommand('copy');
    if (successful) {
      showToast('Teks berhasil disalin!');
    } else {
      showToast('Gagal menyalin teks', true);
    }
  } catch (err) {
    console.error('Fallback copy failed', err);
    showToast('Gagal menyalin teks', true);
  }

  document.body.removeChild(textArea);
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
  toast.className = `fixed bottom-6 right-6 z-[10000] px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 transition-all duration-300 transform translate-y-20 opacity-0 ${isError ? 'bg-red-600 text-white' : 'bg-slate-900 text-white'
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

// --- 7. DONATION METHOD TOGGLE ---
function toggleDonationMethod(method) {
  const transferContent = document.getElementById('method-transfer');
  const cashContent = document.getElementById('method-cash');

  if (!transferContent || !cashContent) return;

  if (method === 'transfer') {
    // Hide Cash
    cashContent.classList.add('opacity-0', 'scale-95');
    setTimeout(() => {
      cashContent.classList.add('hidden');

      // Show Transfer
      transferContent.classList.remove('hidden');
      requestAnimationFrame(() => {
        transferContent.classList.remove('opacity-0', 'scale-95');
      });
    }, 200);
  } else {
    // Hide Transfer
    transferContent.classList.add('opacity-0', 'scale-95');
    setTimeout(() => {
      transferContent.classList.add('hidden');

      // Show Cash
      cashContent.classList.remove('hidden');
      requestAnimationFrame(() => {
        cashContent.classList.remove('opacity-0', 'scale-95');
      });
    }, 200);
  }
}
