<template>
  <section id="services" class="section-container bg-white">
    <div class="text-center max-w-3xl mx-auto mb-10">
      <p class="text-sm font-semibold text-primary uppercase tracking-wide">{{ sectionState.badge }}</p>
      <h2 class="text-3xl font-bold text-slate-900">{{ sectionState.title }}</h2>
      <p class="text-slate-600">{{ sectionState.subtitle }}</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        v-for="(service, index) in sectionState.items"
        :key="service.title || index"
        class="p-6 rounded-2xl border border-slate-100 shadow-md bg-slate-50"
      >
        <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
          <i :class="service.icon"></i>
        </div>
        <h3 class="text-lg font-semibold text-slate-900 mb-2">{{ service.title }}</h3>
        <p class="text-sm text-slate-600">{{ service.description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      title: 'Layanan Kami',
      subtitle: 'Pendampingan menyeluruh dari pencarian hingga transaksi22',
      items: [
        {
          title: 'Konsultasi Pembelian',
          description: 'Tim expert membantu memilih properti sesuai budget & tujuan investasi.',
          icon: 'fa-solid fa-handshake',
        },
        {
          title: 'Bantuan KPR & Pembiayaan',
          description: 'Simulasi KPR, pre-approval, hingga pendampingan dokumen.',
          icon: 'fa-solid fa-file-signature',
        },
        {
          title: 'Manajemen Sewa & Listing',
          description: 'Maksimalkan okupansi sewa dengan promosi listing terkurasi.',
          icon: 'fa-solid fa-key',
        },
      ],
    }),
  },
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

// Base/default values
const baseSection = {
  badge: 'Layanan Kami',
  title: 'Layanan Kami',
  subtitle: 'Pendampingan menyeluruh dari pencarian hingga transaksi tuntas.',
  items: [
    {
      title: 'Konsultasi Pembelian',
      description: 'Tim expert membantu memilih properti sesuai budget & tujuan investasi.',
      icon: 'fa-solid fa-handshake',
    },
    {
      title: 'Bantuan KPR & Pembiayaan',
      description: 'Simulasi KPR, pre-approval, hingga pendampingan dokumen.',
      icon: 'fa-solid fa-file-signature',
    },
    {
      title: 'Manajemen Sewa & Listing',
      description: 'Maksimalkan okupansi sewa dengan promosi listing terkurasi.',
      icon: 'fa-solid fa-key',
    },
  ],
};

const sectionState = ref({ ...baseSection });

// Helper: get cached home data from localStorage
const getCachedHomeData = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(HOME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('Failed to read cached home data', error);
    return null;
  }
};

// Helper: parse JSON string or return object
const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch (err) {
      console.warn('Failed to parse section data:', err);
      return null;
    }
  }
  return data;
};

// Helper: get item by tag from all data
const getItemByTag = (tag, allData) => {
  const section = allData?.[tag];
  if (!section) return [];
  const parseItem = (item) => parse(item) || {};
  return Array.isArray(section) ? section.map(parseItem) : [parseItem(section)];
};

// Apply content from props or cache
const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) ||
    cached ||
    props.data ||
    {};

  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  // Get data from tags
  const badgeObj = getItemByTag('service_badge9', source)[0] || {};
  const mainObj = getItemByTag('service_main9', source)[0] || {};
  const itemsList = getItemByTag('service_item9', source);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || sectionState.value.badge || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || sectionState.value.title || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || sectionState.value.subtitle || baseSection.subtitle,
    items: itemsList.length
      ? itemsList.map((item, idx) => ({
          title: item.title || baseSection.items[idx]?.title || '',
          description: item.content || item.description || baseSection.items[idx]?.description || '',
          icon: item.icon || baseSection.items[idx]?.icon || 'fa-solid fa-star',
        }))
      : sectionState.value.items || baseSection.items,
  };
};

// Watch for pageData changes
watch(
  () => props.pageData,
  () => {
    applyContentFromProps();
  },
  { deep: true, immediate: true }
);

onMounted(() => {
  applyContentFromProps();
});
</script>

