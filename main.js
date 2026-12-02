/**
 * Muhammad Al-Fari Yusuf (AlfariDev) Portfolio Scripts
 * Features:
 * 1. Interactive Three.js 3D Wireframe Polyhedron & Particle Field
 * 2. Spotify Daily Rotation Player (Playback simulation, Equalizer, Track Selection)
 * 3. Project Filter Tabs & Detail Modal
 * 4. Contact Form Handling
 * 5. Lucide Icons & Responsive Navigation
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 3. Initialize Three.js 3D Scene
  initThreeJs();

  // 4. Initialize Project Filtering
  initProjectFilters();
});

/* ==========================================================================
   THREE.JS 3D INTERACTIVE CANVAS
   ========================================================================== */
function initThreeJs() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 7;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Main 3D Shape: Icosahedron with Wireframe + Inner Core
  const geometry = new THREE.IcosahedronGeometry(2.5, 1);
  const wireframeMaterial = new THREE.MeshBasicMaterial({
    color: 0x06b6d4, // Cyan
    wireframe: true,
    transparent: true,
    opacity: 0.28
  });
  const mainMesh = new THREE.Mesh(geometry, wireframeMaterial);
  scene.add(mainMesh);

  // Inner Core Sphere
  const innerGeo = new THREE.IcosahedronGeometry(1.6, 2);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0x10b981, // Emerald
    wireframe: true,
    transparent: true,
    opacity: 0.2
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  scene.add(innerMesh);

  // Particle Stars Field
  const particleCount = 200;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 25;
    positions[i + 1] = (Math.random() - 0.5) * 25;
    positions[i + 2] = (Math.random() - 0.5) * 20;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x38bdf8,
    size: 0.05,
    transparent: true,
    opacity: 0.7
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Mouse Interaction Variables
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;
  const windowHalfX = window.innerWidth / 2;
  const windowHalfY = window.innerHeight / 2;

  document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX) * 0.0008;
    mouseY = (event.clientY - windowHalfY) * 0.0008;
  });

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);

    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    // Rotate main meshes
    mainMesh.rotation.x += 0.002;
    mainMesh.rotation.y += 0.003;
    mainMesh.rotation.x += targetY * 0.5;
    mainMesh.rotation.y += targetX * 0.5;

    innerMesh.rotation.x -= 0.003;
    innerMesh.rotation.y -= 0.002;

    // Gentle particles drift
    particles.rotation.y += 0.0005;

    renderer.render(scene, camera);
  }
  animate();

  // Resize Listener
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

