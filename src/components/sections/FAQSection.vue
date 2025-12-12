<template>
  <section id="faq" class="section-container">
    <div class="text-center max-w-2xl mx-auto mb-10">
      <p class="text-sm font-semibold text-primary uppercase tracking-wide">{{ sectionState.badge }}</p>
      <h2 class="text-3xl font-bold text-slate-900">{{ sectionState.title }}</h2>
    </div>
    <div class="space-y-4">
      <div
        v-for="(item, idx) in sectionState.items"
        :key="item.question || idx"
        class="border border-slate-100 rounded-2xl bg-white shadow-sm overflow-hidden"
      >
        <button
          class="w-full flex items-center justify-between px-5 py-4 text-left"
          @click="toggle(idx)"
        >
          <span class="font-semibold text-slate-900">{{ item.question }}</span>
          <i
            class="fa-solid fa-chevron-down text-sm text-slate-500 transition"
            :class="{ 'rotate-180': openIndex === idx }"
          ></i>
        </button>
        <div v-if="openIndex === idx" class="px-5 pb-4 text-sm text-slate-600">
          {{ item.answer }}
        </div>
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
      title: 'Pertanyaan yang Sering Diajukan',
      items: [],
    }),
  },
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

// Base/default values
const baseSection = {
  badge: 'FAQ',
  title: 'Pertanyaan yang Sering Diajukan',
  items: [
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

const sectionState = ref({ ...baseSection });
const openIndex = ref(null);

const toggle = (idx) => {
  openIndex.value = openIndex.value === idx ? null : idx;
};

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
  const titleObj = getItemByTag('faq_title9', source)[0] || {};
  const itemsList = getItemByTag('faq_item9', source);

  sectionState.value = {
    badge: getField(titleObj, 'title', 'content') || sectionState.value.badge || baseSection.badge,
    title: getField(titleObj, 'content', 'subtitle') || sectionState.value.title || baseSection.title,
    items: itemsList.length
      ? itemsList.map((item, idx) => ({
          question: item.title || item.question || baseSection.items[idx]?.question || '',
          answer: item.content || item.answer || baseSection.items[idx]?.answer || '',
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

