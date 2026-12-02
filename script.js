// 1. Toggle Mode Gelap / Terang dengan Penyimpanan Lokal
const themeToggleBtn = document.getElementById("syalma_theme_toggle");
const themeIcon = document.getElementById("syalma_theme_icon");

function applySyalmaTheme(isDark) {
    if (isDark) {
        document.body.classList.add("syalma_dark_mode");
        document.documentElement.setAttribute("data-theme", "dark");
        themeIcon.className = "fa-solid fa-sun";
    } else {
        document.body.classList.remove("syalma_dark_mode");
        document.documentElement.setAttribute("data-theme", "light");
        themeIcon.className = "fa-solid fa-moon";
    }
}

try {
    const savedTheme = localStorage.getItem("syalma_portfolio_theme");
    if (savedTheme === "dark") {
        applySyalmaTheme(true);
    }
} catch (err) {
    // Abaikan jika penyimpanan lokal dibatasi oleh iframe
}

themeToggleBtn.addEventListener("click", () => {
    const willBeDark = !document.body.classList.contains("syalma_dark_mode");
    applySyalmaTheme(willBeDark);
    try {
        localStorage.setItem("syalma_portfolio_theme", willBeDark ? "dark" : "light");
    } catch (err) {}
});

// 2. Efek Mengetik Otomatis Interaktif (Typing Effect)
const syalmaRoles = [
    "Web Junior Developer",
    "Desainer UI/UX Kreatif",
];
const typingRoleEl = document.getElementById("syalma_typing_role");
const roleBadgeEl = document.getElementById("syalma_role_badge");
let roleIndex = 0;
let charIndex = syalmaRoles[0].length;
let isDeleting = true;
let typingTimer = null;

function runSyalmaTyping() {
    const currentText = syalmaRoles[roleIndex];

    if (isDeleting) {
        charIndex--;
        typingRoleEl.textContent = currentText.substring(0, charIndex);
    } else {
        charIndex++;
        typingRoleEl.textContent = currentText.substring(0, charIndex);
    }

    let delay = isDeleting ? 40 : 75;

    if (!isDeleting && charIndex === currentText.length) {
        delay = 1800;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % syalmaRoles.length;
        delay = 350;
    }

    typingTimer = setTimeout(runSyalmaTyping, delay);
}

typingTimer = setTimeout(runSyalmaTyping, 1600);

roleBadgeEl.addEventListener("click", () => {
    clearTimeout(typingTimer);
    roleIndex = (roleIndex + 1) % syalmaRoles.length;
    charIndex = 0;
    isDeleting = false;
    runSyalmaTyping();
});

// 3. Parallax Tilt & Klik Sorot pada Ilustrasi Hero
const heroVisual = document.getElementById("syalma_hero_parallax");
const heroSvgBox = document.getElementById("syalma_hero_svg_box");
let heroGlowActive = false;

if (heroVisual && heroSvgBox) {
    heroVisual.addEventListener("mousemove", (e) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroSvgBox.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
    });

    heroVisual.addEventListener("mouseleave", () => {
        heroSvgBox.style.transform = "rotateY(0deg) rotateX(0deg)";
    });

    heroVisual.addEventListener("click", () => {
        heroGlowActive = !heroGlowActive;
        const svgEl = heroSvgBox.querySelector("svg");
        if (svgEl) {
            svgEl.style.filter = heroGlowActive
                ? "drop-shadow(0 0 26px rgba(16, 185, 129, 0.55))"
                : "drop-shadow(0 18px 30px rgba(13, 148, 136, 0.16))";
        }
    });
}

// 4. Toggle Menu Mobile (Hamburger Button)
const hamburgerBtn = document.getElementById("syalma_hamburger_btn");
const navbarMenu = document.getElementById("syalma_navbar");

hamburgerBtn.addEventListener("click", () => {
    navbarMenu.classList.toggle("syalma_open");
});

document.querySelectorAll(".syalma_nav_link").forEach(link => {
    link.addEventListener("click", () => {
        navbarMenu.classList.remove("syalma_open");
        closeServiceDetailPage();
    });
});

