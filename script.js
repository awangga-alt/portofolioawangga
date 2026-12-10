/* =========================================================
   AWANGGA PORTFOLIO — INTERACTIVE & HIDDEN ADMIN CMS (script.js)
   Terhubung ke Supabase Database & Storage + Fallback Lokal
   ========================================================= */

(function () {
  'use strict';

  /* ---------------- KONFIGURASI SUPABASE ---------------- */
  const SUPABASE_URL = 'https://smwicvtewupuqstoeckl.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_Pfck2wMehOy440t9t5v7eg_PhT_38EY';
  const SUPABASE_TABLE = 'portfolio_items';
  const SUPABASE_BUCKET = 'media';

  const sb = (window.supabase && typeof window.supabase.createClient === 'function')
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  const ADMIN_PASSCODE = 'Wonogiri1';

  const STORAGE_KEYS = {
    PROFILE_PHOTO: 'awangga_portfolio_profile_photo_v2',
    GALLERY: 'awangga_portfolio_gallery_v2',
    PROJECTS: 'awangga_portfolio_projects_v2',
    MESSAGES: 'awangga_portfolio_messages_v2'
  };

  /* ---------------- DEFAULT DATA: KEAHLIAN ASLI AWANGGA ---------------- */
  const skillsData = [
    {
      name: 'Flutter & Dart',
      level: 92,
      tag: 'Mobile',
      detail: 'Aplikasi Android/iOS lintas platform (Ceritain, Surface Attendance)',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>'
    },
    {
      name: 'Android Studio (Kotlin, Java, XML)',
      level: 86,
      tag: 'Android Native',
      detail: 'Pengembangan native Android & USB debugging perangkat fisik',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>'
    },
    {
      name: 'HTML, CSS & JavaScript',
      level: 94,
      tag: 'Frontend Web',
      detail: 'Web interaktif, dark glassmorphism, responsif & animasi halus',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>'
    },
    {
      name: 'PHP Native & MySQL',
      level: 90,
      tag: 'Backend & DB',
      detail: 'Arsitektur CRUD, custom CMS, relasi database (XAMPP & SQLyog)',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2"/>'
    },
    {
      name: 'UI/UX (Figma & Balsamiq)',
      level: 93,
      tag: 'Design',
      detail: 'Wireframing, prototyping & dark-mode UI (Juara 3 UI/UX Telkom)',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/>'
    },
    {
      name: 'Python & Machine Learning',
      level: 85,
      tag: 'AI / Data',
      detail: 'Pandas, NumPy, Scikit-Learn, Matplotlib, CNN & RapidMiner',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>'
    },
    {
      name: 'Jaringan Komputer & Simulasi',
      level: 86,
      tag: 'Networking',
      detail: 'Cisco Packet Tracer, GNS3, MikroTik RouterOS & Wireshark',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9"/>'
    },
    {
      name: 'AI Workflow & Dev Tools',
      level: 91,
      tag: 'DevOps / AI',
      detail: 'VS Code, Git, Gemini API, Vercel, & AI Coding Agents',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>'
    }
  ];

  /* ---------------- DEFAULT DATA: 7 PROYEK ASLI AWANGGA ---------------- */
  const defaultProjectsData = [
    {
      id: 1,
      title: 'Ceritain — Jurnal Emosi & AI Chat',
      category: 'mobile',
      categoryLabel: 'Mobile App',
      image: 'images/proyek-ceritain.png',
      desc: 'Aplikasi mobile jurnal emosi berbasis Flutter dengan Bento Grid layout, catatan mood harian yang dapat diedit, AI Chat Gemini, serta sistem pendukung keputusan ringkasan mood otomatis.',
      tags: ['Flutter', 'Gemini API', 'Bento UI'],
      features: [
        'Bento Grid dark-mode layout yang tenang dan mudah dinavigasi',
        'Log mood harian interaktif yang bisa diedit kapan saja',
        'AI Chat pendamping refleksi berbasis Gemini API',
        'Sistem Pendukung Keputusan (SPK) ringkasan pola emosi otomatis'
      ],
      challenge: 'Menyajikan pengalaman journaling yang personal sekaligus mengintegrasikan respons AI yang relevan tanpa membuat aplikasi berat.',
      solution: 'Menerapkan arsitektur Flutter modular, state management bersih, dan tampilan Bento Grid yang ringkas.',
      demo: '#kontak',
      github: 'https://github.com'
    },
    {
      id: 2,
      title: 'Surface Attendance — Face Recognition',
      category: 'mobile',
      categoryLabel: 'Mobile App',
      image: 'images/proyek-surface-attendance.png',
      desc: 'Aplikasi mobile full-stack Flutter untuk presensi mahasiswa berbasis pengenalan wajah (facial recognition) dengan antarmuka terpisah untuk mahasiswa dan dosen.',
      tags: ['Flutter', 'Face Recognition', 'Full-Stack'],
      features: [
        'Verifikasi kehadiran real-time menggunakan pengenalan wajah',
        'Antarmuka khusus Mahasiswa (check-in & riwayat presensi)',
        'Dashboard Dosen untuk validasi kehadiran dan rekap kelas',
        'Pengujian langsung via Android USB Debugging di perangkat fisik'
      ],
      challenge: 'Memastikan akurasi pemindaian wajah cepat dan mencegah kecurangan presensi pada lingkungan kelas.',
      solution: 'Mengoptimalkan alur kamera, validasi sesi aktif dari dosen, dan sinkronisasi data kehadiran secara real-time.',
      demo: '#kontak',
      github: 'https://github.com'
    },
    {
      id: 3,
      title: 'Layanan Publik & Pengaduan Desa Tremes',
      category: 'web',
      categoryLabel: 'Web App',
      image: 'images/proyek-desa-tremes.png',
      desc: 'Aplikasi web layanan administrasi dan pengaduan masyarakat untuk Desa Tremes, Kec. Sidoharjo, Kab. Wonogiri — dikembangkan dengan metode Waterfall dan Black Box Testing.',
      tags: ['PHP Native', 'MySQL', 'Waterfall'],
      features: [
        'Pengajuan surat administrasi desa secara daring oleh warga',
        'Kanal pengaduan & aspirasi masyarakat dengan pelacakan status',
        'Panel perangkat desa untuk verifikasi dan tindak lanjut laporan',
        'Teruji menyeluruh dengan metode Black Box Testing (Riset UTY)'
      ],
      challenge: 'Mendigitalisasi proses administrasi desa agar mudah digunakan masyarakat dari berbagai rentang usia.',
      solution: 'Merancang alur formulir sederhana, responsif di HP warga, serta database MySQL yang terstruktur.',
      demo: '#kontak',
      github: 'https://github.com'
    },
    {
      id: 4,
      title: 'Awangga Admin — Portfolio & Custom CMS',
      category: 'web',
      categoryLabel: 'Web App',
      image: 'images/proyek-awangga-admin.png',
      desc: 'Sistem portofolio personal beserta dashboard admin custom (awangga_admin) dengan operasi CRUD database MySQL, pengelolaan karya, unggah media/foto, dan manajemen inbox pesan.',
      tags: ['PHP Native', 'MySQL', 'JavaScript'],
      features: [
        'Panel admin terproteksi untuk operasi CRUD konten portofolio',
        'Manajemen unggah foto, media karya, dan pembaruan profil',
        'Pengelolaan pesan masuk (contact_messages) terintegrasi',
        'Antarmuka dark-mode responsif untuk desktop dan mobile'
      ],
      challenge: 'Memudahkan pembaruan konten dan media portofolio tanpa harus mengedit kode atau membuka phpMyAdmin secara manual.',
      solution: 'Membangun custom CMS dengan form upload media instan dan manajemen database yang praktis.',
      demo: '#kontak',
      github: 'https://github.com'
    },
    {
      id: 5,
      title: 'CNN Recommendation System',
      category: 'ai',
      categoryLabel: 'AI / Data',
      image: 'images/proyek-cnn-recsys.png',
      desc: 'Eksplorasi dan implementasi arsitektur Convolutional Neural Network (CNN) untuk sistem rekomendasi menggunakan Python, Pandas, NumPy, Scikit-Learn, dan Matplotlib.',
      tags: ['Python', 'CNN', 'Scikit-Learn'],
      features: [
        'Pra-pemrosesan dataset terstruktur dengan Pandas & NumPy',
        'Pemodelan arsitektur Convolutional Neural Network untuk fitur',
        'Visualisasi akurasi, loss, dan evaluasi model di Matplotlib',
        'Eksperimen pembanding workflow analitik dengan RapidMiner'
      ],
      challenge: 'Menyiapkan fitur input yang bersih dan seimbang agar model CNN menghasilkan rekomendasi yang akurat.',
      solution: 'Melakukan normalisasi data, tuning hyperparameter bertahap, serta validasi metrik performa secara terukur.',
      demo: '#kontak',
      github: 'https://github.com'
    },
    {
      id: 6,
      title: 'fas.on — Dark-Mode Fashion UI/UX',
      category: 'uiux',
      categoryLabel: 'UI/UX',
      image: 'images/proyek-fason-uiux.png',
      desc: 'Desain antarmuka aplikasi dan web fashion modern bertema dark-mode elegan menggunakan Figma dengan komponen auto-layout dan alur belanja mobile-first.',
      tags: ['Figma', 'UI/UX', 'Dark Mode'],
      features: [
        'Design system dark-mode kontras tinggi dengan aksen modern',
        'Katalog lookbook interaktif dan halaman detail produk bersih',
        'Prototype klik-able di Figma untuk pengujian user flow',
        'Komponen modular siap diimplementasikan ke Flutter & Web'
      ],
      challenge: 'Menonjolkan visual produk fashion di atas latar belakang gelap tanpa mengorbankan keterbacaan teks.',
      solution: 'Menggunakan hierarki tipografi tegas, kartu kaca (glassmorphism), dan palet warna netral yang seimbang.',
      demo: '#kontak',
      github: 'https://github.com'
    },
    {
      id: 7,
      title: 'SmartUMKM — Digitalisasi UMKM',
      category: 'uiux',
      categoryLabel: 'UI/UX',
      image: 'images/proyek-smartumkm.png',
      desc: 'Konsep platform manajemen kasir, stok, dan laporan keuangan untuk pelaku UMKM — bagian dari portofolio desain UI/UX yang mengantarkan prestasi Juara 3 Lomba UI/UX Telkom.',
      tags: ['Figma', 'Balsamiq', 'Juara 3 Telkom'],
      features: [
        'Wireframing cepat dengan Balsamiq Cloud dan high-fidelity Figma',
        'Dashboard analitik omzet harian dan peringatan stok menipis',
        'Alur transaksi kasir ringkas terintegrasi pembayaran QRIS',
        'Dirancang berdasarkan riset kebutuhan operasional pelaku UMKM'
      ],
      challenge: 'Menyederhanakan pencatatan keuangan bisnis agar langsung dipahami pelaku UMKM non-teknis.',
      solution: 'Mengurangi langkah input transaksi menjadi 2 ketukan dengan visualisasi grafik yang intuitif.',
      demo: '#kontak',
      github: 'https://github.com'
    }
  ];

  /* ---------------- DEFAULT DATA: GALERI FOTO ---------------- */
  const defaultGalleryData = [
    {
      id: 'gal-1',
      title: 'UI Showcase — Ceritain Bento Grid',
      category: 'UI/UX',
      caption: 'Tampilan konsep dark-mode Bento Grid untuk aplikasi jurnal emosi & AI chat berbasis Flutter.',
      image: 'images/proyek-ceritain.png',
      createdAt: Date.now() - 86400000 * 3
    },
    {
      id: 'gal-2',
      title: 'Portal Desa Tremes — Riset Layanan Publik',
      category: 'Dokumentasi',
      caption: 'Visualisasi sistem layanan publik dan pengaduan masyarakat Desa Tremes, Sidoharjo, Wonogiri.',
      image: 'images/proyek-desa-tremes.png',
      createdAt: Date.now() - 86400000 * 2
    },
    {
      id: 'gal-3',
      title: 'SmartUMKM — Prestasi Juara 3 UI/UX Telkom',
      category: 'Sertifikat',
      caption: 'Konsep solusi digitalisasi UMKM. Kamu dapat mengganti atau menambah foto dokumentasi asli melalui menu Admin tersembunyi.',
      image: 'images/proyek-smartumkm.png',
      createdAt: Date.now() - 86400000
    }
  ];

  /* ---------------- DEFAULT DATA: INBOX PESAN ---------------- */
  const defaultMessagesData = [
    {
      id: 'msg-1',
      name: 'Raka Pratama',
      email: 'raka@nusantaratech.id',
      subject: 'Kolaborasi Aplikasi Flutter & UI/UX',
      message: 'Halo Awangga, saya melihat proyek Ceritain dan Surface Attendance milikmu. Apakah tersedia untuk kolaborasi pengembangan aplikasi mobile Flutter bulan depan?',
      createdAt: Date.now() - 1000 * 60 * 45,
      status: 'unread',
      starred: true
    },
    {
      id: 'msg-2',
      name: 'Nadia Kusuma',
      email: 'nadia@kreatifstudio.co',
      subject: 'Pembuatan Website & Custom CMS',
      message: 'Keren banget tema dark neon portofoliomu! Kami tertarik membuat web profil perusahaan dengan panel admin CRUD seperti awangga_admin.',
      createdAt: Date.now() - 1000 * 60 * 60 * 6,
      status: 'read',
      starred: false
    }
  ];

  /* ---------------- STATE & LOCAL STORAGE HELPERS ---------------- */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return JSON.parse(JSON.stringify(fallback));
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  let profilePhoto = localStorage.getItem(STORAGE_KEYS.PROFILE_PHOTO) || 'images/profile-avatar.png';
  let projectsData = loadJSON(STORAGE_KEYS.PROJECTS, defaultProjectsData);
  let galleryData = loadJSON(STORAGE_KEYS.GALLERY, defaultGalleryData);
  let messages = loadJSON(STORAGE_KEYS.MESSAGES, defaultMessagesData);

  let currentProjectFilter = 'all';
  let currentGalleryFilter = 'all';
  let isAdminUnlocked = false;
  let activeAdminTab = 'inbox';
  let selectedMessageId = null;
  let activeInboxFilter = 'all';
  let inboxSearchQuery = '';
  let inboxSortOrder = 'newest';
  let pendingDeleteAction = null;
  let pendingNewGalleryFile = null;
  let pendingNewGalleryPhoto = null;
  let pendingNewProjectFile = null;
  let pendingNewProjectCover = null;

  /* =========================================================
     SUPABASE CLOUD SYNC & STORAGE UPLOAD LAYER
     ========================================================= */
  async function uploadImageToSupabase(fileOrDataUrl, folder = 'uploads') {
    if (!sb) throw new Error('Koneksi Supabase belum tersedia.');

    let blobToUpload;
    if (fileOrDataUrl instanceof Blob) {
      blobToUpload = await compressImageToBlob(fileOrDataUrl, 1280, 0.84);
    } else if (typeof fileOrDataUrl === 'string' && fileOrDataUrl.startsWith('data:')) {
      const res = await fetch(fileOrDataUrl);
      blobToUpload = await res.blob();
    } else {
      throw new Error('Format file tidak valid untuk diunggah.');
    }

    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;

    const { error: uploadError } = await sb.storage
      .from(SUPABASE_BUCKET)
      .upload(fileName, blobToUpload, {
        contentType: 'image/jpeg',
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      throw new Error('Gagal upload gambar ke Supabase Storage: ' + uploadError.message);
    }

    const { data: publicUrlData } = sb.storage
      .from(SUPABASE_BUCKET)
      .getPublicUrl(fileName);

    return publicUrlData.publicUrl;
  }

  async function saveSupabaseRecord(recordType, itemObj, existingDbId = null) {
    if (!sb) return null;
    const payload = {
      title: String(itemObj.title || itemObj.name || 'Item'),
      category: recordType,
      description: JSON.stringify(itemObj),
      image_url: String(itemObj.image || '')
    };

    if (existingDbId) {
      const { data, error } = await sb
        .from(SUPABASE_TABLE)
        .update(payload)
        .eq('id', existingDbId)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data;
    } else {
      const { data, error } = await sb
        .from(SUPABASE_TABLE)
        .insert([payload])
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data;
    }
  }

  async function deleteSupabaseRecord(dbId) {
    if (!sb || !dbId) return;
    const { error } = await sb
      .from(SUPABASE_TABLE)
      .delete()
      .eq('id', dbId);
    if (error) throw new Error(error.message);
  }

  async function syncFromSupabase() {
    if (!sb) return;
    try {
      const { data, error } = await sb
        .from(SUPABASE_TABLE)
        .select('*')
        .order('id', { ascending: false });

      if (error) {
        console.warn('Supabase sync warning:', error.message);
        return;
      }

      // Jika database masih kosong pertama kali, isi otomatis dengan data bawaan agar sinkron di semua perangkat
      if (!data || data.length === 0) {
        await seedDefaultDataToSupabase();
        return;
      }

      const cloudProjects = [];
      const cloudGallery = [];
      const cloudMessages = [];
      let cloudProfile = null;

      data.forEach(row => {
        try {
          const parsed = JSON.parse(row.description || '{}');
          parsed._dbId = row.id;
          if (row.image_url) parsed.image = row.image_url;

          if (row.category === '__sys_profile') {
            if (!cloudProfile && row.image_url) cloudProfile = row.image_url;
          } else if (row.category === '__sys_project') {
            cloudProjects.push(parsed);
          } else if (row.category === '__sys_gallery') {
            cloudGallery.push(parsed);
          } else if (row.category === '__sys_message') {
            cloudMessages.push(parsed);
          }
        } catch (parseErr) {
          console.warn('Skip malformed row:', row.id);
        }
      });

      if (cloudProfile) {
        profilePhoto = cloudProfile;
        localStorage.setItem(STORAGE_KEYS.PROFILE_PHOTO, profilePhoto);
        applyProfilePhoto();
      }

      if (cloudProjects.length > 0) {
        projectsData = cloudProjects;
        saveJSON(STORAGE_KEYS.PROJECTS, projectsData);
        renderProjects();
      }

      if (cloudGallery.length > 0) {
        galleryData = cloudGallery;
        saveJSON(STORAGE_KEYS.GALLERY, galleryData);
        renderGallery();
      }

      if (cloudMessages.length > 0) {
        messages = cloudMessages;
        saveJSON(STORAGE_KEYS.MESSAGES, messages);
        renderAdminInbox();
      }

      if (isAdminUnlocked) {
        renderAdminGalleryManager();
        renderAdminProjectsManager();
        renderAdminStats();
      }
    } catch (err) {
      console.warn('Gagal menyinkronkan data dari Supabase:', err);
    }
  }

  async function seedDefaultDataToSupabase() {
    if (!sb) return;
    try {
      // Seed profile photo
      await saveSupabaseRecord('__sys_profile', { title: 'Profile Avatar', image: profilePhoto });

      // Seed default projects (reverse order so newest order matches)
      for (const proj of [...defaultProjectsData].reverse()) {
        const inserted = await saveSupabaseRecord('__sys_project', proj);
        if (inserted) proj._dbId = inserted.id;
      }

      // Seed default gallery
      for (const gal of [...defaultGalleryData].reverse()) {
        const inserted = await saveSupabaseRecord('__sys_gallery', gal);
        if (inserted) gal._dbId = inserted.id;
      }

      // Seed default messages
      for (const msg of [...defaultMessagesData].reverse()) {
        const inserted = await saveSupabaseRecord('__sys_message', msg);
        if (inserted) msg._dbId = inserted.id;
      }

      await syncFromSupabase();
    } catch (err) {
      console.warn('Seed awal Supabase dilewati:', err.message);
    }
  }

  /* ---------------- IMAGE COMPRESSION HELPER (CANVAS) ---------------- */
  function compressImageToBlob(file, maxWidth = 1280, quality = 0.84) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('File harus berupa gambar (JPG, PNG, WebP).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
      reader.onload = (event) => {
        const img = new Image();
        img.onerror = () => reject(new Error('Format gambar tidak didukung.'));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob((blob) => {
            if (blob) resolve(blob);
            else reject(new Error('Gagal mengompresi gambar.'));
          }, 'image/jpeg', quality);
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function compressImageFile(file, maxWidth = 1200, quality = 0.82) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('File harus berupa gambar (JPG, PNG, WebP).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
      reader.onload = (event) => {
        const img = new Image();
        img.onerror = () => reject(new Error('Format gambar tidak didukung.'));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function escapeHtml(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatRelativeTime(ts) {
    const diff = Date.now() - Number(ts || Date.now());
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Baru saja';
    if (mins < 60) return `${mins} mnt lalu`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} jam lalu`;
    const days = Math.floor(hours / 24);
    return `${days} hari lalu`;
  }

  function getInitials(name = 'A') {
    return name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'A';
  }

  /* ---------------- TOAST NOTIFICATION ---------------- */
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item px-5 py-3.5 rounded-2xl text-sm text-white flex items-center gap-3 max-w-sm';
    toast.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full bg-neon-cyan shadow-[0_0_10px_#00f0ff] shrink-0"></span>
      <span>${escapeHtml(message)}</span>
    `;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 350);
    }, 3400);
  }
  window.showNeonToast = showToast;

  /* ---------------- APPLY PROFILE PHOTO EVERYWHERE ---------------- */
  function applyProfilePhoto() {
    document.querySelectorAll('.profile-photo-target').forEach(img => {
      img.src = profilePhoto;
    });
    const adminPreview = document.getElementById('admin-profile-preview');
    if (adminPreview) adminPreview.src = profilePhoto;
  }

  /* ---------------- RENDER SKILLS ---------------- */
  function renderSkills() {
    const skillsGrid = document.getElementById('skills-grid');
    if (!skillsGrid) return;
    skillsGrid.innerHTML = skillsData.map((s, idx) => `
      <div class="reveal reveal-up tilt-card glass-card rounded-2xl p-5 flex flex-col justify-between" style="transition-delay: ${idx * 55}ms;">
        <div>
          <div class="flex items-center justify-between mb-4">
            <div class="w-11 h-11 rounded-xl bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center text-neon-cyan">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${s.icon}</svg>
            </div>
            <span class="font-mono text-[11px] px-2.5 py-1 rounded-full bg-neon-blue/15 text-neon-sky border border-neon-blue/30">${escapeHtml(s.tag)}</span>
          </div>
          <h3 class="font-display font-bold text-white text-base leading-snug">${escapeHtml(s.name)}</h3>
          <p class="text-xs text-slate-400 mt-1.5 leading-relaxed">${escapeHtml(s.detail)}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-neon-cyan/10">
          <div class="flex justify-between text-xs font-mono text-slate-400 mb-1.5">
            <span>Penguasaan</span>
            <span class="text-neon-cyan">${s.level}%</span>
          </div>
          <div class="h-1.5 w-full bg-slate-800/90 rounded-full overflow-hidden">
            <div class="skill-bar-fill h-full rounded-full" data-level="${s.level}%"></div>
          </div>
        </div>
      </div>
    `).join('');
  }

  /* ---------------- RENDER PROJECTS ---------------- */
  function renderProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;

    const filtered = projectsData.filter(p => currentProjectFilter === 'all' || p.category === currentProjectFilter);

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `
        <div class="col-span-full glass-card rounded-2xl p-10 text-center text-slate-400">
          Belum ada proyek pada kategori ini. Tambahkan proyek melalui menu Admin tersembunyi.
        </div>
      `;
      return;
    }

    projectsGrid.innerHTML = filtered.map((p, idx) => `
      <article class="project-item reveal reveal-up is-visible tilt-card glass-card rounded-2xl overflow-hidden flex flex-col cursor-pointer group" data-category="${escapeHtml(p.category)}" data-id="${escapeHtml(p.id)}" style="transition-delay: ${idx * 50}ms;">
        <div class="relative h-52 overflow-hidden border-b border-neon-cyan/15 bg-abyss">
          <img src="${escapeHtml(p.image || 'images/proyek-ceritain.png')}" alt="${escapeHtml(p.title)}" class="project-cover-img" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"></div>
          <span class="absolute top-3 left-3 font-mono text-[11px] px-2.5 py-1 rounded-full bg-obsidian/85 text-neon-cyan border border-neon-cyan/40 backdrop-blur-md">
            ${escapeHtml(p.categoryLabel)}
          </span>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between relative z-10">
          <div>
            <h3 class="font-display font-bold text-lg text-white group-hover:text-neon-cyan transition-colors">${escapeHtml(p.title)}</h3>
            <p class="text-slate-400 text-sm mt-2 leading-relaxed line-clamp-3">${escapeHtml(p.desc)}</p>
          </div>
          <div class="mt-5 pt-4 border-t border-neon-cyan/10 flex items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              ${(p.tags || []).map(t => `<span class="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20">${escapeHtml(t)}</span>`).join('')}
            </div>
            <span class="text-xs font-mono text-neon-sky group-hover:translate-x-1 transition-transform shrink-0">Detail &rarr;</span>
          </div>
        </div>
      </article>
    `).join('');

    projectsGrid.querySelectorAll('.project-item').forEach(card => {
      card.addEventListener('click', () => {
        const project = projectsData.find(item => String(item.id) === String(card.dataset.id));
        if (project) openProjectModal(project);
      });
    });

    bindTiltCards();
    const projectCounter = document.getElementById('stat-project-count');
    if (projectCounter) projectCounter.textContent = projectsData.length;
  }

  /* ---------------- RENDER GALLERY ---------------- */
  function renderGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;

    const filtered = galleryData.filter(g => currentGalleryFilter === 'all' || g.category === currentGalleryFilter);

    if (filtered.length === 0) {
      galleryGrid.innerHTML = `
        <div class="col-span-full glass-card rounded-2xl p-10 text-center">
          <p class="text-slate-400 text-sm">Belum ada foto pada kategori ini.</p>
          <p class="text-xs font-mono text-neon-cyan/80 mt-2">Tambahkan foto barumu melalui Menu Admin tersembunyi (Ctrl + Shift + B).</p>
        </div>
      `;
      return;
    }

    galleryGrid.innerHTML = filtered.map((item, idx) => `
      <figure class="reveal reveal-up is-visible tilt-card glass-card rounded-2xl overflow-hidden group cursor-pointer flex flex-col" data-gallery-id="${escapeHtml(item.id)}" style="transition-delay: ${idx * 50}ms;">
        <div class="relative h-56 overflow-hidden bg-abyss border-b border-neon-cyan/15">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="gallery-photo-img" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
          <span class="absolute top-3 left-3 font-mono text-[11px] px-2.5 py-1 rounded-full bg-obsidian/85 text-neon-cyan border border-neon-cyan/40">
            ${escapeHtml(item.category)}
          </span>
          <span class="absolute bottom-3 right-3 w-9 h-9 rounded-xl bg-obsidian/85 border border-neon-cyan/40 text-neon-cyan flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"/></svg>
          </span>
        </div>
        <figcaption class="p-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="font-display font-bold text-white text-base group-hover:text-neon-cyan transition-colors">${escapeHtml(item.title)}</h3>
            <p class="text-xs text-slate-400 mt-1.5 leading-relaxed line-clamp-2">${escapeHtml(item.caption || 'Dokumentasi portofolio Awangga.')}</p>
          </div>
          <span class="text-[11px] font-mono text-slate-500 mt-3 block">${formatRelativeTime(item.createdAt)}</span>
        </figcaption>
      </figure>
    `).join('');

    galleryGrid.querySelectorAll('figure[data-gallery-id]').forEach(fig => {
      fig.addEventListener('click', () => {
        const item = galleryData.find(g => String(g.id) === String(fig.dataset.galleryId));
        if (item) openLightbox(item);
      });
    });

    bindTiltCards();
  }

  /* ---------------- LIGHTBOX MODAL ---------------- */
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(item) {
    if (!lightboxModal) return;
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    lightboxCategory.textContent = item.category;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption || '';
    lightboxModal.classList.remove('hidden');
    lightboxModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add('hidden');
    lightboxModal.classList.remove('flex');
    if (dashboard.classList.contains('hidden')) document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxModal) lightboxModal.addEventListener('click', e => { if (e.target === lightboxModal) closeLightbox(); });

  /* ---------------- PROJECT DETAIL MODAL ---------------- */
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');

  function openProjectModal(project) {
    modalContent.innerHTML = `
      <div class="rounded-2xl overflow-hidden border border-neon-cyan/25 mb-5 max-h-64 bg-abyss">
        <img src="${escapeHtml(project.image || 'images/proyek-ceritain.png')}" alt="${escapeHtml(project.title)}" class="w-full h-56 sm:h-64 object-cover" />
      </div>
      <span class="font-mono text-xs uppercase tracking-widest text-neon-cyan">${escapeHtml(project.categoryLabel)}</span>
      <h3 class="font-display font-bold text-2xl sm:text-3xl text-white mt-1.5 pr-10">${escapeHtml(project.title)}</h3>
      <div class="flex flex-wrap gap-2 mt-4">
        ${(project.tags || []).map(t => `<span class="font-mono text-xs px-3 py-1 rounded-full bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/25">${escapeHtml(t)}</span>`).join('')}
      </div>
      <p class="text-slate-300 text-sm sm:text-base mt-5 leading-relaxed">${escapeHtml(project.desc)}</p>
      <div class="mt-6 space-y-4">
        <div class="p-4 rounded-2xl bg-obsidian/70 border border-neon-cyan/15">
          <h4 class="font-display font-semibold text-white text-sm mb-2">Fitur &amp; Pencapaian Utama</h4>
          <ul class="space-y-1.5 text-sm text-slate-300">
            ${(project.features || []).map(f => `<li class="flex items-start gap-2"><span class="text-neon-cyan mt-0.5">&#9656;</span><span>${escapeHtml(f)}</span></li>`).join('')}
          </ul>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="p-4 rounded-2xl bg-obsidian/70 border border-neon-cyan/15">
            <h4 class="font-display font-semibold text-neon-sky text-sm mb-1.5">Tantangan</h4>
            <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">${escapeHtml(project.challenge || '-')}</p>
          </div>
          <div class="p-4 rounded-2xl bg-obsidian/70 border border-neon-cyan/15">
            <h4 class="font-display font-semibold text-neon-cyan text-sm mb-1.5">Solusi</h4>
            <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">${escapeHtml(project.solution || '-')}</p>
          </div>
        </div>
      </div>
      <div class="mt-7 flex flex-wrap gap-3">
        <a href="${escapeHtml(project.demo || '#kontak')}" ${project.demo && project.demo.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="modal-cta-link inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-neon text-sm">
          <span>Diskusikan Proyek Ini</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
        </a>
        ${project.github ? `<a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-neon-outline text-sm font-semibold"><span>Repositori / Info</span></a>` : ''}
      </div>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    const ctaLink = modalContent.querySelector('.modal-cta-link');
    if (ctaLink && ctaLink.getAttribute('href') === '#kontak') {
      ctaLink.addEventListener('click', closeProjectModal);
    }
  }

  function closeProjectModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    if (dashboard.classList.contains('hidden')) document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeProjectModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeProjectModal(); });

  /* ---------------- FILTER BUTTONS (PROYEK & GALERI) ---------------- */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentProjectFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-neon-cyan', 'text-obsidian', 'font-semibold', 'shadow-[0_0_16px_rgba(0,240,255,0.45)]');
        b.classList.add('glass-card', 'text-slate-300');
      });
      btn.classList.remove('glass-card', 'text-slate-300');
      btn.classList.add('bg-neon-cyan', 'text-obsidian', 'font-semibold', 'shadow-[0_0_16px_rgba(0,240,255,0.45)]');
      renderProjects();
    });
  });

  document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentGalleryFilter = btn.dataset.galleryFilter;
      document.querySelectorAll('.gallery-filter-btn').forEach(b => {
        b.classList.remove('bg-neon-cyan', 'text-obsidian', 'font-semibold', 'shadow-[0_0_16px_rgba(0,240,255,0.45)]');
        b.classList.add('glass-card', 'text-slate-300');
      });
      btn.classList.remove('glass-card', 'text-slate-300');
      btn.classList.add('bg-neon-cyan', 'text-obsidian', 'font-semibold', 'shadow-[0_0_16px_rgba(0,240,255,0.45)]');
      renderGallery();
    });
  });

  /* ---------------- TYPING EFFECT ---------------- */
  const roles = [
    'Flutter & Android Developer',
    'Web Full-Stack (PHP & MySQL)',
    'UI/UX Designer (Dark Mode)',
    'AI, Data & Network Enthusiast'
  ];
  const typingEl = document.getElementById('typing-text');
  let roleIdx = 0, charIdx = 0, isDeleting = false;

  function typeLoop() {
    if (!typingEl) return;
    const current = roles[roleIdx];
    if (!isDeleting) {
      typingEl.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 60);
    } else {
      typingEl.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeLoop, 350);
        return;
      }
      setTimeout(typeLoop, 32);
    }
  }

  /* ---------------- SCROLL REVEAL, SKILL BARS & COUNTERS ---------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');

        const bar = entry.target.querySelector('.skill-bar-fill');
        if (bar && bar.dataset.level) {
          bar.style.width = bar.dataset.level;
        }

        const counter = entry.target.querySelector('.counter');
        if (counter && !counter.dataset.done) {
          counter.dataset.done = 'true';
          const target = Number(counter.dataset.target);
          const duration = 1200;
          const start = performance.now();
          function updateCounter(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(updateCounter);
            else counter.textContent = target;
          }
          requestAnimationFrame(updateCounter);
        }

        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  /* ---------------- SCROLL PROGRESS, NAVBAR, TIMELINE LASER & PARALLAX ---------------- */
  const scrollProgress = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('back-to-top');
  const timelineSection = document.getElementById('timeline-section');
  const timelineLaser = document.getElementById('timeline-laser');
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = progress + '%';

    if (scrollTop > 24) {
      navbar.classList.add('bg-obsidian/80', 'backdrop-blur-xl', 'border-neon-cyan/15', 'shadow-[0_4px_30px_rgba(0,0,0,0.45)]');
    } else {
      navbar.classList.remove('bg-obsidian/80', 'backdrop-blur-xl', 'border-neon-cyan/15', 'shadow-[0_4px_30px_rgba(0,0,0,0.45)]');
    }

    if (scrollTop > 420) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');

    let currentId = 'beranda';
    sections.forEach(sec => {
      if (scrollTop >= sec.offsetTop - 170) currentId = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });

    if (timelineSection && timelineLaser) {
      const rect = timelineSection.getBoundingClientRect();
      const viewH = window.innerHeight;
      const pct = Math.min(Math.max(((viewH * 0.65 - rect.top) / rect.height) * 100, 0), 100);
      timelineLaser.style.height = pct + '%';
    }

    if (!isTouchDevice) {
      parallaxEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0;
        el.style.transform = `translate3d(0, ${scrollTop * speed}px, 0)`;
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------------- MOBILE DRAWER ---------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openDrawer() {
    mobileDrawer.classList.add('open');
    mobileOverlay.classList.remove('hidden');
    requestAnimationFrame(() => mobileOverlay.classList.remove('opacity-0'));
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    mobileOverlay.classList.add('opacity-0');
    setTimeout(() => mobileOverlay.classList.add('hidden'), 300);
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', openDrawer);
  menuClose.addEventListener('click', closeDrawer);
  mobileOverlay.addEventListener('click', closeDrawer);
  mobileNavLinks.forEach(link => link.addEventListener('click', closeDrawer));

  /* ---------------- DESKTOP CURSOR SPOTLIGHT & 3D TILT ---------------- */
  function bindTiltCards() {
    if (isTouchDevice) return;
    document.querySelectorAll('.tilt-card').forEach(card => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = 'true';
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        const rotateY = ((x / rect.width) - 0.5) * 8;
        const rotateX = ((y / rect.height) - 0.5) * -8;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  if (!isTouchDevice) {
    const spotlight = document.getElementById('cursor-spotlight');
    document.addEventListener('mousemove', e => {
      spotlight.style.opacity = '1';
      spotlight.style.left = e.clientX + 'px';
      spotlight.style.top = e.clientY + 'px';
    });
    document.addEventListener('mouseleave', () => {
      spotlight.style.opacity = '0';
    });
  }

  /* ---------------- COPY EMAIL ---------------- */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-label');
  const emailText = document.getElementById('email-text').textContent.trim();

  copyBtn.addEventListener('click', () => {
    try {
      const tempInput = document.createElement('textarea');
      tempInput.value = emailText;
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);

      copyLabel.textContent = 'Tersalin!';
      showToast('Email berhasil disalin ke clipboard.');
      setTimeout(() => { copyLabel.textContent = 'Salin'; }, 2200);
    } catch (err) {
      showToast('Salin manual: ' + emailText);
    }
  });

  /* ---------------- CONTACT FORM (SIMPAN KE SUPABASE INBOX) ---------------- */
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const origBtnHtml = submitBtn ? submitBtn.innerHTML : '';

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const subject = contactForm.subject.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !subject || !message) {
      showToast('Mohon lengkapi semua kolom sebelum mengirim.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Format alamat email tidak valid.');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Mengirim ke Server...';
    }

    const newMsg = {
      id: 'msg-' + Date.now(),
      name,
      email,
      subject,
      message,
      createdAt: Date.now(),
      status: 'unread',
      starred: false
    };

    try {
      const inserted = await saveSupabaseRecord('__sys_message', newMsg);
      if (inserted) newMsg._dbId = inserted.id;
    } catch (err) {
      console.warn('Simpan pesan ke cloud gagal, tersimpan lokal:', err);
    }

    messages.unshift(newMsg);
    saveJSON(STORAGE_KEYS.MESSAGES, messages);
    renderAdminInbox();
    showToast(`Terima kasih ${name}! Pesanmu berhasil terkirim ke Inbox Server.`);
    contactForm.reset();

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origBtnHtml;
    }
  });

  /* ---------------- INTERACTIVE NEON PARTICLE CANVAS ---------------- */
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, particles = [];
  const mouse = { x: null, y: null, radius: 130 };

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = width < 768 ? 26 : 64;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8
    }));
  }

  if (!isTouchDevice) {
    window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 240, 255, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 195, 255, ${(1 - dist / 115) * 0.18})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      if (mouse.x !== null) {
        const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dist < mouse.radius) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${(1 - dist / mouse.radius) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }

  window.addEventListener('resize', resizeCanvas);

  /* =========================================================
     HIDDEN ADMIN PANEL (INBOX + RUANG UPLOAD FOTO + KELOLA PROYEK)
     ========================================================= */
  const secretLogoTrigger = document.getElementById('secret-logo-trigger');
  const secretFooterTrigger = document.getElementById('secret-footer-trigger');
  const loginModal = document.getElementById('admin-login-modal');
  const loginModalClose = document.getElementById('login-modal-close');
  const loginForm = document.getElementById('admin-login-form');
  const passcodeInput = document.getElementById('admin-passcode');
  const autofillBtn = document.getElementById('autofill-passcode');

  const dashboard = document.getElementById('backend-dashboard');
  const backToPortfolioBtn = document.getElementById('back-to-portfolio-btn');
  const logoutAdminBtn = document.getElementById('logout-admin-btn');
  const simulateMsgBtn = document.getElementById('simulate-msg-btn');
  const exportCsvBtn = document.getElementById('export-csv-btn');
  const backupJsonBtn = document.getElementById('backup-json-btn');
  const restoreJsonInput = document.getElementById('restore-json-input');

  const adminTabBtns = document.querySelectorAll('.admin-tab-btn');
  const adminTabPanels = document.querySelectorAll('.admin-tab-panel');

  const statTotal = document.getElementById('stat-total');
  const statUnread = document.getElementById('stat-unread');
  const statStarred = document.getElementById('stat-starred');
  const statGalleryCount = document.getElementById('stat-gallery-count');

  const inboxSearch = document.getElementById('inbox-search');
  const inboxSort = document.getElementById('inbox-sort');
  const inboxFilterBtns = document.querySelectorAll('.inbox-filter-btn');
  const inboxListPanel = document.getElementById('inbox-list-panel');
  const inboxDetailPanel = document.getElementById('inbox-detail-panel');
  const inboxList = document.getElementById('inbox-list');
  const inboxDetailContent = document.getElementById('inbox-detail-content');
  const inboxCountLabel = document.getElementById('inbox-count-label');

  const deleteModal = document.getElementById('delete-confirm-modal');
  const deleteModalTitle = document.getElementById('delete-modal-title');
  const deleteModalDesc = document.getElementById('delete-modal-desc');
  const cancelDeleteBtn = document.getElementById('cancel-delete-btn');
  const confirmDeleteBtn = document.getElementById('confirm-delete-btn');

  // Photo & Media Manager DOM
  const adminProfilePreview = document.getElementById('admin-profile-preview');
  const profilePhotoInput = document.getElementById('profile-photo-input');
  const resetProfilePhotoBtn = document.getElementById('reset-profile-photo-btn');

  const galleryDropzone = document.getElementById('gallery-dropzone');
  const galleryFileInput = document.getElementById('gallery-file-input');
  const galleryUploadPreviewWrap = document.getElementById('gallery-upload-preview-wrap');
  const galleryUploadPreview = document.getElementById('gallery-upload-preview');
  const addGalleryForm = document.getElementById('add-gallery-form');
  const adminGalleryList = document.getElementById('admin-gallery-list');

  // Project Cover & CRUD DOM
  const newProjectFileInput = document.getElementById('new-project-file-input');
  const newProjectPreviewWrap = document.getElementById('new-project-preview-wrap');
  const newProjectPreview = document.getElementById('new-project-preview');
  const addProjectForm = document.getElementById('add-project-form');
  const adminProjectsList = document.getElementById('admin-projects-list');
  const resetProjectsBtn = document.getElementById('reset-projects-btn');

  function openConfirmModal(title, desc, onConfirm) {
    deleteModalTitle.textContent = title;
    deleteModalDesc.textContent = desc;
    pendingDeleteAction = onConfirm;
    deleteModal.classList.remove('hidden');
    deleteModal.classList.add('flex');
  }

  cancelDeleteBtn.addEventListener('click', () => {
    pendingDeleteAction = null;
    deleteModal.classList.add('hidden');
    deleteModal.classList.remove('flex');
  });

  confirmDeleteBtn.addEventListener('click', async () => {
    if (typeof pendingDeleteAction === 'function') await pendingDeleteAction();
    pendingDeleteAction = null;
    deleteModal.classList.add('hidden');
    deleteModal.classList.remove('flex');
  });

  /* ---- Switch Admin Tabs ---- */
  function switchAdminTab(tabName) {
    activeAdminTab = tabName;
    adminTabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.adminTab === tabName);
    });
    adminTabPanels.forEach(panel => {
      panel.classList.toggle('hidden', panel.id !== `admin-panel-${tabName}`);
    });
    if (tabName === 'photos') renderAdminGalleryManager();
    if (tabName === 'projects') renderAdminProjectsManager();
  }

  adminTabBtns.forEach(btn => {
    btn.addEventListener('click', () => switchAdminTab(btn.dataset.adminTab));
  });

  /* ---- Render Admin Inbox ---- */
  function getFilteredMessages() {
    const q = inboxSearchQuery.toLowerCase();
    return messages
      .filter(m => {
        if (activeInboxFilter === 'unread' && m.status !== 'unread') return false;
        if (activeInboxFilter === 'read' && m.status === 'unread') return false;
        if (activeInboxFilter === 'starred' && !m.starred) return false;
        if (q) {
          const hay = `${m.name} ${m.email} ${m.subject} ${m.message}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => inboxSortOrder === 'newest' ? (b.createdAt || 0) - (a.createdAt || 0) : (a.createdAt || 0) - (b.createdAt || 0));
  }

  function renderAdminStats() {
    if (statTotal) statTotal.textContent = messages.length;
    if (statUnread) statUnread.textContent = messages.filter(m => m.status === 'unread').length;
    if (statStarred) statStarred.textContent = messages.filter(m => m.starred).length;
    if (statGalleryCount) statGalleryCount.textContent = galleryData.length;
  }

  function renderAdminInbox() {
    renderAdminStats();
    const filtered = getFilteredMessages();
    inboxCountLabel.textContent = `${filtered.length} pesan`;

    if (filtered.length === 0) {
      inboxList.innerHTML = `
        <div class="p-8 text-center">
          <p class="text-sm text-slate-400">Belum ada pesan yang cocok.</p>
          <button type="button" id="empty-simulate-btn" class="mt-3 px-4 py-2 rounded-xl btn-neon-outline text-xs font-mono text-neon-cyan">+ Simulasi Pesan Masuk</button>
        </div>
      `;
      const emptyBtn = document.getElementById('empty-simulate-btn');
      if (emptyBtn) emptyBtn.addEventListener('click', simulateIncomingMessage);
    } else {
      inboxList.innerHTML = filtered.map(m => {
        const isSelected = m.id === selectedMessageId;
        const isUnread = m.status === 'unread';
        return `
          <div data-msg-id="${escapeHtml(m.id)}" class="msg-row p-4 cursor-pointer transition-colors ${isSelected ? 'bg-neon-cyan/15 border-l-2 border-neon-cyan' : 'hover:bg-white/[0.03]'}">
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue/30 to-neon-cyan/20 border border-neon-cyan/35 flex items-center justify-center font-display font-bold text-xs text-neon-cyan shrink-0">
                ${escapeHtml(getInitials(m.name))}
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    ${isUnread ? '<span class="w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_#00f0ff] shrink-0"></span>' : ''}
                    <h4 class="text-sm truncate ${isUnread ? 'font-bold text-white' : 'font-medium text-slate-300'}">${escapeHtml(m.name)}</h4>
                  </div>
                  <span class="text-[11px] font-mono text-slate-500 shrink-0">${formatRelativeTime(m.createdAt)}</span>
                </div>
                <p class="text-xs font-medium text-neon-sky truncate mt-0.5">${escapeHtml(m.subject)}</p>
                <div class="flex items-center justify-between gap-2 mt-1">
                  <p class="text-xs text-slate-400 truncate">${escapeHtml(m.message)}</p>
                  <button type="button" data-star-id="${escapeHtml(m.id)}" aria-label="Bintang" class="star-btn shrink-0 ${m.starred ? 'text-amber-400' : 'text-slate-600 hover:text-amber-300'}">
                    <svg class="w-4 h-4" fill="${m.starred ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      inboxList.querySelectorAll('.msg-row').forEach(row => {
        row.addEventListener('click', (e) => {
          if (e.target.closest('.star-btn')) return;
          selectMessage(row.dataset.msgId);
        });
      });

      inboxList.querySelectorAll('.star-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          const msg = messages.find(m => m.id === btn.dataset.starId);
          if (!msg) return;
          msg.starred = !msg.starred;
          saveJSON(STORAGE_KEYS.MESSAGES, messages);
          if (msg._dbId) {
            try { await saveSupabaseRecord('__sys_message', msg, msg._dbId); } catch (_) {}
          }
          renderAdminInbox();
          showToast(msg.starred ? 'Pesan ditandai berbintang.' : 'Bintang dihapus.');
        });
      });
    }

    renderDetailPanel();
  }

  function renderDetailPanel() {
    const msg = messages.find(m => m.id === selectedMessageId);
    if (!msg) {
      inboxDetailContent.innerHTML = `
        <div class="m-auto text-center py-12">
          <div class="w-14 h-14 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/25 flex items-center justify-center text-neon-cyan mx-auto mb-3">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </div>
          <p class="font-display font-semibold text-white">Pilih Pesan untuk Membaca</p>
          <p class="text-xs text-slate-400 mt-1">Klik salah satu pesan di sebelah kiri untuk melihat detail lengkapnya.</p>
        </div>
      `;
      return;
    }

    const statusMap = {
      unread: { label: 'Belum Dibaca', cls: 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/35' },
      read: { label: 'Sudah Dibaca', cls: 'bg-neon-blue/15 text-neon-sky border-neon-blue/35' },
      replied: { label: 'Dibalas', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35' }
    };
    const st = statusMap[msg.status] || statusMap.read;
    const dateStr = new Date(msg.createdAt || Date.now()).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });

    inboxDetailContent.innerHTML = `
      <div class="flex-1">
        <button type="button" id="mobile-back-list" class="lg:hidden mb-4 inline-flex items-center gap-1.5 text-xs font-mono text-neon-cyan">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
          <span>Kembali ke Daftar</span>
        </button>

        <div class="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-neon-cyan/15">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-neon-blue/35 to-neon-cyan/20 border border-neon-cyan/40 flex items-center justify-center font-display font-bold text-neon-cyan">
              ${escapeHtml(getInitials(msg.name))}
            </div>
            <div>
              <h3 class="font-display font-bold text-lg text-white">${escapeHtml(msg.name)}</h3>
              <div class="flex items-center gap-2 mt-0.5">
                <span class="text-xs font-mono text-slate-400">${escapeHtml(msg.email)}</span>
                <button type="button" id="copy-sender-email" class="text-[11px] font-mono text-neon-cyan hover:underline">Salin</button>
              </div>
            </div>
          </div>
          <div class="flex flex-col items-end gap-1.5">
            <span class="font-mono text-[11px] px-2.5 py-1 rounded-full border ${st.cls}">${st.label}</span>
            <span class="text-[11px] font-mono text-slate-500">${dateStr}</span>
          </div>
        </div>

        <div class="mt-5">
          <p class="text-xs font-mono uppercase tracking-wider text-slate-500">Subjek Proyek</p>
          <h4 class="font-display font-semibold text-base sm:text-lg text-neon-sky mt-1">${escapeHtml(msg.subject)}</h4>
        </div>

        <div class="mt-4 p-4 sm:p-5 rounded-2xl bg-obsidian/75 border border-neon-cyan/15 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">${escapeHtml(msg.message)}</div>
      </div>

      <div class="mt-6 pt-4 border-t border-neon-cyan/15 flex flex-wrap items-center justify-between gap-2.5">
        <div class="flex flex-wrap gap-2">
          <button type="button" id="detail-reply-btn" class="px-4 py-2.5 rounded-xl btn-neon text-xs inline-flex items-center gap-1.5">
            <span>Balas via Email</span>
          </button>
          <button type="button" id="detail-toggle-read" class="px-3.5 py-2.5 rounded-xl btn-neon-outline text-xs font-medium">
            ${msg.status === 'unread' ? 'Tandai Dibaca' : 'Tandai Belum Dibaca'}
          </button>
          <button type="button" id="detail-toggle-star" class="px-3.5 py-2.5 rounded-xl btn-neon-outline text-xs font-medium ${msg.starred ? 'text-amber-400 border-amber-400/40' : ''}">
            ${msg.starred ? 'Hapus Bintang' : 'Beri Bintang'}
          </button>
        </div>
        <button type="button" id="detail-delete-btn" class="px-3.5 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-400 text-xs font-semibold transition-all">
          Hapus
        </button>
      </div>
    `;

    const mobileBack = document.getElementById('mobile-back-list');
    if (mobileBack) mobileBack.addEventListener('click', showMobileList);

    document.getElementById('copy-sender-email').addEventListener('click', () => {
      const t = document.createElement('textarea');
      t.value = msg.email;
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      document.body.removeChild(t);
      showToast('Email pengirim disalin ke clipboard.');
    });

    document.getElementById('detail-reply-btn').addEventListener('click', async () => {
      msg.status = 'replied';
      saveJSON(STORAGE_KEYS.MESSAGES, messages);
      if (msg._dbId) {
        try { await saveSupabaseRecord('__sys_message', msg, msg._dbId); } catch (_) {}
      }
      renderAdminInbox();
      window.location.href = `mailto:${encodeURIComponent(msg.email)}?subject=${encodeURIComponent('Re: ' + msg.subject)}`;
      showToast('Status pesan ditandai sebagai Dibalas.');
    });

    document.getElementById('detail-toggle-read').addEventListener('click', async () => {
      msg.status = msg.status === 'unread' ? 'read' : 'unread';
      saveJSON(STORAGE_KEYS.MESSAGES, messages);
      if (msg._dbId) {
        try { await saveSupabaseRecord('__sys_message', msg, msg._dbId); } catch (_) {}
      }
      renderAdminInbox();
      showToast(msg.status === 'read' ? 'Ditandai sudah dibaca.' : 'Ditandai belum dibaca.');
    });

    document.getElementById('detail-toggle-star').addEventListener('click', async () => {
      msg.starred = !msg.starred;
      saveJSON(STORAGE_KEYS.MESSAGES, messages);
      if (msg._dbId) {
        try { await saveSupabaseRecord('__sys_message', msg, msg._dbId); } catch (_) {}
      }
      renderAdminInbox();
      showToast(msg.starred ? 'Ditandai berbintang.' : 'Bintang dihapus.');
    });

    document.getElementById('detail-delete-btn').addEventListener('click', () => {
      openConfirmModal('Hapus Pesan Ini?', 'Pesan yang dihapus tidak dapat dikembalikan lagi.', async () => {
        if (msg._dbId) {
          try { await deleteSupabaseRecord(msg._dbId); } catch (_) {}
        }
        messages = messages.filter(m => m.id !== msg.id);
        saveJSON(STORAGE_KEYS.MESSAGES, messages);
        selectedMessageId = null;
        showMobileList();
        renderAdminInbox();
        showToast('Pesan berhasil dihapus dari server.');
      });
    });
  }

  async function selectMessage(id) {
    selectedMessageId = id;
    const msg = messages.find(m => m.id === id);
    if (msg && msg.status === 'unread') {
      msg.status = 'read';
      saveJSON(STORAGE_KEYS.MESSAGES, messages);
      if (msg._dbId) {
        try { await saveSupabaseRecord('__sys_message', msg, msg._dbId); } catch (_) {}
      }
    }
    inboxListPanel.classList.add('hidden', 'lg:flex');
    inboxDetailPanel.classList.remove('hidden');
    inboxDetailPanel.classList.add('flex');
    renderAdminInbox();
  }

  function showMobileList() {
    inboxListPanel.classList.remove('hidden');
    inboxDetailPanel.classList.add('hidden');
    inboxDetailPanel.classList.remove('flex');
    renderDetailPanel();
  }

  async function simulateIncomingMessage() {
    const samples = [
      {
        name: 'Dimas Arya',
        email: 'dimas@orbitdigital.id',
        subject: 'Pembuatan Aplikasi Flutter + AI',
        message: 'Halo Awangga, kami melihat proyek Ceritain dan tertarik mengajak kolaborasi untuk membangun aplikasi mobile berbasis Flutter dengan integrasi AI.'
      },
      {
        name: 'Sinta Wijaya',
        email: 'sinta@finova.co.id',
        subject: 'Desain UI/UX Dark Mode Figma',
        message: 'Selamat atas Juara 3 UI/UX Telkom! Tim kami membutuhkan desainer UI/UX untuk merancang ulang dashboard aplikasi web kami.'
      },
      {
        name: 'Farhan Malik',
        email: 'farhan@desadigital.id',
        subject: 'Pengembangan Sistem Layanan Publik Web',
        message: 'Halo Awangga, kami sangat terkesan dengan konsep layanan publik Desa Tremes. Bisakah kita berdiskusi untuk pengembangan sistem serupa?'
      }
    ];
    const pick = samples[Math.floor(Math.random() * samples.length)];
    const newMsg = {
      id: 'msg-' + Date.now(),
      ...pick,
      createdAt: Date.now(),
      status: 'unread',
      starred: false
    };
    try {
      const inserted = await saveSupabaseRecord('__sys_message', newMsg);
      if (inserted) newMsg._dbId = inserted.id;
    } catch (_) {}
    messages.unshift(newMsg);
    saveJSON(STORAGE_KEYS.MESSAGES, messages);
    renderAdminInbox();
    showToast(`Pesan simulasi baru masuk dari ${pick.name}.`);
  }

  /* ---- RUANG UPLOAD FOTO: PROFILE PHOTO (UPLOAD KE SUPABASE) ---- */
  if (profilePhotoInput) {
    profilePhotoInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      showToast('Mengunggah foto profil ke Supabase Cloud...');
      try {
        const publicUrl = await uploadImageToSupabase(file, 'profile');
        await saveSupabaseRecord('__sys_profile', { title: 'Profile Avatar', image: publicUrl });
        profilePhoto = publicUrl;
        localStorage.setItem(STORAGE_KEYS.PROFILE_PHOTO, profilePhoto);
        applyProfilePhoto();
        showToast('Foto profil tersimpan di Cloud & langsung tampil di semua HP!');
      } catch (err) {
        console.error(err);
        showToast(err.message || 'Gagal mengunggah foto profil ke server.');
      } finally {
        profilePhotoInput.value = '';
      }
    });
  }

  if (resetProfilePhotoBtn) {
    resetProfilePhotoBtn.addEventListener('click', async () => {
      profilePhoto = 'images/profile-avatar.png';
      localStorage.removeItem(STORAGE_KEYS.PROFILE_PHOTO);
      applyProfilePhoto();
      try {
        await saveSupabaseRecord('__sys_profile', { title: 'Profile Avatar', image: profilePhoto });
      } catch (_) {}
      showToast('Foto profil dikembalikan ke avatar default.');
    });
  }

  /* ---- RUANG UPLOAD FOTO: GALERI FOTO (UPLOAD KE SUPABASE) ---- */
  async function handleGalleryFileSelect(file) {
    if (!file) return;
    try {
      pendingNewGalleryFile = file;
      const previewUrl = await compressImageFile(file, 1200, 0.82);
      pendingNewGalleryPhoto = previewUrl;
      galleryUploadPreview.src = previewUrl;
      galleryUploadPreviewWrap.classList.remove('hidden');
      showToast('Foto siap diunggah. Klik "Simpan ke Galeri".');
    } catch (err) {
      showToast(err.message || 'Gagal memuat foto.');
    }
  }

  if (galleryFileInput) {
    galleryFileInput.addEventListener('change', (e) => {
      handleGalleryFileSelect(e.target.files?.[0]);
    });
  }

  if (galleryDropzone) {
    ['dragenter', 'dragover'].forEach(evt => {
      galleryDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        galleryDropzone.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach(evt => {
      galleryDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        galleryDropzone.classList.remove('dragover');
      });
    });
    galleryDropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleGalleryFileSelect(file);
    });
  }

  if (addGalleryForm) {
    addGalleryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!pendingNewGalleryFile && !pendingNewGalleryPhoto) {
        showToast('Pilih atau seret foto terlebih dahulu sebelum menyimpan.');
        return;
      }
      const title = document.getElementById('gallery-title-input').value.trim();
      const category = document.getElementById('gallery-category-input').value;
      const caption = document.getElementById('gallery-caption-input').value.trim();

      if (!title) {
        showToast('Mohon isi judul foto.');
        return;
      }

      const submitBtn = addGalleryForm.querySelector('button[type="submit"]');
      const origText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Mengunggah ke Supabase...';
      }

      try {
        const publicUrl = await uploadImageToSupabase(pendingNewGalleryFile || pendingNewGalleryPhoto, 'gallery');

        const newPhoto = {
          id: 'gal-' + Date.now(),
          title,
          category,
          caption,
          image: publicUrl,
          createdAt: Date.now()
        };

        const inserted = await saveSupabaseRecord('__sys_gallery', newPhoto);
        if (inserted) newPhoto._dbId = inserted.id;

        galleryData.unshift(newPhoto);
        saveJSON(STORAGE_KEYS.GALLERY, galleryData);

        pendingNewGalleryFile = null;
        pendingNewGalleryPhoto = null;
        addGalleryForm.reset();
        galleryFileInput.value = '';
        galleryUploadPreviewWrap.classList.add('hidden');
        renderGallery();
        renderAdminGalleryManager();
        renderAdminStats();
        showToast(`Foto "${title}" berhasil diunggah ke Cloud & tampil di semua perangkat!`);
      } catch (err) {
        console.error(err);
        showToast(err.message || 'Gagal menyimpan foto ke Supabase.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origText;
        }
      }
    });
  }

  function renderAdminGalleryManager() {
    if (adminProfilePreview) adminProfilePreview.src = profilePhoto;
    if (!adminGalleryList) return;

    if (galleryData.length === 0) {
      adminGalleryList.innerHTML = '<p class="col-span-full text-sm text-slate-400 text-center py-6">Belum ada foto di galeri.</p>';
      return;
    }

    adminGalleryList.innerHTML = galleryData.map(item => `
      <div class="glass-card rounded-2xl overflow-hidden flex flex-col border border-neon-cyan/20">
        <div class="relative h-36 bg-abyss">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="w-full h-full object-cover" />
          <span class="absolute top-2 left-2 font-mono text-[10px] px-2 py-0.5 rounded-full bg-obsidian/85 text-neon-cyan border border-neon-cyan/40">${escapeHtml(item.category)}</span>
        </div>
        <div class="p-3.5 flex-1 flex flex-col justify-between gap-2">
          <div>
            <h4 class="font-display font-bold text-sm text-white truncate">${escapeHtml(item.title)}</h4>
            <p class="text-xs text-slate-400 line-clamp-2 mt-0.5">${escapeHtml(item.caption || '-')}</p>
          </div>
          <button type="button" data-del-gal="${escapeHtml(item.id)}" class="del-gal-btn w-full py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-400 text-xs font-semibold transition-all">
            Hapus Foto
          </button>
        </div>
      </div>
    `).join('');

    adminGalleryList.querySelectorAll('.del-gal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delGal;
        const targetItem = galleryData.find(g => String(g.id) === String(id));
        openConfirmModal('Hapus Foto Galeri?', 'Foto ini akan dihapus permanen dari server & halaman portofolio.', async () => {
          if (targetItem && targetItem._dbId) {
            try { await deleteSupabaseRecord(targetItem._dbId); } catch (_) {}
          }
          galleryData = galleryData.filter(g => String(g.id) !== String(id));
          saveJSON(STORAGE_KEYS.GALLERY, galleryData);
          renderGallery();
          renderAdminGalleryManager();
          renderAdminStats();
          showToast('Foto berhasil dihapus dari galeri & server.');
        });
      });
    });
  }

  /* ---- KELOLA PROYEK & GANTI GAMBAR COVER PROYEK (UPLOAD KE SUPABASE) ---- */
  if (newProjectFileInput) {
    newProjectFileInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        pendingNewProjectFile = file;
        const compressed = await compressImageFile(file, 1200, 0.82);
        pendingNewProjectCover = compressed;
        newProjectPreview.src = compressed;
        newProjectPreviewWrap.classList.remove('hidden');
      } catch (err) {
        showToast(err.message || 'Gagal memuat cover proyek.');
      }
    });
  }

  if (addProjectForm) {
    addProjectForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('proj-title-input').value.trim();
      const category = document.getElementById('proj-category-input').value;
      const tagsRaw = document.getElementById('proj-tags-input').value.trim();
      const desc = document.getElementById('proj-desc-input').value.trim();

      if (!title || !desc) {
        showToast('Judul dan deskripsi proyek wajib diisi.');
        return;
      }

      const submitBtn = addProjectForm.querySelector('button[type="submit"]');
      const origText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Menyimpan ke Supabase...';
      }

      try {
        let coverUrl = 'images/proyek-awangga-admin.png';
        if (pendingNewProjectFile || pendingNewProjectCover) {
          coverUrl = await uploadImageToSupabase(pendingNewProjectFile || pendingNewProjectCover, 'projects');
        }

        const categoryLabels = {
          mobile: 'Mobile App',
          web: 'Web App',
          uiux: 'UI/UX',
          ai: 'AI / Data'
        };

        const newProject = {
          id: Date.now(),
          title,
          category,
          categoryLabel: categoryLabels[category] || 'Proyek',
          image: coverUrl,
          desc,
          tags: tagsRaw ? tagsRaw.split(',').map(t => t.trim()).filter(Boolean).slice(0, 4) : ['Custom'],
          features: ['Ditambahkan melalui Panel Admin Awangga'],
          challenge: 'Dirancang untuk menyelesaikan kebutuhan pengguna secara efektif.',
          solution: 'Diimplementasikan dengan arsitektur modern dan antarmuka responsif.',
          demo: '#kontak',
          github: 'https://github.com'
        };

        const inserted = await saveSupabaseRecord('__sys_project', newProject);
        if (inserted) newProject._dbId = inserted.id;

        projectsData.unshift(newProject);
        saveJSON(STORAGE_KEYS.PROJECTS, projectsData);

        pendingNewProjectFile = null;
        pendingNewProjectCover = null;
        addProjectForm.reset();
        newProjectFileInput.value = '';
        newProjectPreviewWrap.classList.add('hidden');
        renderProjects();
        renderAdminProjectsManager();
        showToast(`Proyek "${title}" tersimpan di Cloud & langsung muncul di semua HP!`);
      } catch (err) {
        console.error(err);
        showToast(err.message || 'Gagal menyimpan proyek ke Supabase.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origText;
        }
      }
    });
  }

  function renderAdminProjectsManager() {
    if (!adminProjectsList) return;
    adminProjectsList.innerHTML = projectsData.map(p => `
      <div class="glass-card rounded-2xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center gap-4 border border-neon-cyan/20">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" class="w-full sm:w-32 h-24 rounded-xl object-cover border border-neon-cyan/25 shrink-0 bg-abyss" />
        <div class="flex-1 min-w-0">
          <span class="font-mono text-[10px] text-neon-cyan uppercase">${escapeHtml(p.categoryLabel)}</span>
          <h4 class="font-display font-bold text-sm sm:text-base text-white truncate">${escapeHtml(p.title)}</h4>
          <p class="text-xs text-slate-400 line-clamp-2 mt-0.5">${escapeHtml(p.desc)}</p>
        </div>
        <div class="flex sm:flex-col gap-2 w-full sm:w-auto shrink-0">
          <label class="cursor-pointer px-3 py-2 rounded-xl btn-neon-outline text-xs font-mono text-center text-neon-cyan flex-1 sm:flex-none">
            Ganti Foto
            <input type="file" accept="image/*" class="hidden replace-proj-img-input" data-proj-id="${escapeHtml(p.id)}" />
          </label>
          <button type="button" data-del-proj="${escapeHtml(p.id)}" class="del-proj-btn px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-400 text-xs font-semibold flex-1 sm:flex-none">
            Hapus
          </button>
        </div>
      </div>
    `).join('');

    adminProjectsList.querySelectorAll('.replace-proj-img-input').forEach(input => {
      input.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const projId = input.dataset.projId;
        showToast('Mengunggah gambar cover baru ke Supabase...');
        try {
          const publicUrl = await uploadImageToSupabase(file, 'projects');
          const targetProj = projectsData.find(p => String(p.id) === String(projId));
          if (targetProj) {
            targetProj.image = publicUrl;
            if (targetProj._dbId) {
              await saveSupabaseRecord('__sys_project', targetProj, targetProj._dbId);
            } else {
              const inserted = await saveSupabaseRecord('__sys_project', targetProj);
              if (inserted) targetProj._dbId = inserted.id;
            }
          }
          saveJSON(STORAGE_KEYS.PROJECTS, projectsData);
          renderProjects();
          renderAdminProjectsManager();
          showToast('Gambar cover proyek berhasil diperbarui di Cloud!');
        } catch (err) {
          console.error(err);
          showToast(err.message || 'Gagal mengganti cover proyek.');
        }
      });
    });

    adminProjectsList.querySelectorAll('.del-proj-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delProj;
        const targetProj = projectsData.find(p => String(p.id) === String(id));
        openConfirmModal('Hapus Proyek Ini?', 'Proyek akan dihapus permanen dari server & portofolio.', async () => {
          if (targetProj && targetProj._dbId) {
            try { await deleteSupabaseRecord(targetProj._dbId); } catch (_) {}
          }
          projectsData = projectsData.filter(p => String(p.id) !== String(id));
          saveJSON(STORAGE_KEYS.PROJECTS, projectsData);
          renderProjects();
          renderAdminProjectsManager();
          showToast('Proyek berhasil dihapus.');
        });
      });
    });
  }

  if (resetProjectsBtn) {
    resetProjectsBtn.addEventListener('click', () => {
      openConfirmModal('Reset Proyek ke Default?', 'Semua proyek akan dikembalikan ke 7 proyek asli bawaan Awangga di server.', async () => {
        showToast('Mereset proyek di server...');
        for (const p of projectsData) {
          if (p._dbId) {
            try { await deleteSupabaseRecord(p._dbId); } catch (_) {}
          }
        }
        projectsData = JSON.parse(JSON.stringify(defaultProjectsData));
        for (const proj of [...projectsData].reverse()) {
          try {
            const inserted = await saveSupabaseRecord('__sys_project', proj);
            if (inserted) proj._dbId = inserted.id;
          } catch (_) {}
        }
        saveJSON(STORAGE_KEYS.PROJECTS, projectsData);
        renderProjects();
        renderAdminProjectsManager();
        showToast('Daftar proyek berhasil dikembalikan ke bawaan.');
      });
    });
  }

  /* ---- BACKUP & RESTORE JSON ---- */
  if (backupJsonBtn) {
    backupJsonBtn.addEventListener('click', () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        profilePhoto,
        projectsData,
        galleryData,
        messages
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `awangga-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup data berhasil diunduh (.json).');
    });
  }

  if (restoreJsonInput) {
    restoreJsonInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (ev) => {
        try {
          const data = JSON.parse(ev.target.result);
          if (data.profilePhoto) {
            profilePhoto = data.profilePhoto;
            localStorage.setItem(STORAGE_KEYS.PROFILE_PHOTO, profilePhoto);
            await saveSupabaseRecord('__sys_profile', { title: 'Profile Avatar', image: profilePhoto });
          }
          if (Array.isArray(data.projectsData)) {
            projectsData = data.projectsData;
            saveJSON(STORAGE_KEYS.PROJECTS, projectsData);
          }
          if (Array.isArray(data.galleryData)) {
            galleryData = data.galleryData;
            saveJSON(STORAGE_KEYS.GALLERY, galleryData);
          }
          if (Array.isArray(data.messages)) {
            messages = data.messages;
            saveJSON(STORAGE_KEYS.MESSAGES, messages);
          }
          applyProfilePhoto();
          renderProjects();
          renderGallery();
          renderAdminInbox();
          renderAdminGalleryManager();
          renderAdminProjectsManager();
          showToast('Data berhasil dipulihkan dari file backup!');
        } catch (err) {
          showToast('File backup JSON tidak valid.');
        } finally {
          restoreJsonInput.value = '';
        }
      };
      reader.readAsText(file);
    });
  }

  /* ---------------- SECRET ADMIN ACCESS TRIGGERS ---------------- */
  function openBackendFlow() {
    if (isAdminUnlocked) {
      dashboard.classList.remove('hidden');
      dashboard.classList.add('flex');
      document.body.style.overflow = 'hidden';
      renderAdminInbox();
      renderAdminGalleryManager();
      renderAdminProjectsManager();
    } else {
      loginModal.classList.remove('hidden');
      loginModal.classList.add('flex');
      passcodeInput.focus();
    }
  }

  function bindRapidTapTrigger(el) {
    if (!el) return;
    let tapCount = 0;
    let tapTimer = null;
    el.addEventListener('click', (e) => {
      tapCount += 1;
      clearTimeout(tapTimer);
      if (tapCount >= 5) {
        e.preventDefault();
        tapCount = 0;
        openBackendFlow();
        return;
      }
      tapTimer = setTimeout(() => { tapCount = 0; }, 3000);
    });
  }

  bindRapidTapTrigger(secretLogoTrigger);
  bindRapidTapTrigger(secretFooterTrigger);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'b') {
      e.preventDefault();
      openBackendFlow();
    }
    if (e.key === 'Escape') {
      closeProjectModal();
      closeLightbox();
      loginModal.classList.add('hidden');
      loginModal.classList.remove('flex');
    }
  });

  function checkSecretHash() {
    const hash = window.location.hash.toLowerCase();
    if (hash === '#admin' || hash === '#backend') {
      openBackendFlow();
    }
  }
  window.addEventListener('hashchange', checkSecretHash);

  loginModalClose.addEventListener('click', () => {
    loginModal.classList.add('hidden');
    loginModal.classList.remove('flex');
  });

  autofillBtn.addEventListener('click', () => {
    passcodeInput.value = ADMIN_PASSCODE;
    passcodeInput.focus();
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (passcodeInput.value.trim() === ADMIN_PASSCODE) {
      isAdminUnlocked = true;
      passcodeInput.value = '';
      loginModal.classList.add('hidden');
      loginModal.classList.remove('flex');
      dashboard.classList.remove('hidden');
      dashboard.classList.add('flex');
      document.body.style.overflow = 'hidden';
      renderAdminInbox();
      renderAdminGalleryManager();
      renderAdminProjectsManager();
      showToast('Selamat datang di Admin Console (Cloud Sync Aktif)!');
    } else {
      showToast('Passcode salah.');
    }
  });

  backToPortfolioBtn.addEventListener('click', () => {
    dashboard.classList.add('hidden');
    dashboard.classList.remove('flex');
    document.body.style.overflow = '';
  });

  logoutAdminBtn.addEventListener('click', () => {
    isAdminUnlocked = false;
    dashboard.classList.add('hidden');
    dashboard.classList.remove('flex');
    document.body.style.overflow = '';
    showToast('Sesi admin dikunci kembali.');
  });

  simulateMsgBtn.addEventListener('click', simulateIncomingMessage);

  exportCsvBtn.addEventListener('click', () => {
    if (messages.length === 0) {
      showToast('Tidak ada pesan untuk diekspor.');
      return;
    }
    const headers = ['Nama', 'Email', 'Subjek', 'Pesan', 'Status', 'Berbintang', 'Waktu'];
    const rows = messages.map(m => [
      m.name, m.email, m.subject, m.message, m.status, m.starred ? 'Ya' : 'Tidak',
      new Date(m.createdAt || Date.now()).toISOString()
    ].map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `awangga-inbox-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Data pesan berhasil diekspor ke CSV.');
  });

  inboxSearch.addEventListener('input', (e) => { inboxSearchQuery = e.target.value; renderAdminInbox(); });
  inboxSort.addEventListener('change', (e) => { inboxSortOrder = e.target.value; renderAdminInbox(); });
  inboxFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeInboxFilter = btn.dataset.inboxFilter;
      inboxFilterBtns.forEach(b => {
        b.classList.remove('bg-neon-cyan', 'text-obsidian', 'font-bold');
        b.classList.add('glass-card', 'text-slate-300');
      });
      btn.classList.remove('glass-card', 'text-slate-300');
      btn.classList.add('bg-neon-cyan', 'text-obsidian', 'font-bold');
      renderAdminInbox();
    });
  });

  /* ---------------- BOOTSTRAP APPLICATION ---------------- */
  document.getElementById('year').textContent = new Date().getFullYear();
  applyProfilePhoto();
  renderSkills();
  renderProjects();
  renderGallery();
  renderAdminInbox();
  typeLoop();
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  bindTiltCards();
  onScroll();
  checkSecretHash();
  resizeCanvas();
  animateParticles();

  // Sinkronkan data terbaru dari Supabase secara otomatis saat halaman dibuka
  syncFromSupabase();
})();
