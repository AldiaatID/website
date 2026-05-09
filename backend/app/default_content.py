"""Default portfolio content used when the database is empty."""

from __future__ import annotations

from typing import Any


DEFAULT_CONTENT: dict[str, Any] = {
    "profile": {
        "name": "Aldia",
        "initials": "AL",
        "title": "Frontend Developer",
        "tagline_prefix": "Frontend Developer yang membuat",
        "tagline_highlight": "pengalaman web modern",
        "intro": "Saya menggabungkan desain yang rapi dengan kode yang efisien untuk membangun website cepat, indah, dan ramah pengguna. Fokus saya pada detail, performa, dan pengalaman.",
        "available_label": "TERSEDIA UNTUK PROYEK BARU",
        "available": True,
        "location": "Indonesia",
        "email": "aldia@digibeast.my",
        "website": "aldia.dev",
        "cta_primary_label": "Lihat Proyek",
        "cta_secondary_label": "Unduh CV",
        "cta_secondary_url": "#",
    },
    "stats": [
        {"value": "3+", "label": "Tahun Pengalaman"},
        {"value": "40+", "label": "Proyek Selesai"},
        {"value": "25+", "label": "Klien Puas"},
        {"value": "15+", "label": "Sertifikasi"},
    ],
    "about": {
        "eyebrow": "TENTANG SAYA",
        "heading": "Membuat ide menjadi nyata di layar.",
        "paragraphs": [
            "Saya adalah seorang Frontend Developer berbasis di Indonesia dengan passion pada antarmuka yang bersih dan interaksi yang bermakna. Saya percaya website yang hebat lahir dari kombinasi desain yang cermat, kode yang rapi, dan empati terhadap pengguna.",
            "Selama 3 tahun terakhir saya membantu tim dan klien membangun produk digital, dari landing page sederhana hingga aplikasi web kompleks. Saya selalu antusias mengikuti perkembangan teknologi terbaru dan berbagi pengetahuan.",
        ],
    },
    "services": [
        {
            "title": "Pengembangan Web",
            "description": "Membangun website modern, cepat, dan SEO-friendly dengan teknologi terkini.",
            "icon": "Globe",
        },
        {
            "title": "Single Page Apps",
            "description": "Aplikasi web interaktif dengan React, Next.js, dan state management yang rapi.",
            "icon": "Layers",
        },
        {
            "title": "UI Engineering",
            "description": "Menerjemahkan desain Figma menjadi kode yang pixel-perfect dan accessible.",
            "icon": "Code2",
        },
        {
            "title": "Performance Tuning",
            "description": "Mengoptimalkan website agar memuat instan dan ramah Core Web Vitals.",
            "icon": "Cpu",
        },
    ],
    "skills_eyebrow": "KEAHLIAN",
    "skills_heading": "Stack & tools yang saya kuasai.",
    "skills": [
        {
            "name": "React & Next.js",
            "description": "Membangun antarmuka modern dengan komponen reusable dan SSR.",
            "icon": "Atom",
            "color": "from-cyan-400 to-blue-500",
        },
        {
            "name": "TypeScript",
            "description": "Kode yang aman, terprediksi, dan mudah dirawat dalam skala besar.",
            "icon": "Braces",
            "color": "from-blue-400 to-indigo-500",
        },
        {
            "name": "Tailwind CSS",
            "description": "Styling cepat dengan utility-first dan sistem desain konsisten.",
            "icon": "Palette",
            "color": "from-fuchsia-400 to-pink-500",
        },
        {
            "name": "UI/UX Design",
            "description": "Mendesain interaksi yang intuitif menggunakan Figma dan prinsip UX.",
            "icon": "Figma",
            "color": "from-purple-400 to-fuchsia-500",
        },
        {
            "name": "Animation & Motion",
            "description": "Animasi halus dengan Framer Motion dan CSS untuk pengalaman hidup.",
            "icon": "Wand2",
            "color": "from-emerald-400 to-cyan-500",
        },
        {
            "name": "Performance",
            "description": "Optimasi Core Web Vitals, lazy loading, dan code splitting.",
            "icon": "Zap",
            "color": "from-amber-400 to-orange-500",
        },
        {
            "name": "Component Architecture",
            "description": "Design system modular dengan pattern yang scalable.",
            "icon": "Boxes",
            "color": "from-rose-400 to-red-500",
        },
        {
            "name": "Responsive Design",
            "description": "Tampilan sempurna di semua perangkat dari mobile hingga desktop.",
            "icon": "MonitorSmartphone",
            "color": "from-teal-400 to-emerald-500",
        },
    ],
    "projects_eyebrow": "PROYEK PILIHAN",
    "projects_heading": "Beberapa pekerjaan terbaru.",
    "projects": [
        {
            "title": "NebulaCommerce",
            "description": "Platform e-commerce modern dengan animasi smooth, dark mode, dan checkout flow yang dioptimalkan untuk konversi tinggi.",
            "image": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
            "tags": ["Next.js", "TypeScript", "Tailwind", "Stripe"],
            "link": "#",
        },
        {
            "title": "Aurora Dashboard",
            "description": "Admin dashboard dengan visualisasi data real-time, drag & drop widget, dan tema neon yang elegan.",
            "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
            "tags": ["React", "Recharts", "Zustand", "Vite"],
            "link": "#",
        },
        {
            "title": "Lumiere Landing",
            "description": "Landing page SaaS dengan parallax scroll, motion design, dan skor Lighthouse 100 di seluruh metrik.",
            "image": "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",
            "tags": ["Astro", "Framer Motion", "GSAP"],
            "link": "#",
        },
        {
            "title": "Pulse Music App",
            "description": "Aplikasi streaming musik dengan player custom, visualizer audio, dan playlist kolaboratif.",
            "image": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
            "tags": ["React Native", "Expo", "TanStack Query"],
            "link": "#",
        },
    ],
    "contact": {
        "eyebrow": "MARI BERKOLABORASI",
        "heading": "Punya proyek menarik? Ayo bicara.",
        "body": "Saya terbuka untuk peluang freelance, kerja sama jangka panjang, atau sekadar ngobrol soal frontend.",
        "primary_label": "Kirim Email",
        "secondary_label": "Chat di WhatsApp",
        "whatsapp_url": "#",
    },
    "social": [
        {"platform": "github", "url": "#"},
        {"platform": "linkedin", "url": "#"},
        {"platform": "twitter", "url": "#"},
        {"platform": "instagram", "url": "#"},
    ],
    "footer_note": "Dibuat dengan React, TypeScript, dan Tailwind.",
}