// 5. Navigasi Aktif & Tombol Kembali ke Atas Saat Scroll
const sections = document.querySelectorAll("#syalma_main_content section");
const navLinks = document.querySelectorAll(".syalma_nav_link");
const backTopBtn = document.getElementById("syalma_back_top_btn");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 140;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("syalma_active");
        if (current && link.getAttribute("href").includes(current)) {
            link.classList.add("syalma_active");
        }
    });

    if (window.scrollY > 350) {
        backTopBtn.classList.add("syalma_visible");
    } else {
        backTopBtn.classList.remove("syalma_visible");
    }
});

backTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// 6. Filter Interaktif untuk Keahlian
const skillFilterBtns = document.querySelectorAll("#syalma_skill_filters .syalma_filter_btn");
const skillCards = document.querySelectorAll(".syalma_skill_card");

skillFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        skillFilterBtns.forEach(b => b.classList.remove("syalma_filter_active"));
        btn.classList.add("syalma_filter_active");

        const filter = btn.getAttribute("data-filter");
        skillCards.forEach(card => {
            const cat = card.getAttribute("data-category");
            if (filter === "all" || cat === filter) {
                card.classList.remove("syalma_hidden");
            } else {
                card.classList.add("syalma_hidden");
            }
        });
    });
});

// 7. Filter Interaktif untuk Portofolio
const projectFilterBtns = document.querySelectorAll("#syalma_project_filters .syalma_filter_btn");
const projectCards = document.querySelectorAll(".syalma_project_card");

projectFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        projectFilterBtns.forEach(b => b.classList.remove("syalma_filter_active"));
        btn.classList.add("syalma_filter_active");

        const filter = btn.getAttribute("data-project-filter");
        projectCards.forEach(card => {
            const cat = card.getAttribute("data-project-cat");
            if (filter === "all" || cat === filter) {
                card.classList.remove("syalma_hidden");
            } else {
                card.classList.add("syalma_hidden");
            }
        });
    });
});

