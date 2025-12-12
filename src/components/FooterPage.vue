<template>
  <footer class="relative bg-slate-900 text-white mt-12 overflow-hidden">
    <div class="absolute -left-10 top-0 w-64 h-64 bg-primary/30 blur-3xl rounded-full"></div>
    <div class="absolute right-0 -bottom-10 w-72 h-72 bg-secondary/20 blur-3xl rounded-full"></div>
    <div class="section-container relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10 py-16">
      <div class="space-y-4">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
            <img v-if="logo" :src="logo" alt="Logo" class="w-full h-full object-contain" />
            <span v-else class="font-bold text-lg">SL</span>
          </div>
          <div>
            <h3 class="text-xl font-semibold">{{ brandName }}</h3>
            <p class="text-sm text-slate-300">Hunian Nyaman, Investasi Cerdas</p>
          </div>
        </div>
        <p class="text-sm text-slate-300">
          Senyaman Living Property membantu Anda menemukan hunian idaman dan investasi terbaik dengan kurasi listing berkualitas, pendampingan KPR, hingga layanan viewing terjadwal.
        </p>
        <div class="flex items-center gap-3">
          <a :href="whatsappLink" target="_blank" rel="noreferrer" class="btn-secondary">
            <i class="fa-brands fa-whatsapp mr-2"></i>
            Chat WhatsApp
          </a>
          <router-link to="/contact" class="btn-primary">Konsultasi Gratis</router-link>
        </div>
      </div>

      <div>
        <h4 class="text-lg font-semibold mb-4">Navigasi</h4>
        <ul class="space-y-3 text-sm text-slate-200">
          <li v-for="item in footerMenus" :key="item.title">
            <a
              :href="item.path"
              :target="item.target || '_self'"
              class="hover:text-secondary transition inline-flex items-center gap-2"
            >
              <i class="fa-solid fa-arrow-right text-[10px]"></i>
              {{ item.title }}
            </a>
          </li>
        </ul>
      </div>

      <div class="space-y-4">
        <h4 class="text-lg font-semibold">Hubungi Kami</h4>
        <p class="text-sm text-slate-200 leading-relaxed">
          Kantor: Jl. Senyaman No. 8, Jakarta Selatan<br />
          Email: <a href="mailto:hello@senyamanliving.id" class="text-secondary">hello@senyamanliving.id</a><br />
          Telepon: <a href="tel:+62123456789" class="text-secondary">+62 812-3456-789</a>
        </p>
        <div class="flex items-center gap-3">
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer" class="p-2 rounded-full bg-white/10 hover:bg-white/20 transition">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer" class="p-2 rounded-full bg-white/10 hover:bg-white/20 transition">
            <i class="fa-brands fa-facebook-f"></i>
          </a>
          <a :href="whatsappLink" target="_blank" rel="noreferrer" class="p-2 rounded-full bg-white/10 hover:bg-white/20 transition">
            <i class="fa-brands fa-whatsapp"></i>
          </a>
        </div>
        <div class="mt-2">
          <p class="text-xs text-slate-400">Jam operasional: Senin - Sabtu, 09.00 - 18.00 WIB</p>
        </div>
      </div>
    </div>
    <div class="border-t border-white/10 py-4">
      <div class="section-container flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <span>© {{ new Date().getFullYear() }} Senyaman Living Property. All rights reserved.</span>
        <div class="flex items-center gap-3">
          <a href="#privacy" class="hover:text-secondary transition">Kebijakan Privasi</a>
          <a href="#terms" class="hover:text-secondary transition">Syarat & Ketentuan</a>
          <a href="/contact" class="hover:text-secondary transition">Hubungi Kami</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import axios from 'axios';
import API_ENDPOINTS, { API_URL } from '@/config/api';

/* global defineProps */
const props = defineProps({
  settings: {
    type: Object,
    default: () => ({}),
  },
});

const logo = ref('');
const footerMenus = ref([]);
const brandName = computed(() => props.settings?.site_title || 'Senyaman Living Property');
const whatsappLink = computed(() => `https://wa.me/${props.settings?.whatsapp || '628123456789'}`);

const getImage = (path) => {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  return `${(API_URL || '').replace(/\/+$/, '')}/${String(path).replace(/^\/+/, '')}`;
};

const fetchFooterMenu = async () => {
  try {
    const res = await axios.get(API_ENDPOINTS.FOOTER_MENU);
    const data = res?.data?.data || res?.data || [];
    footerMenus.value = data.map((item) => ({
      ...item,
      title: item.title || 'Tanpa Judul',
      path: item.path || item.link || '/',
      target: item.open_in_new_tab ? '_blank' : '_self',
    }));
  } catch (error) {
    console.warn('Failed to fetch footer menu, fallback to defaults', error);
    footerMenus.value = [
      { title: 'Kebijakan Privasi', path: '#privacy' },
      { title: 'Syarat & Ketentuan', path: '#terms' },
      { title: 'Hubungi Kami', path: '/contact' },
    ];
  }
};

const fetchLogo = async () => {
  try {
    const res = await axios.get(API_ENDPOINTS.settingLogo);
    const raw = res?.data?.data || res?.data || {};
    const candidate = raw.logo || raw.icon || raw.value || raw?.data?.logo || raw?.data?.icon || raw?.data?.value;
    logo.value = getImage(candidate);
  } catch (error) {
    logo.value = getImage(props.settings?.logo || props.settings?.icon);
  }
};

onMounted(async () => {
  await fetchFooterMenu();
  await fetchLogo();
});
</script>
