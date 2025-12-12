<template>
  <div class="min-h-screen flex flex-col bg-white text-slate-900 w-full">
    <Navbar :settings="settings" :menuItems="menuItems" />
    <div class="flex-1 overflow-y-auto w-full min-w-0">
      <router-view v-slot="{ Component }">
        <component :is="Component" :settings="settings" :menuItems="menuItems" />
      </router-view>
    </div>
    <FooterPage :settings="settings" />
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue';
import axios from 'axios';
import Navbar from '@/components/NavbarApp.vue';
import FooterPage from '@/components/FooterPage.vue';
import API_ENDPOINTS from '@/config/api';

const settings = ref({});
const menuItems = ref([]);
const isLoggedIn = ref(false);
const menuGroupSlug = computed(() => (isLoggedIn.value ? 'after-login' : 'main'));

const loadSettings = () => {
  try {
    const cached = localStorage.getItem('siteInfo');
    if (cached) {
      settings.value = JSON.parse(cached);
    }
  } catch (error) {
    console.error('Failed to load settings from cache', error);
  }
};

const fetchMenu = async () => {
  try {
    const groupSlug = window.MENU_GROUP_SLUG || menuGroupSlug.value || 'compro5';
    const res = await axios.get(API_ENDPOINTS.menuListByGroup(groupSlug));
    const list = res?.data?.data || res?.data || [];
    menuItems.value = list.map((item) => ({
      ...item,
      path: item.path || item.link || '/',
      title: item.title || 'Tanpa Judul',
      target: item.open_in_new_tab ? '_blank' : '_self',
    }));
  } catch (error) {
    console.error('Failed to fetch menu list', error);
    menuItems.value = [
      { id: 1, title: 'Home', path: '/' },
      { id: 2, title: 'Tentang', path: '/#about' },
      { id: 3, title: 'Properti', path: '/#properties' },
      { id: 4, title: 'Layanan', path: '/#services' },
      { id: 5, title: 'Testimoni', path: '/#testimonials' },
      { id: 6, title: 'FAQ', path: '/#faq' },
      { id: 7, title: 'Kontak', path: '/contact' },
    ];
  }
};

watch(
  settings,
  (val) => {
    if (val?.site_title) {
      document.title = val.site_title;
    }
  },
  { deep: true }
);

onMounted(async () => {
  loadSettings();
  await fetchMenu();
});
</script>
