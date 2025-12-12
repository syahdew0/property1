<template>
  <main class="bg-white text-slate-900">
    <section ref="sectionHero" id="home" data-animation="fade-up">
      <HeroSection :data="sections.hero" />
    </section>
    <section ref="sectionAbout" id="about" data-animation="fade-up">
      <AboutSection :data="sections.about" />
    </section>
    <section ref="sectionPropertyList" id="properties" data-animation="fade-up">
      <PropertyListSection :data="sections.propertyList" />
    </section>
    <section ref="sectionFeatured" id="featured" data-animation="fade-up">
      <FeaturedPropertiesSection :data="sections.featured" />
    </section>
    <section ref="sectionServices" id="services" data-animation="fade-up">
      <ServicesSection :data="sections.services" />
    </section>
    <section ref="sectionTestimonials" id="testimonials" data-animation="fade-up">
      <TestimonialsSection :data="sections.testimonials" />
    </section>
    <section ref="sectionFaq" id="faq" data-animation="fade-up">
      <FAQSection :data="sections.faq" />
    </section>
    <section ref="sectionContact" id="contact" data-animation="fade-up">
      <ContactSection :data="sections.contact" />
    </section>
  </main>
</template>

<script setup>
import { onMounted, onUnmounted, ref, nextTick, watch } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';
import { useRoute } from 'vue-router';
import HeroSection from '@/components/sections/HeroSection.vue';
import AboutSection from '@/components/sections/AboutSection.vue';
import PropertyListSection from '@/components/sections/PropertyListSection.vue';
import FeaturedPropertiesSection from '@/components/sections/FeaturedPropertiesSection.vue';
import ServicesSection from '@/components/sections/ServicesSection.vue';
import TestimonialsSection from '@/components/sections/TestimonialsSection.vue';
import FAQSection from '@/components/sections/FAQSection.vue';
import ContactSection from '@/components/sections/ContactSection.vue';

/* global defineProps */
defineProps({
  settings: {
    type: Object,
    default: () => ({}),
  },
  menuItems: {
    type: Array,
    default: () => [],
  },
});

const defaultData = {
  propertyList: [
    {
      id: 1,
      title: 'Apartemen Sudirman Suites',
      description: 'Unit 2BR full furnished dengan akses MRT dan pusat bisnis.',
      price: 'Rp 2,1 M',
      location: 'Sudirman, Jakarta',
      type: 'Apartemen',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80',
      link: '#contact',
    },
    {
      id: 2,
      title: 'Rumah Taman Surya',
      description: 'Rumah hook 2 lantai dengan taman luas dan carport 2 mobil.',
      price: 'Rp 1,4 M',
      location: 'Bekasi, Jawa Barat',
      type: 'Rumah',
      image: 'https://images.unsplash.com/photo-1600585154340-0ef3c08f05c7?auto=format&fit=crop&w=900&q=80',
      link: '#contact',
    },
    {
      id: 3,
      title: 'Cluster Emerald',
      description: 'Rumah baru minimalis dekat sekolah dan tol utama.',
      price: 'Rp 950 Jt',
      location: 'BSD, Tangerang',
      type: 'Rumah',
      image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80',
      link: '#contact',
    },
  ],
  featured: [
    {
      id: 1,
      title: 'Apartemen Pacific Place',
      description: 'Lokasi prima, okupansi sewa tinggi, cocok untuk investor.',
      price: 'Rp 3,2 M',
      location: 'SCBD, Jakarta',
      yield: 'Yield ~8%/thn',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
      link: '#contact',
    },
    {
      id: 2,
      title: 'Soho Creative Hub',
      description: 'Unit dua lantai untuk usaha & tinggal, akses tol & KRL.',
      price: 'Rp 1,9 M',
      location: 'Alam Sutera',
      yield: 'Yield ~9%/thn',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1100&q=80',
      link: '#contact',
    },
    {
      id: 3,
      title: 'Villa Ubud Serenity',
      description: 'Villa resort dengan occupancy tinggi, cocok short stay.',
      price: 'Rp 4,5 M',
      location: 'Ubud, Bali',
      yield: 'Yield ~11%/thn',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1150&q=80',
      link: '#contact',
    },
  ],
  services: [
    {
      title: 'Konsultasi pembelian properti',
      description: 'Tim expert membantu memilih properti sesuai budget & tujuan investasi.',
      icon: 'fa-solid fa-handshake',
    },
    {
      title: 'Bantuan KPR & pembiayaan',
      description: 'Simulasi KPR, pre-approval, hingga pendampingan dokumen.',
      icon: 'fa-solid fa-file-signature',
    },
    {
      title: 'Manajemen sewa & listing',
      description: 'Maksimalkan okupansi sewa dengan promosi listing terkurasi.',
      icon: 'fa-solid fa-key',
    },
  ],
  testimonials: [
    {
      name: 'Nadia, Profesional',
      role: 'Pembeli Apartemen',
      quote: 'Proses cari apartemen jadi jauh lebih mudah. Tim Senyaman responsif dan transparan.',
    },
    {
      name: 'Reza, Investor',
      role: 'Pembeli Rumah Sewa',
      quote: 'Dibantu pilih rumah dengan yield sewa bagus. Semua data disiapkan lengkap.',
    },
    {
      name: 'Sari, Founder',
      role: 'Pemilik Properti',
      quote: 'Listing saya cepat laku karena difoto profesional dan dipromosikan ke jaringan mereka.',
    },
  ],
  faq: [
    {
      question: 'Apakah bisa dibantu pengajuan KPR?',
      answer: 'Ya, tim kami siap membantu simulasi hingga pengajuan KPR dengan bank rekanan.',
    },
    {
      question: 'Apakah semua listing sudah diverifikasi?',
      answer: 'Kami melakukan kurasi dan verifikasi dokumen agar Anda mendapatkan listing terpercaya.',
    },
    {
      question: 'Bisakah menjadwalkan viewing online?',
      answer: 'Bisa, kami menyediakan opsi viewing onsite maupun virtual sesuai kebutuhan Anda.',
    },
  ],
};

