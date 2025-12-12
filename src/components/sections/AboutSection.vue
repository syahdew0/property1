<template>
  <section id="about" class="section-container">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      <div class="space-y-4">
        <p class="text-sm font-semibold text-primary uppercase tracking-wide">
          {{ aboutContent.badge }}
        </p>
        <h2 class="text-3xl font-bold text-slate-900">{{ aboutContent.title }}</h2>
        <p class="text-slate-600 leading-relaxed">
          {{ aboutContent.paragraph }}
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            v-for="(item, idx) in aboutContent.attributes"
            :key="idx"
            class="p-4 rounded-2xl border"
            :class="attributeClasses[idx] || attributeClasses[attributeClasses.length - 1]"
          >
            <p class="text-2xl font-bold" :class="attributeTextClasses[idx] || attributeTextClasses[attributeTextClasses.length - 1]">
              {{ item.title }}
            </p>
            <p class="text-sm text-slate-600">{{ item.content }}</p>
          </div>
        </div>
      </div>
      <div class="relative">
        <div class="absolute -left-6 -top-6 w-24 h-24 rounded-full bg-primary/10 blur-2xl"></div>
        <div class="absolute -right-10 bottom-10 w-20 h-20 rounded-full bg-secondary/20 blur-3xl"></div>
        <div class="relative rounded-3xl overflow-hidden shadow-xl border border-slate-100">
          <img
            :src="aboutContent.image"
            alt="Tentang Senyaman Living Property"
            class="w-full h-[320px] object-cover"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watchEffect } from 'vue';

/* global defineProps */
const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      title: '',
      paragraph:
        'Kami adalah platform listing properti yang membantu Anda menemukan hunian dan investasi terbaik dengan kurasi listing terpercaya, riset lokasi, hingga dukungan pembiayaan yang transparan.',
      image:
        'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    }),
  },
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

const attributeClasses = [
  'bg-primary/5 border-primary/10',
  'bg-secondary/5 border-secondary/10',
  'bg-slate-50 border-slate-100',
];

const attributeTextClasses = ['text-primary', 'text-secondary', 'text-slate-900'];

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

const baseAbout = {
  badge: '',
  title: '',
  paragraph:
    '',
  image:
    'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
  attributes: [
    { title: '', content: '' },
    { title: '15+', content: 'Kota utama' },
    { title: '24/7', content: 'Tim support' },
  ],
};

const aboutState = ref({ ...baseAbout });

const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch (err) {
      console.warn('Failed to parse about data:', err);
      return null;
    }
  }
  return data;
};

const getItemByTag = (tag, allData) => {
  const section = allData?.[tag];
  if (!section) return [];
  const parseItem = (item) => parse(item) || {};
  return Array.isArray(section) ? section.map(parseItem) : [parseItem(section)];
};

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) ||
    cached ||
    props.data ||
    {};

  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('about_badge9', source)[0] || {};
  const mainObj = getItemByTag('about_main9', source)[0] || {};
  const attrList = getItemByTag('about_atribut9', source);

  aboutState.value = {
    badge: getField(badgeObj, 'title', 'content') || aboutState.value.badge || baseAbout.badge,
    title: getField(mainObj, 'title', 'heading') || aboutState.value.title || baseAbout.title,
    paragraph:
      getField(mainObj, 'content', 'paragraph') || aboutState.value.paragraph || baseAbout.paragraph,
    image: mainObj.image || aboutState.value.image || baseAbout.image,
    attributes:
      (attrList.length
        ? attrList.map((item, idx) => ({
            title: item?.title || baseAbout.attributes[idx]?.title || '',
            content: item?.content || baseAbout.attributes[idx]?.content || '',
          }))
        : aboutState.value.attributes || baseAbout.attributes),
  };
};

watchEffect(applyContentFromProps);

const aboutContent = computed(() => aboutState.value);
</script>