/* ==========================================================================
   PROJECT FILTERING & DETAIL MODAL
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button UI
      filterBtns.forEach(b => {
        b.classList.remove('bg-cyan-500', 'text-slate-950', 'active');
        b.classList.add('text-slate-400');
      });
      btn.classList.add('bg-cyan-500', 'text-slate-950', 'active');
      btn.classList.remove('text-slate-400');

      const category = btn.getAttribute('data-category');

      projectCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Project Details Data
const projectDetails = {
  'data-siswa': {
    title: 'Pengembangan Sistem Web pada PPID Kota Cilegon',
    category: 'Government & Public Information System',
    image: 'images/project1.png',
    description: 'Sistem informasi dan dashboard panel administrasi Pejabat Pengelola Informasi dan Dokumentasi (PPID) Kota Cilegon untuk mengelola permohonan informasi publik, memantau status verifikasi (diproses, selesai, ditolak), serta menyajikan grafik statistik permohonan bulanan secara terpusat.',
    highlights: [
      'Ringkasan metrik permohonan real-time (Total Permohonan, Diproses, Selesai, dan Ditolak).',
      'Visualisasi grafik tren statistik permohonan bulanan dan diagram proporsi status.',
      'Fitur pengelolaan laporan, riwayat permintaan informasi, serta manajemen akun admin.'
    ],
    tech: ['JavaScript (ES6+)', 'Tailwind CSS', 'Chart.js', 'REST API', 'Database']
  },
  'pos-system': {
    title: 'Desain UI / UX Ramenatsu — Food Ordering Mobile App',
    category: 'UI / UX Design & Prototyping',
    image: 'images/project2.png',
    description: 'Perancangan UI/UX aplikasi mobile pemesanan ramen "Ramenatsu" menggunakan Figma dengan konsep dark-gold yang modern. Dirancang untuk memberikan pengalaman pemesanan makanan yang cepat, intuitif, dan interaktif mulai dari eksplorasi menu hingga pembayaran.',
    highlights: [
      'Katalog menu ramen dengan filter kategori, pencarian cepat, dan rating hidangan.',
      'Fitur kustomisasi pesanan interaktif (slider level pedas, jumlah porsi, dan pilihan topping/opsi tambahan).',
      'Alur checkout lengkap mencakup rincian biaya, pemilihan metode pembayaran, dan konfirmasi sukses.'
    ],
    tech: ['Figma', 'UI / UX Design', 'Wireframing', 'Interactive Prototyping', 'Design System']
  },
  'ecommerce-system': {
    title: 'Portal E-Commerce & Pemesanan Online (Storefront & Order System)',
    category: 'E-Commerce & Order Management',
    image: 'images/project3.png',
    description: 'Platform belanja online responsif dan sistem manajemen order lengkap dengan etalase katalog produk dinamis, keranjang belanja interaktif, kalkulasi ongkos kirim, dan dashboard pemrosesan pesanan.',
    highlights: [
      'Etalase produk dengan filter kategori, pencarian cepat, dan detail varian barang.',
      'Alur keranjang belanja (cart) dan checkout terstruktur dengan simulasi payment gateway.',
      'Panel manajemen order untuk mengubah status pesanan dari proses hingga selesai.'
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Payment Gateway API', 'Zustand']
  },
  'threejs-canvas': {
    title: 'Three.js 3D Web Canvas & Interactive Shaders',
    category: '3D Graphics & Creative Web',
    description: 'Koleksi eksperimen grafis 3D pada web modern menggunakan Three.js dan WebGL. Menampilkan wireframe dinamis, responsivitas pergerakan kursor, simulasi pencahayaan ambient, dan konstelasi partikel mengambang.',
    highlights: [
      'Optimasi render loop 60 FPS di desktop dan mobile device.',
      'Mouse parallax effect yang halus dengan interpolasi linier (lerp).',
      'Desain modular yang mudah diintegrasikan ke landing page portofolio apa pun.'
    ],
    tech: ['Three.js (r128)', 'WebGL', 'GLSL Shader basics', 'Vector Math']
  },
  'cyber-gyzn': {
    title: 'CYBER GYZN — Phishing Data Monitoring & Telemetry',
    category: 'Cyber Security & Data Analytics',
    description: 'CYBER GYZN adalah aplikasi dashboard analitik keamanan siber yang dirancang untuk mendeteksi, memantau, dan menganalisis pola serangan phishing secara real-time.',
    highlights: [
      'Visualisasi data telemetri serangan phishing menggunakan Chart.js & Tailwind.',
      'Sistem pemfilteran status insiden dan IP geografis berbahaya.'
    ],
    tech: ['React.js', 'Tailwind CSS', 'Chart.js', 'Cyber Threat API']
  },
  'bot-artikel': {
    title: 'Bot Generate Artikel AI — Automated Content Studio',
    category: 'AI Tools & Automation',
    description: 'Aplikasi dashboard generator artikel otomatis yang memanfaatkan model bahasa cerdas (LLM) untuk menghasilkan konten terstruktur ramah SEO dengan cepat.',
    highlights: [
      'Prompt engine cerdas dengan parameter penyesuaian gaya bahasa.',
      'Integrated Markdown Editor dengan live preview instan.'
    ],
    tech: ['Next.js / React', 'Tailwind CSS', 'Gemini / OpenAI API']
  }
};

window.openProjectModal = function(projectId) {
  const project = projectDetails[projectId];
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');

  modalContent.innerHTML = `
    <div class="space-y-5">
      ${project.image ? `
        <div class="space-y-1.5">
          <div class="w-full max-h-80 overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950 shadow-lg">
            <img src="${project.image}" alt="${project.title}" class="w-full h-auto block" />
          </div>
          ${(projectId === 'pos-system' || projectId === 'ecommerce-system') ? `
            <p class="text-[11px] font-mono text-slate-400 text-right">↕ Scroll gambar untuk melihat tampilan lengkap</p>
          ` : ''}
        </div>
      ` : ''}

      <div>
        <span class="text-xs font-mono uppercase tracking-wider text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-md border border-cyan-800/60">${project.category}</span>
        <h3 class="text-2xl font-bold text-white mt-3">${project.title}</h3>
      </div>
      
      <p class="text-sm text-slate-300 leading-relaxed">${project.description}</p>
      
      <div>
        <h4 class="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">Fitur Utama & Keunggulan:</h4>
        <ul class="space-y-1.5 text-xs text-slate-300">
          ${project.highlights.map(h => `<li class="flex items-start gap-2"><span class="text-emerald-400 font-bold">✓</span> <span>${h}</span></li>`).join('')}
        </ul>
      </div>

      <div>
        <h4 class="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">Teknologi yang Digunakan:</h4>
        <div class="flex flex-wrap gap-1.5 font-mono text-[11px]">
          ${project.tech.map(t => `<span class="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-cyan-300">${t}</span>`).join('')}
        </div>
      </div>

      <div class="pt-4 border-t border-slate-800 flex justify-end gap-3">
        <button onclick="closeProjectModal()" class="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition">Tutup</button>
        <a href="#contact" onclick="closeProjectModal()" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-bold text-xs shadow-md transition">Diskusikan Proyek Serupa</a>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
};

window.closeProjectModal = function() {
  const modal = document.getElementById('project-modal');
  if (modal) modal.classList.add('hidden');
};

// Close modal when clicking backdrop
document.addEventListener('click', (e) => {
  const modal = document.getElementById('project-modal');
  if (e.target === modal) {
    closeProjectModal();
  }
});

/* ==========================================================================
   DAILY ROTATION / SPOTIFY MUSIC PLAYER
   ========================================================================== */
