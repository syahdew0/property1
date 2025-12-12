<template>
  <section id="properties" class="section-container bg-slate-50 rounded-[32px]">
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
      <div>
        <p class="text-sm font-semibold text-primary uppercase tracking-wide">{{ sectionState.badge }}</p>
        <h2 class="text-3xl font-bold text-slate-900">{{ sectionState.title }}</h2>
        <p class="text-slate-600">{{ sectionState.subtitle }}</p>
      </div>
      <router-link :to="sectionState.buttonLink" class="btn-primary justify-center">
        {{ sectionState.buttonText }}
      </router-link>
    </div>
    <!-- Loading State -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="n in 3" :key="n" class="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden animate-pulse">
        <div class="w-full h-48 bg-slate-200"></div>
        <div class="p-5 space-y-3">
          <div class="h-4 bg-slate-200 rounded w-1/3"></div>
          <div class="h-6 bg-slate-200 rounded w-3/4"></div>
          <div class="h-4 bg-slate-200 rounded w-full"></div>
          <div class="h-8 bg-slate-200 rounded w-1/2"></div>
        </div>
      </div>
    </div>

    <!-- Property List -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <article
        v-for="property in properties.slice(0, 3)"
        :key="property.post_id"
        class="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow"
      >
        <img 
          :src="property.post?.thumbnail_url || 'https://via.placeholder.com/400x300?text=No+Image'" 
          :alt="property.post?.title" 
          class="w-full h-48 object-cover" 
        />
        <div class="p-5 space-y-3">
          <div class="flex items-center justify-between">
            <p class="text-xs font-semibold text-primary uppercase">{{ property.listingType?.name || 'Properti' }}</p>
            <span class="text-sm text-slate-500">{{ property.kabupaten || property.kecamatan || '' }}</span>
          </div>
          <h3 class="text-lg font-semibold text-slate-900">{{ property.post?.title }}</h3>
          <p class="text-sm text-slate-600 line-clamp-2">{{ property.post?.excerpt || stripHtml(property.post?.content) }}</p>
          <div class="flex items-center justify-between">
            <span v-if="property.price" class="text-xl font-bold text-primary">{{ formatPrice(property.price) }}</span>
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
    <div v-if="!loading && properties.length === 0" class="text-center py-12">
      <p class="text-slate-500">Belum ada properti tersedia.</p>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import axios from 'axios';
import { API_ENDPOINTS } from '@/config/api';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      title: 'Daftar Properti Terbaru',
      subtitle: 'Pilihan rumah dan apartemen yang siap huni',
    }),
  },
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

// Base/default values
const baseSection = {
  badge: 'Properti',
  title: 'Daftar Properti Terbaru',
  subtitle: 'Pilihan rumah dan apartemen yang siap huni',
  buttonText: 'All Listing',
  buttonLink: '/listing',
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
  const badgeObj = getItemByTag('propertyList_badge9', source)[0] || {};
  const mainObj = getItemByTag('propertyList_main9', source)[0] || {};
  const buttonObj = getItemByTag('propertyList_button9', source)[0] || {};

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
      params: {
        listing_type: LISTING_TYPE
      }
    });
    console.log('API Response:', response.data);
    const data = response.data.data || response.data || [];
    // Filter di client-side untuk memastikan hanya listing dengan LISTING_TYPE yang ditampilkan
    properties.value = data.filter(item => item.listing_type === LISTING_TYPE);
  } catch (error) {
    console.error('Error fetching properties:', error);
    properties.value = [];
  } finally {
    loading.value = false;
  }
};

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