// 8. Modal Detail Proyek
function openSyalmaProjectModal(title, desc, features, tools, iconClass) {
    document.getElementById("syalma_modal_title").textContent = title;
    document.getElementById("syalma_modal_desc").textContent = desc;
    document.getElementById("syalma_modal_tools").textContent = tools;
    document.getElementById("syalma_modal_icon").className = `fa-solid ${iconClass}`;

    const featuresList = document.getElementById("syalma_modal_features_list");
    featuresList.innerHTML = "";
    const items = Array.isArray(features) ? features : [features];
    items.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${item}</span>`;
        featuresList.appendChild(li);
    });

    document.getElementById("syalma_project_modal").style.display = "flex";
}

// 9. Halaman Baru Detail Keunggulan Layanan
const syalmaServicesData = {
    responsive: {
        badge: "Layanan 01 • Adaptif Multi-Perangkat",
        title: "Desain Responsif",
        icon: "fa-mobile-screen-button",
        intro: "Setiap website yang dibangun dirancang menggunakan pendekatan Mobile-First dan sistem grid fleksibel. Hal ini memastikan seluruh elemen teks, gambar, tombol, maupun tabel tetap terbaca jelas dan nyaman dioperasikan baik melalui ponsel pintar, tablet, laptop, hingga monitor layar lebar.",
        benefits: [
            "Tata letak otomatis menyesuaikan resolusi layar tanpa tampilan terpotong.",
            "Navigasi ramah sentuhan (touch-friendly) khusus pengguna smartphone.",
            "Pengujian lintas browser modern (Chrome, Firefox, Safari, Edge).",
            "Peningkatan kenyamanan pengunjung sehingga menurunkan tingkat pentalan (bounce rate)."
        ],
        process: "Dimulai dari pemetaan breakpoint ukuran layar, pembuatan wireframe adaptif, hingga pengujian tampilan langsung pada berbagai simulasi perangkat mobile dan desktop.",
        tools: ["HTML5", "CSS3 Grid & Flexbox", "Bootstrap 5", "Media Queries"],
        duration: "3 – 5 Hari Kerja"
    },
    cleancode: {
        badge: "Layanan 02 • Standar Pengembangan Modern",
        title: "Kode Bersih & Terstruktur",
        icon: "fa-code",
        intro: "Kualitas sebuah website tidak hanya dinilai dari tampilannya, tetapi juga dari kerapian struktur kode di baliknya. Saya menerapkan penamaan kelas yang konsisten, struktur HTML semantik, serta pemisahan logika yang jelas agar website mudah dikembangkan di masa depan.",
        benefits: [
            "Struktur tag HTML semantik yang ramah mesin pencari (SEO-friendly).",
            "Penamaan variabel dan kelas CSS yang terorganisir serta mudah dibaca.",
            "Dokumentasi komentar pada bagian kode penting untuk memudahkan kolaborasi tim.",
            "Minim bug dan mudah dilakukan penambahan fitur baru kapan saja."
        ],
        process: "Penyusunan arsitektur file yang rapi, penulisan kode modular, validasi sintaks, dan peninjauan ulang performa kode sebelum dipublikasikan.",
        tools: ["Semantic HTML5", "Modular CSS", "Vanilla JavaScript", "Git & GitHub"],
        duration: "4 – 7 Hari Kerja"
    },
    uiux: {
        badge: "Layanan 03 • Pengalaman Pengguna Optimal",
        title: "Desain UI/UX Kreatif",
        icon: "fa-wand-magic-sparkles",
        intro: "Menggabungkan estetika visual dengan kemudahan alur penggunaan. Setiap pemilihan palet warna, tipografi, jarak antar elemen, dan interaksi mikro dirancang agar pengunjung langsung memahami informasi utama website Anda.",
        benefits: [
            "Hierarki visual yang jelas untuk menonjolkan pesan dan tombol ajakan utama.",
            "Kombinasi warna harmonis lengkap dengan dukungan mode terang dan gelap.",
            "Alur navigasi intuitif sehingga pengguna tidak bingung mencari informasi.",
            "Animasi transisi halus yang memberikan kesan modern dan profesional."
        ],
        process: "Riset kebutuhan pengguna, penyusunan wireframe tata letak, pembuatan prototipe interaktif di Figma, hingga implementasi presisi ke dalam kode web.",
        tools: ["Figma", "Sistem Desain", "Tipografi Modern", "CSS Animations"],
        duration: "3 – 6 Hari Kerja"
    },
    performance: {
        badge: "Layanan 04 • Kecepatan & Efisiensi",
        title: "Optimasi Kecepatan Web",
        icon: "fa-gauge-high",
        intro: "Kecepatan akses merupakan faktor krusial bagi kepuasan pengunjung website. Saya mengoptimalkan ukuran aset visual, penggunaan ikon vektor SVG, serta efisiensi eksekusi script agar halaman terbuka ringan dan responsif.",
        benefits: [
            "Penggunaan grafik vektor SVG yang tajam namun berukuran sangat ringan.",
            "Pemuatan aset terstruktur untuk mengurangi waktu tunggu awal halaman.",
            "Interaksi halaman tanpa reload berlebihan menggunakan JavaScript efisien.",
            "Performa stabil bahkan pada koneksi internet seluler."
        ],
        process: "Audit ukuran aset halaman, optimasi gambar dan ikon SVG, pembersihan kode yang tidak terpakai, serta uji kecepatan muat halaman.",
        tools: ["SVG Optimization", "Asset Compression", "Clean DOM", "Lighthouse Audit"],
        duration: "2 – 4 Hari Kerja"
    },
    webapp: {
        badge: "Layanan 05 • Solusi Digital & Sistem Informasi",
        title: "Aplikasi Web Dinamis",
        icon: "fa-database",
        intro: "Membantu pelaku UMKM, organisasi, maupun kebutuhan akademik dalam membangun aplikasi berbasis web yang terhubung dengan basis data untuk mengelola transaksi, katalog produk, maupun pencatatan laporan secara terkomputerisasi.",
        benefits: [
            "Pengelolaan data terpusat (Tambah, Ubah, Hapus, dan Cari data secara cepat).",
            "Perhitungan otomatis untuk transaksi layanan atau rekapitulasi laporan.",
            "Halaman dashboard admin yang mudah dioperasikan oleh pengguna awam.",
            "Validasi formulir input untuk mencegah kesalahan pencatatan data."
        ],
        process: "Analisis kebutuhan alur sistem, perancangan struktur tabel basis data, pengembangan antarmuka dan logika backend, serta uji coba fungsionalitas.",
        tools: ["PHP", "MySQL", "JavaScript", "Bootstrap 5"],
        duration: "7 – 14 Hari Kerja"
    },
    branding: {
        badge: "Layanan 06 • Visual Kreatif & Prototipe",
        title: "Identitas Visual & Prototipe",
        icon: "fa-palette",
        intro: "Sebelum masuk ke tahap pengodean penuh, Anda dapat melihat gambaran utuh website melalui prototipe interaktif beserta aset pendukung visual seperti banner, ikon kustom, dan panduan gaya warna merek.",
        benefits: [
            "Gambaran visual nyata sebelum proses pengembangan kode dimulai.",
            "Pembuatan aset grafis pendukung dan ilustrasi kustom sesuai tema.",
            "Konsistensi identitas visual di seluruh halaman website.",
            "Mudah direvisi dan didiskusikan bersama tim maupun pemangku kepentingan."
        ],
        process: "Diskusi konsep dan referensi visual, eksplorasi moodboard warna, penyusunan prototipe interaktif, serta finalisasi aset grafis.",
        tools: ["Figma", "Canva", "SVG Illustration", "Panduan Gaya Warna"],
        duration: "2 – 5 Hari Kerja"
    }
};

function openServiceDetailPage(serviceKey) {
    const data = syalmaServicesData[serviceKey];
    if (!data) return;

    document.getElementById("syalma_srv_badge").textContent = data.badge;
    document.getElementById("syalma_srv_title").textContent = data.title;
    document.getElementById("syalma_srv_icon").className = `fa-solid ${data.icon}`;
    document.getElementById("syalma_srv_intro").textContent = data.intro;
    document.getElementById("syalma_srv_process").textContent = data.process;
    document.getElementById("syalma_srv_duration").textContent = data.duration;

    const benefitsList = document.getElementById("syalma_srv_benefits");
    benefitsList.innerHTML = "";
    data.benefits.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${item}</span>`;
        benefitsList.appendChild(li);
    });

    const toolsContainer = document.getElementById("syalma_srv_tools");
    toolsContainer.innerHTML = "";
    data.tools.forEach(tool => {
        const span = document.createElement("span");
        span.className = "syalma_tag_pill";
        span.textContent = tool;
        toolsContainer.appendChild(span);
    });

    document.getElementById("syalma_main_content").style.display = "none";
    document.getElementById("syalma_service_detail_page").style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeServiceDetailPage() {
    const detailPage = document.getElementById("syalma_service_detail_page");
    const mainContent = document.getElementById("syalma_main_content");
    if (detailPage && mainContent) {
        detailPage.style.display = "none";
        mainContent.style.display = "block";
    }
}

// 10. Modal Kontak & Notifikasi Toast
function openSyalmaContactModal() {
    document.getElementById("syalma_contact_modal").style.display = "flex";
}

function closeSyalmaModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}

window.addEventListener("click", (e) => {
    if (e.target.classList.contains("syalma_modal_overlay")) {
        e.target.style.display = "none";
    }
});

function handleSyalmaMessage(e) {
    e.preventDefault();
    const senderName = document.getElementById("syalma_sender_name").value;
    closeSyalmaModal("syalma_contact_modal");
    document.getElementById("syalma_contact_form").reset();

    const toast = document.getElementById("syalma_toast");
    document.getElementById("syalma_toast_text").textContent = `Terima kasih ${senderName}, pesanmu terkirim ke Syalma!`;
    toast.classList.add("syalma_toast_show");

    setTimeout(() => {
        toast.classList.remove("syalma_toast_show");
    }, 3500);
}