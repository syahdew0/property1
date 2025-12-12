<template>
  <header class="fixed inset-x-0 top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-100 shadow-sm">
    <div class="w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-6 flex items-center justify-between gap-3 sm:gap-4">
      <div class="flex items-center gap-2 sm:gap-3 min-w-0">
        <router-link to="/" class="flex items-center gap-2 sm:gap-3 min-w-0">
          <div
            class="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-primary/10 flex items-center justify-center shadow-inner overflow-hidden"
          >
            <img v-if="logo" :src="logo" alt="Logo" class="w-full h-full object-contain" />
            <span v-else class="text-primary font-bold text-lg">SL</span>
          </div>
          <div class="flex flex-col min-w-0">
            <span class="text-base sm:text-lg font-semibold leading-tight text-slate-900 truncate">
              {{ siteTitle }}
            </span>
            <span class="text-[10px] sm:text-xs text-slate-500 leading-none truncate">
              {{ tagline }}
            </span>
          </div>
        </router-link>
      </div>

      <nav class="hidden lg:flex items-center gap-2">
        <div class="flex items-center gap-1">
          <div
            v-for="menu in parentMenus"
            :key="menu.id || menu.title"
            class="relative"
            @mouseenter="handleMouseEnter(menu)"
            @mouseleave="handleMouseLeave"
          >
            <router-link
              v-if="!hasChildren(menu.id)"
              :to="menu.path"
              :target="menu.target || '_self'"
              class="px-3 py-2 rounded-full text-sm font-medium text-slate-700 hover:text-primary transition"
            >
              {{ menu.title }}
            </router-link>
            <button
              v-else
              type="button"
              class="px-3 py-2 rounded-full text-sm font-medium text-slate-700 hover:text-primary transition inline-flex items-center gap-2"
            >
              <span>{{ menu.title }}</span>
              <i class="fa-solid fa-chevron-down text-[10px]"></i>
            </button>
            <div
              v-if="hasChildren(menu.id)"
              class="absolute left-0 mt-2 w-56 rounded-xl bg-white shadow-lg border border-slate-100 py-2"
              :class="{ hidden: activeDropdown !== (menu.id || menu.title) }"
            >
              <router-link
                v-for="child in getChildren(menu.id)"
                :key="child.id || child.title"
                :to="child.path"
                :target="child.target || '_self'"
                class="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition"
              >
                {{ child.title }}
              </router-link>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-2 ml-4">
          <a
            :href="whatsappLink"
            target="_blank"
            rel="noreferrer"
            class="btn-secondary"
          >
            <i class="fa-brands fa-whatsapp mr-2"></i>
            Chat WhatsApp
          </a>
          <router-link to="/contact" class="btn-primary">
            <i class="fa-regular fa-calendar-check mr-2"></i>
            Jadwalkan Kunjungan
          </router-link>
        </div>
      </nav>

      <div class="flex items-center gap-3 lg:hidden">
        <a
          :href="whatsappLink"
          target="_blank"
          rel="noreferrer"
          class="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition"
        >
          <i class="fa-brands fa-whatsapp"></i>
        </a>
        <button
          class="p-2 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
          @click="toggleMenu"
        >
          <i v-if="menuOpen" class="fa-solid fa-xmark"></i>
          <i v-else class="fa-solid fa-bars"></i>
        </button>
      </div>
    </div>

    <div
      class="lg:hidden px-6 pb-6 transition-all duration-300 origin-top"
      :class="menuOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'"
    >
      <div class="bg-white rounded-2xl shadow-lg border border-slate-100 p-4 space-y-2">
        <div
          v-for="menu in parentMenus"
          :key="menu.id || menu.title"
          class="border-b border-slate-100 last:border-none pb-2 last:pb-0"
        >
          <div class="flex items-center justify-between">
            <router-link
              v-if="!hasChildren(menu.id)"
              :to="menu.path"
              :target="menu.target || '_self'"
              class="py-2 text-sm font-semibold text-slate-800"
              @click="closeMenu"
            >
              {{ menu.title }}
            </router-link>
            <button
              v-else
              class="w-full text-left py-2 text-sm font-semibold text-slate-800 flex items-center justify-between"
              @click="toggleMobileSubmenu(menu.id)"
            >
              <span>{{ menu.title }}</span>
              <i
                class="fa-solid fa-chevron-down text-xs transition"
                :class="{ 'rotate-180': mobileOpenSubmenu === menu.id }"
              ></i>
            </button>
          </div>
          <div
            v-if="hasChildren(menu.id)"
            class="pl-3 space-y-2"
            :class="mobileOpenSubmenu === menu.id ? 'block' : 'hidden'"
          >
            <router-link
              v-for="child in getChildren(menu.id)"
              :key="child.id || child.title"
              :to="child.path"
              :target="child.target || '_self'"
              class="block text-sm text-slate-600 py-1"
              @click="closeMenu"
            >
              {{ child.title }}
            </router-link>
          </div>
        </div>
        <div class="pt-2 flex flex-col gap-2">
          <a :href="whatsappLink" target="_blank" rel="noreferrer" class="btn-secondary w-full justify-center">
            <i class="fa-brands fa-whatsapp mr-2"></i>
            Chat WhatsApp
          </a>
          <router-link to="/contact" class="btn-primary w-full justify-center" @click="closeMenu">
            <i class="fa-regular fa-calendar-check mr-2"></i>
            Jadwalkan Kunjungan
          </router-link>
        </div>
      </div>
    </div>
  </header>

  <div class="h-24"></div>
