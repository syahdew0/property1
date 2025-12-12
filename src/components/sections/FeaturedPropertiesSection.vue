<template>
  <section id="featured" class="section-container">
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
      <div>
        <p class="text-sm font-semibold text-secondary uppercase tracking-wide">{{ sectionState.badge }}</p>
        <h2 class="text-3xl font-bold text-slate-900">{{ sectionState.title }}</h2>
        <p class="text-slate-600">{{ sectionState.subtitle }}</p>
      </div>
      <a :href="sectionState.buttonLink" class="btn-secondary justify-center">
        {{ sectionState.buttonText }}
      </a>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div v-for="n in 2" :key="n" class="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse">
        <div class="h-48 bg-slate-200"></div>
        <div class="p-5 space-y-3">
          <div class="h-4 bg-slate-200 rounded w-1/3"></div>
          <div class="h-6 bg-slate-200 rounded w-3/4"></div>
          <div class="h-4 bg-slate-200 rounded w-full"></div>
          <div class="h-8 bg-slate-200 rounded w-1/2"></div>
        </div>
      </div>
    </div>

    <!-- Property List -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <article
        v-for="property in topProperties"
        :key="property.post_id"
        class="rounded-2xl border border-slate-100 shadow-lg overflow-hidden bg-white hover:shadow-xl transition-shadow"
      >
        <div class="relative">
          <img 
            :src="property.post?.thumbnail_url || 'https://via.placeholder.com/400x300?text=No+Image'" 
            :alt="property.post?.title" 
            class="w-full h-48 object-cover" 
          />
          <span class="absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full bg-secondary text-white">
            Harga Tertinggi
          </span>
        </div>
        <div class="p-5 space-y-3">
          <div class="flex items-center justify-between text-sm text-slate-500">
            <span><i class="fa-solid fa-location-dot mr-2 text-secondary"></i>{{ property.kabupaten || property.kecamatan || 'Indonesia' }}</span>
            <span class="font-semibold text-primary">{{ property.listingType?.name || 'Properti' }}</span>
          </div>
          <h3 class="text-lg font-semibold text-slate-900">{{ property.post?.title }}</h3>
          <p class="text-sm text-slate-600 line-clamp-2">{{ property.post?.excerpt || stripHtml(property.post?.content) }}</p>
          <div class="flex items-center justify-between">
            <span class="text-xl font-bold text-primary">{{ formatPrice(property.price) }}</span>
            <router-link 
              :to="`/listing/${property.post_id}`" 
              class="text-sm font-semibold text-primary hover:underline"
            >
              Lihat Detail
            </router-link>
          </div>
        </div>
      </article>
    </div>

    <!-- Empty State -->
    <div v-if="!loading && topProperties.length === 0" class="text-center py-12">
      <p class="text-slate-500">Belum ada properti tersedia.</p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import axios from 'axios';
import { API_ENDPOINTS } from '@/config/api';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      title: 'Properti Rekomendasi',
      subtitle: 'Pilihan spesial dengan nilai investasi tinggi.',
    }),
  },
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

// Base/default values
const baseSection = {
  badge: 'Rekomendasi',
  title: 'Properti Rekomenda',
  subtitle: 'Pilihan spesial dengan nilai investasi tinggi.',
  buttonText: '',
  buttonLink: '#contact',
};

const sectionState = ref({ ...baseSection });
const properties = ref([]);
const loading = ref(true);

// Get config from window (index.html) or use defaults
const LISTING_TYPE = window.LISTING_TYPE || 1;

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
  const badgeObj = getItemByTag('recommend_badge9', source)[0] || {};
  const mainObj = getItemByTag('recommend_main9', source)[0] || {};
  const buttonObj = getItemByTag('recommend_button9', source)[0] || {};

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || sectionState.value.badge || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || sectionState.value.title || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || sectionState.value.subtitle || baseSection.subtitle,
    buttonText: getField(buttonObj, 'title', 'content') || sectionState.value.buttonText || baseSection.buttonText,
    buttonLink: buttonObj.link || buttonObj.url || sectionState.value.buttonLink || baseSection.buttonLink,
  };
};

const fetchProperties = async () => {
  try {
    loading.value = true;
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE }
    });
    const data = response.data.data || response.data || [];
    // Filter dan sort berdasarkan harga tertinggi
    properties.value = data
      .filter(item => item.listing_type === LISTING_TYPE)
      .sort((a, b) => parseFloat(b.price || 0) - parseFloat(a.price || 0));
  } catch (error) {
    console.error('Error fetching properties:', error);
    properties.value = [];
  } finally {
    loading.value = false;
  }
};

// Ambil 2 properti dengan harga tertinggi
const topProperties = computed(() => {
  return properties.value.slice(0, 2);
});

const stripHtml = (html) => {
  if (!html) return '';
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};

const formatPrice = (price) => {
  if (!price) return '';
  const num = parseFloat(price);
  if (num >= 1000000000) {
    return `Rp ${(num / 1000000000).toFixed(1)} M`;
  } else if (num >= 1000000) {
    return `Rp ${(num / 1000000).toFixed(0)} Jt`;
  }
  return `Rp ${num.toLocaleString('id-ID')}`;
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
  fetchProperties();
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