const sections = ref({
  hero: {
    title: 'Temukan Hunian Idamanmu dengan Mudah',
    subtitle: 'Jelajahi ribuan listing apartemen dan rumah di lokasi terbaik.',
    primaryCta: 'Lihat Daftar Properti',
    primaryLink: '#properties',
    secondaryCta: 'Konsultasi Gratis',
    secondaryLink: '#contact',
    highlight: 'Listing terverifikasi dengan potensi investasi tinggi.',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80',
  },
  about: {
    title: 'Tentang Senyaman Living Property',
    paragraph:
      'Kami adalah platform listing properti yang membantu Anda menemukan hunian dan investasi terbaik dengan kurasi listing terpercaya, riset lokasi, hingga dukungan pembiayaan yang transparan.',
    image:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
  },
  propertyList: {
    title: 'Daftar Properti Terbaru',
    subtitle: 'Pilihan rumah dan apartemen yang siap huni dan investasi.',
    highlight: 'Bisa filter berdasarkan lokasi, harga, dan tipe hunian.',
    items: defaultData.propertyList,
  },
  featured: {
    title: 'Properti Rekomendasi',
    subtitle: 'Pilihan spesial dengan nilai investasi tinggi.',
    items: defaultData.featured,
  },
  services: {
    title: 'Layanan Kami',
    subtitle: 'Pendampingan menyeluruh dari pencarian hingga transaksi tuntas.',
    items: defaultData.services,
  },
  testimonials: {
    title: 'Kata Mereka',
    items: defaultData.testimonials,
  },
  faq: {
    title: 'Pertanyaan yang Sering Diajukan',
    items: defaultData.faq,
  },
  contact: {
    title: 'Hubungi Kami',
    subtitle: 'Konsultasi gratis untuk bantu cari hunian terbaik.',
    whatsapp: '628123456789',
    propertyOptions: defaultData.propertyList.map((item) => item.title),
  },
});