const playlist = [
  { title: 'vampire', artist: 'Olivia Rodrigo', duration: '3:39' },
  { title: 'Pedih', artist: 'Last Child', duration: '4:12' },
  { title: 'Cruel Summer', artist: 'Taylor Swift', duration: '2:58' },
  { title: 'Hati-Hati di Jalan / Monokrom', artist: 'Tulus', duration: '4:02' },
  { title: 'Sugar', artist: 'Maroon 5', duration: '3:55' }
];

let currentTrackIndex = 0;
let isPlaying = false;
let progressInterval = null;
let currentProgress = 35; // percentage

function initMusicPlayer() {
  updateTrackUI();
}

window.selectTrack = function(index) {
  if (index >= 0 && index < playlist.length) {
    currentTrackIndex = index;
    currentProgress = 0;
    updateTrackUI();
    if (!isPlaying) {
      togglePlay();
    }
  }
};

window.togglePlay = function() {
  isPlaying = !isPlaying;
  const playIcon = document.getElementById('play-icon');
  const vinylDisc = document.getElementById('vinyl-disc');
  const equalizer = document.getElementById('equalizer');

  if (isPlaying) {
    if (playIcon) playIcon.setAttribute('data-lucide', 'pause');
    if (vinylDisc) vinylDisc.classList.add('vinyl-spinning');
    if (equalizer) equalizer.classList.add('eq-playing');
    startProgressBar();
  } else {
    if (playIcon) playIcon.setAttribute('data-lucide', 'play');
    if (vinylDisc) vinylDisc.classList.remove('vinyl-spinning');
    if (equalizer) equalizer.classList.remove('eq-playing');
    clearInterval(progressInterval);
  }

  if (window.lucide) window.lucide.createIcons();
};

window.nextTrack = function() {
  currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
  currentProgress = 0;
  updateTrackUI();
  if (!isPlaying) togglePlay();
};

window.prevTrack = function() {
  currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
  currentProgress = 0;
  updateTrackUI();
  if (!isPlaying) togglePlay();
};

function updateTrackUI() {
  const current = playlist[currentTrackIndex];
  const titleEl = document.getElementById('current-track-title');
  const artistEl = document.getElementById('current-track-artist');
  const trackItems = document.querySelectorAll('.track-item');

  if (titleEl) titleEl.textContent = current.title;
  if (artistEl) artistEl.textContent = current.artist;

  trackItems.forEach((item, idx) => {
    if (idx === currentTrackIndex) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  const progressBar = document.getElementById('player-progress');
  if (progressBar) progressBar.style.width = `${currentProgress}%`;
}

function startProgressBar() {
  clearInterval(progressInterval);
  progressInterval = setInterval(() => {
    currentProgress += 0.5;
    if (currentProgress > 100) {
      currentProgress = 0;
      nextTrack();
    }
    const progressBar = document.getElementById('player-progress');
    if (progressBar) progressBar.style.width = `${currentProgress}%`;
  }, 1000);
}

/* ==========================================================================
   CONTACT FORM SUBMIT HANDLER
   ========================================================================== */
window.handleFormSubmit = function(event) {
  event.preventDefault();
  const form = document.getElementById('contact-form');
  const successBox = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <span class="inline-block animate-spin mr-2">◌</span>
      <span>Mengirim Pesan...</span>
    `;
  }

  setTimeout(() => {
    if (form) form.reset();
    if (successBox) successBox.classList.remove('hidden');
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <i data-lucide="check" class="w-4 h-4"></i>
        <span>Pesan Terkirim!</span>
      `;
    }
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      if (submitBtn) {
        submitBtn.innerHTML = `
          <i data-lucide="send" class="w-4 h-4"></i>
          <span>Kirim Pesan Sekarang</span>
        `;
        if (window.lucide) window.lucide.createIcons();
      }
    }, 4000);
  }, 800);
};
