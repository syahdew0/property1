import './public-path';
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import axios from 'axios';
import { API_ENDPOINTS } from './config/api';
import './assets/tailwind.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const normalizeMediaPath = (path) => {
  if (!path) return '';
  if (typeof path === 'object' && path.value) return normalizeMediaPath(path.value);
  if (/^https?:\/\//i.test(path)) return path;
  const base = window.APIS_URL || '';
  return `${base.replace(/\/+$/, '')}/${String(path).replace(/^\/+/, '')}`;
};

const updateFavicon = (href) => {
  if (!href) return;
  const existing = document.querySelector('link[rel="icon"]');
  if (existing) existing.remove();
  const link = document.createElement('link');
  link.rel = 'icon';
  link.type = 'image/x-icon';
  link.href = href;
  document.head.appendChild(link);
};

async function initSiteInfo() {
  const cached = localStorage.getItem('siteInfo');
  if (cached) {
    try {
      const cachedData = JSON.parse(cached);
      document.title = cachedData.site_title || cachedData.title || 'Default Title';
      updateFavicon(cachedData.favicon || cachedData.icon || '');
      return cachedData;
    } catch (error) {
      console.warn('Failed to parse cached siteInfo', error);
    }
  }

  const fallbackData = {
    site_title: 'Senyaman Living Property',
    site_description: 'Hunian Nyaman, Investasi Cerdas bersama Senyaman Living Property.',
    logo: '',
    favicon: '',
  };

  try {
    const resInfo = await axios.get(API_ENDPOINTS.siteInfo());
    const websiteId = resInfo?.data?.id || resInfo?.data?.website_id || resInfo?.data?.websiteId;
    const resSettings = await axios.get(API_ENDPOINTS.siteSettingsPublic(websiteId));
    const siteData =
      resSettings?.data?.settings || resSettings?.data?.data || resSettings?.data || fallbackData;

    const normalizedLogo = normalizeMediaPath(siteData.logo || siteData.icon || siteData.favicon);
    const normalizedFavicon = normalizeMediaPath(siteData.favicon || siteData.icon || normalizedLogo);

    const finalData = {
      ...siteData,
      logo: normalizedLogo,
      favicon: normalizedFavicon,
      id: websiteId || siteData.id,
    };

    document.title = finalData.site_title || finalData.title || 'Default Title';
    updateFavicon(finalData.favicon);
    localStorage.setItem('siteInfo', JSON.stringify(finalData));
    return finalData;
  } catch (error) {
    console.error('Failed to load site info', error);
    document.title = fallbackData.site_title;
    updateFavicon(fallbackData.favicon);
    localStorage.setItem('siteInfo', JSON.stringify(fallbackData));
    return fallbackData;
  }
}

async function bootstrapApp() {
  const siteData = await initSiteInfo();
  const app = createApp(App);
  app.provide('siteInfo', siteData);
  app.use(router);
  app.mount('#app');
}

bootstrapApp();