const PageManagementData = ref({});
const isReady = ref(false);
const route = useRoute();

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;
const sectionHero = ref(null);
const sectionAbout = ref(null);
const sectionPropertyList = ref(null);
const sectionFeatured = ref(null);
const sectionServices = ref(null);
const sectionTestimonials = ref(null);
const sectionFaq = ref(null);
const sectionContact = ref(null);

let observer = null;

const getActiveSections = () => [
  sectionHero.value,
  sectionAbout.value,
  sectionPropertyList.value,
  sectionFeatured.value,
  sectionServices.value,
  sectionTestimonials.value,
  sectionFaq.value,
  sectionContact.value,
].filter(Boolean);

const mapSections = (data) => {
  if (!data) return;
  const sectionsData = Array.isArray(data?.sections)
    ? data.sections
    : Array.isArray(data)
      ? data
      : typeof data === 'object'
        ? Object.values(data)
        : [];

  sectionsData.forEach((section) => {
    const key = section.slug || section.key || section.type;
    const content = section.content || section.data || section;
    if (key === 'hero') sections.value.hero = { ...sections.value.hero, ...content };
    if (key === 'about') sections.value.about = { ...sections.value.about, ...content };
    if (key === 'propertyList') sections.value.propertyList = { ...sections.value.propertyList, ...content };
    if (key === 'featured') sections.value.featured = { ...sections.value.featured, ...content };
    if (key === 'services') sections.value.services = { ...sections.value.services, ...content };
    if (key === 'testimonials') sections.value.testimonials = { ...sections.value.testimonials, ...content };
    if (key === 'faq') sections.value.faq = { ...sections.value.faq, ...content };
    if (key === 'contact') sections.value.contact = { ...sections.value.contact, ...content };
  });
};

const setupIntersectionObserver = () => {
  if (observer) {
    observer.disconnect();
  }

  const options = {
    root: null,
    rootMargin: '100px',
    threshold: 0.05,
  };

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const animation = entry.target.getAttribute('data-animation');
        const sectionId = entry.target.id || 'unknown';

        console.log(`🎬 Animating section: ${sectionId} with ${animation}`);

        if (animation) {
          entry.target.style.opacity = '0';
          void entry.target.offsetWidth;
          entry.target.classList.add(`animate-${animation}`);

          setTimeout(() => {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
          }, 1100);
        }
      }
    });
  }, options);

  getActiveSections().forEach((section) => {
    section.style.opacity = '0';
    observer.observe(section);
  });
};

const handleScrollTarget = () => {
  const target = localStorage.getItem('scrollTarget');
  if (!target) return;

  const scrollToTarget = () => {
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      localStorage.removeItem('scrollTarget');
      return true;
    }
    return false;
  };

  if (!scrollToTarget()) {
    setTimeout(scrollToTarget, 300);
  }
};

const getLocalData = (key) => {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`Gagal parse data lokal untuk ${key}:`, error);
    return null;
  }
};

const setLocalData = (key, data) => {
  if (typeof window === 'undefined' || !data) return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.warn(`Gagal simpan data untuk ${key}:`, error);
  }
};

const fetchPageData = async (pageName) => {
  try {
    const res = await axios.get(`${API_ENDPOINTS.customPages}?isFrontend=true&page=${pageName}`);
    return res.data?.data || {};
  } catch (err) {
    console.error(`Gagal fetch data halaman ${pageName}:`, err.response?.data || err.message);
    return null;
  }
};

const loadHomeData = async () => {
  const localData = getLocalData(HOME_STORAGE_KEY);
  if (localData) {
    PageManagementData.value = localData;
    mapSections(localData);
  }

  const remoteData = await fetchPageData(HOME_PAGE);
  if (remoteData) {
    PageManagementData.value = remoteData;
    mapSections(remoteData);
    setLocalData(HOME_STORAGE_KEY, remoteData);
  }
};

const initializeData = async () => {
  await loadHomeData();
  isReady.value = true;
  await nextTick();
  setupIntersectionObserver();
  handleScrollTarget();
};

onMounted(async () => {
  await initializeData();
  console.log('📦 DATA PageManagementData:', PageManagementData.value);
});

watch(
  () => route.name,
  async () => {
    await nextTick();
    setupIntersectionObserver();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
);

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
  }
});
</script>
