<template>
  <section id="contact" class="section-container bg-slate-50 rounded-[32px]">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      <div class="space-y-4">
        <p class="text-sm font-semibold text-primary uppercase tracking-wide">{{ sectionState.badge }}</p>
        <h2 class="text-3xl font-bold text-slate-900">{{ sectionState.title }}</h2>
        <p class="text-slate-600">{{ sectionState.subtitle }}</p>
        <div class="p-4 rounded-2xl bg-white shadow-sm border border-slate-100 space-y-2">
          <div v-for="(info, idx) in sectionState.contactInfo" :key="idx" class="flex items-center gap-3 text-sm text-slate-700">
            <i :class="info.icon" class="text-primary"></i>
            <a v-if="info.link" :href="info.link" target="_blank" rel="noreferrer" class="text-primary font-semibold">
              {{ info.title }}
            </a>
            <span v-else>{{ info.title }}</span>
          </div>
        </div>
        <div class="rounded-2xl overflow-hidden shadow-md border border-slate-100">
          <iframe
            class="w-full h-64"
            loading="lazy"
            allowfullscreen
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.27299760741!2d106.81498617517213!3d-6.227002761022892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3efc76d9b1d%3A0x6b5a0a67e693deb3!2sJakarta%20Selatan!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
          ></iframe>
        </div>
      </div>

      <div class="space-y-6">
        <form class="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 space-y-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">Konsultasi Gratis</span>
            <span class="text-xs text-slate-500">Respon cepat dalam 1x24 jam</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label class="text-sm text-slate-700">
              Nama Lengkap
              <input type="text" placeholder="Nama Anda" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </label>
            <label class="text-sm text-slate-700">
              Email
              <input type="email" placeholder="email@contoh.com" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </label>
            <label class="text-sm text-slate-700">
              Nomor HP
              <input type="tel" placeholder="08xxxxxxxxxx" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </label>
            <label class="text-sm text-slate-700">
              Pilih Properti
              <select class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option v-for="option in sectionState.propertyOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </label>
            <label class="text-sm text-slate-700">
              Tanggal Kunjungan
              <input type="date" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </label>
            <label class="text-sm text-slate-700">
              Jam Kunjungan
              <input type="time" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </label>
          </div>
          <label class="text-sm text-slate-700">
            Pesan
            <textarea rows="3" placeholder="Ceritakan kebutuhan hunian Anda" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"></textarea>
          </label>
          <button type="button" class="btn-primary w-full justify-center">Kirim Permintaan</button>
        </form>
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
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

// Base/default values
const baseSection = {
  badge: 'Hubungi Kami',
  title: 'Hubungi Kami',
  subtitle: 'Konsultasi gratis untuk bantu cari hunian terbaik.',
  contactInfo: [
    { title: 'Jl. Senyaman No. 8, Jakarta Selatan', icon: 'fa-solid fa-location-dot', link: '' },
    { title: '+62 812-3456-789', icon: 'fa-solid fa-phone', link: '' },
    { title: 'hello@senyamanliving.id', icon: 'fa-solid fa-envelope', link: '' },
    { title: 'Chat via WhatsApp', icon: 'fa-brands fa-whatsapp', link: 'https://wa.me/628123456789' },
  ],
  propertyOptions: ['Apartemen Sudirman Suites', 'Rumah Taman Surya', 'Cluster Emerald'],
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

// Default icons for contact info
const defaultIcons = [
  'fa-solid fa-location-dot',
  'fa-solid fa-phone',
  'fa-solid fa-envelope',
  'fa-brands fa-whatsapp',
];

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
  const badgeObj = getItemByTag('contact_home_badge9', source)[0] || {};
  const mainObj = getItemByTag('contact_home_main9', source)[0] || {};
  const infoList = getItemByTag('contact_home_info9', source);
  const optionsList = getItemByTag('contact_home_optionProperty9', source);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || sectionState.value.badge || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || sectionState.value.title || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || sectionState.value.subtitle || baseSection.subtitle,
    contactInfo: infoList.length
      ? infoList.map((item, idx) => ({
          title: item.title || baseSection.contactInfo[idx]?.title || '',
          icon: item.icon || defaultIcons[idx] || 'fa-solid fa-info-circle',
          link: item.link || item.Link || item.url || item.URL || '',
        }))
      : sectionState.value.contactInfo || baseSection.contactInfo,
    propertyOptions: optionsList.length
      ? optionsList.map((item) => item.title || item.content || '')
      : sectionState.value.propertyOptions || baseSection.propertyOptions,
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