</template>

<script setup>
/* eslint-disable vue/multi-word-component-names */
/* global defineProps */
import { computed, onMounted, ref, watch } from 'vue';
import axios from 'axios';
import API_ENDPOINTS, { API_URL } from '@/config/api';

const props = defineProps({
  settings: {
    type: Object,
    default: () => ({}),
  },
  menuItems: {
    type: Array,
    default: () => [],
  },
});

const logo = ref('');
const menus = ref([]);
const activeDropdown = ref(null);
const mobileOpenSubmenu = ref(null);
const menuOpen = ref(false);

const siteTitle = computed(() => props.settings.site_title || 'Senyaman Living Property');
const tagline = computed(() => props.settings.site_tagline || 'Hunian Nyaman, Investasi Cerdas');
const whatsappLink = computed(() => {
  const number = props.settings.whatsapp || '628123456789';
  return `https://wa.me/${number}`;
});

const joinUrl = (base, path) => {
  if (!path) return base;
  return base.replace(/\/+$/, '') + '/' + String(path).replace(/^\/+/, '');
};

const normalizePath = (item) => ({
  ...item,
  path: item.path || item.link || '/',
  title: item.title || 'Tanpa Judul',
  target: item.open_in_new_tab ? '_blank' : '_self',
});

const sortMenus = (list) =>
  (list || []).sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return (a.id || 0) - (b.id || 0);
  });

const hasChildren = (id) => menus.value.some((m) => m.parent_id === id);
const getChildren = (id) => sortMenus(menus.value.filter((m) => m.parent_id === id));

const parentMenus = computed(() => sortMenus(menus.value.filter((m) => !m.parent_id)));

const handleMouseEnter = (menu) => {
  if (hasChildren(menu.id)) {
    activeDropdown.value = menu.id || menu.title;
  }
};

const handleMouseLeave = () => {
  activeDropdown.value = null;
};

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value;
  if (menuOpen.value) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
    mobileOpenSubmenu.value = null;
  }
};

const closeMenu = () => {
  menuOpen.value = false;
  mobileOpenSubmenu.value = null;
  document.body.style.overflow = '';
};

const toggleMobileSubmenu = (menuId) => {
  mobileOpenSubmenu.value = mobileOpenSubmenu.value === menuId ? null : menuId;
};

const fetchLogo = async () => {
  try {
    const res = await axios.get(API_ENDPOINTS.settingLogo);
    const raw = res?.data?.data || res?.data || {};
    const candidate = raw.logo || raw.icon || raw.value || raw?.data?.logo || raw?.data?.icon || raw?.data?.value;
    logo.value = /^https?:\/\//i.test(candidate) ? candidate : joinUrl(API_URL, candidate);
  } catch (error) {
    console.warn('Failed to fetch logo, fallback to settings', error);
    const fromSettings = props.settings.logo || props.settings.icon || '';
    logo.value = /^https?:\/\//i.test(fromSettings) ? fromSettings : joinUrl(API_URL, fromSettings);
  }
};

const fetchMenus = async () => {
  if (props.menuItems && props.menuItems.length) {
    menus.value = sortMenus(props.menuItems.map(normalizePath));
    return;
  }
  try {
    const groupSlug = window.MENU_GROUP_SLUG || 'main';
    const res = await axios.get(API_ENDPOINTS.menuListByGroup(groupSlug));
    const data = res?.data?.data || res?.data || [];
    menus.value = sortMenus(data.map(normalizePath));
  } catch (error) {
    console.error('Failed to fetch menus', error);
    menus.value = sortMenus(
      [
        { id: 1, title: 'Home', path: '/' },
        { id: 2, title: 'Tentang', path: '#about' },
        { id: 3, title: 'Properti', path: '/#properties' },
        { id: 4, title: 'Layanan', path: '/#services' },
        { id: 5, title: 'Testimoni', path: '/#testimonials' },
        { id: 6, title: 'FAQ', path: '/#faq' },
        { id: 7, title: 'Kontak', path: '/contact' },
      ].map(normalizePath)
    );
  }
};

watch(
  () => props.menuItems,
  (newMenus) => {
    if (newMenus && newMenus.length) {
      menus.value = sortMenus(newMenus.map(normalizePath));
    }
  },
  { deep: true }
);

onMounted(async () => {
  await fetchLogo();
  await fetchMenus();
});
</script>
