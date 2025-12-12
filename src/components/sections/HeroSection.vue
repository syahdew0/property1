<template>
  <section id="home" class="section-container pt-10 md:pt-16 lg:pt-20">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      <div class="space-y-6">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
          <i class="fa-solid fa-building"></i>
          {{ heroContent.badge }}
        </div>
        <h1 class="text-3xl md:text-5xl font-bold leading-tight text-slate-900">
          {{ heroContent.title }}
        </h1>
        <p class="text-lg text-slate-600">
          {{ heroContent.subtitle }}
        </p>
        <div class="flex flex-col sm:flex-row gap-3">
          <a :href="heroContent.primary.link" class="btn-primary justify-center">
            {{ heroContent.primary.text }}
          </a>
          <a :href="heroContent.secondary.link" class="btn-secondary justify-center">
            {{ heroContent.secondary.text }}
          </a>
        </div>
        <div class="flex flex-wrap gap-6 text-sm text-slate-600">
          <div
            v-for="(item, idx) in heroContent.attributes"
            :key="idx"
            class="flex items-center gap-3"
          >
            <span
              class="w-10 h-10 rounded-xl flex items-center justify-center"
              :class="idx === 0 ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'"
            >
              <i :class="idx === 0 ? 'fa-solid fa-location-dot' : 'fa-solid fa-shield-heart'"></i>
            </span>
            <div>
              <p class="font-semibold text-slate-900">{{ item.title }}</p>
              <p>{{ item.content }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="relative">
        <div class="absolute -left-6 -top-6 w-20 h-20 rounded-full bg-primary/10 blur-2xl"></div>
        <div class="absolute -right-10 top-10 w-24 h-24 rounded-full bg-secondary/20 blur-3xl"></div>
        <div class="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
          <img
            :src="heroContent.image"
            alt="Senyaman Living Property"
            class="w-full h-[320px] md:h-[420px] object-cover"
          />
          <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 via-slate-900/50 to-transparent p-6 text-white space-y-3">
            <div class="flex items-center gap-3">
              <span
                v-for="(badge, idx) in heroContent.imageBadges"
                :key="idx"
                class="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold"
              >
                {{ badge }}
              </span>
            </div>
            <p class="text-lg font-semibold">{{ heroContent.highlight }}</p>
            <div class="flex items-center gap-4 text-sm text-white/80">
              <span v-for="(info, idx) in heroContent.imageInfo" :key="idx">
                <i :class="idx === 0 ? 'fa-solid fa-house-chimney mr-2' : 'fa-solid fa-location-dot mr-2'"></i>
                {{ info }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watchEffect } from 'vue';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      title: '',
      subtitle: '',
      primaryCta: '',
      primaryLink: '',
      secondaryCta: '',
      secondaryLink: '',
      highlight: '',
      image:
        '',
    }),
  },
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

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

const baseHero = {
  badge: '',
  title: '',
  subtitle: '',
  primary: { text: 'Lihat Daftar Properti', link: '#properties' },
  secondary: { text: 'Konsultasi Gratis', link: '#contact' },
  highlight: '',
  image:
    '',
  attributes: [
    { title: 'Lokasi Strategis', content: 'Ribuan listing apartemen & rumah' },
    { title: 'Pendampingan KPR', content: 'Konsultasi pembiayaan lengkap' },
  ],
  imageBadges: ['Kurasi Premium', 'Jadwal Viewing'],
  imageInfo: ['Rumah & Apartemen', 'Jakarta & Sekitarnya'],
};

const heroState = ref({ ...baseHero });

const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch (err) {
      console.warn('Failed to parse hero data:', err);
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

  const badgeObj = getItemByTag('home_badge9', source)[0] || {};
  const mainObj = getItemByTag('home_main9', source)[0] || {};
  const primaryObj = getItemByTag('home_buttonDaftar9', source)[0] || {};
  const secondaryObj = getItemByTag('home_buttonKonsul9', source)[0] || {};
  const imageObj = getItemByTag('home_image_title9', source)[0] || {};
  const attrList = getItemByTag('home_atribut9', source);
  const imageBadgesList = getItemByTag('home_badge_image9', source);
  const imageInfoList = getItemByTag('home_image_info9', source);

  heroState.value = {
    badge: getField(badgeObj, 'title', 'content') || heroState.value.badge || baseHero.badge,
    title: getField(mainObj, 'title', 'heading') || heroState.value.title || baseHero.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || heroState.value.subtitle || baseHero.subtitle,
    primary: {
      text: getField(primaryObj, 'title', 'text') || heroState.value.primary?.text || baseHero.primary.text,
      link: getField(primaryObj, 'link', 'href') || heroState.value.primary?.link || baseHero.primary.link,
    },
    secondary: {
      text: getField(secondaryObj, 'title', 'text') || heroState.value.secondary?.text || baseHero.secondary.text,
      link: getField(secondaryObj, 'link', 'href') || heroState.value.secondary?.link || baseHero.secondary.link,
    },
    highlight: getField(imageObj, 'title', 'content') || heroState.value.highlight || baseHero.highlight,
    image: imageObj.image || heroState.value.image || baseHero.image,
    attributes:
      (attrList.length
        ? attrList.map((item, idx) => ({
            title: item?.title || baseHero.attributes[idx]?.title || '',
            content: item?.content || baseHero.attributes[idx]?.content || '',
          }))
        : heroState.value.attributes || baseHero.attributes),
    imageBadges:
      imageBadgesList.length
        ? imageBadgesList
            .map((item, idx) =>
              typeof item === 'string' ? item : item?.title || baseHero.imageBadges[idx] || ''
            )
            .filter(Boolean)
        : heroState.value.imageBadges || baseHero.imageBadges,
    imageInfo:
      imageInfoList.length
        ? imageInfoList
            .map((item, idx) =>
              typeof item === 'string' ? item : item?.title || baseHero.imageInfo[idx] || ''
            )
            .filter(Boolean)
        : heroState.value.imageInfo || baseHero.imageInfo,
  };
};

watchEffect(applyContentFromProps);

const heroContent = computed(() => heroState.value);
</script>
