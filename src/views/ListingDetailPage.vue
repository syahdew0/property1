<template>
  <div class="listing-detail min-h-screen bg-gray-50">
    <!-- Loading State -->
    <div v-if="loading" class="container mx-auto px-4 py-12">
      <div class="animate-pulse">
        <div class="h-96 bg-gray-200 rounded-2xl mb-8"></div>
        <div class="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div class="h-6 bg-gray-200 rounded w-1/4 mb-8"></div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="n in 4" :key="n" class="h-24 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div v-else-if="listing">
      <!-- Image Gallery -->
      <section class="bg-white">
        <div class="container mx-auto px-4 py-8">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <!-- Main Image -->
            <div class="lg:col-span-2">
              <img 
                :src="mainImage" 
                :alt="listing.post?.title"
                class="w-full h-[400px] lg:h-[500px] object-cover rounded-2xl cursor-pointer"
                @click="openLightbox(0)"
              />
            </div>
            <!-- Thumbnail Grid -->
            <div class="grid grid-cols-2 gap-4">
              <div 
                v-for="(img, index) in thumbnailImages" 
                :key="index"
                class="relative cursor-pointer overflow-hidden rounded-xl"
                @click="openLightbox(index + 1)"
              >
                <img 
                  :src="img" 
                  :alt="`Image ${index + 1}`"
                  class="w-full h-32 lg:h-[120px] object-cover hover:scale-105 transition-transform duration-300"
                />
                <div 
                  v-if="index === 3 && allImages.length > 5" 
                  class="absolute inset-0 bg-black/60 flex items-center justify-center"
                >
                  <span class="text-white text-lg font-bold">+{{ allImages.length - 5 }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Content -->
      <section class="container mx-auto px-4 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Left Column - Details -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Title & Location -->
            <div class="bg-white rounded-2xl p-6 shadow-sm">
              <div class="flex items-center gap-2 mb-2">
                <span class="bg-primary/10 text-primary text-sm font-semibold px-3 py-1 rounded-full">
                  {{ getTagValue('tipe_properti') || listing.listingType?.name || 'Properti' }}
                </span>
                <span v-if="listing.post?.categories?.[0]" class="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full">
                  {{ listing.post.categories[0].name }}
                </span>
              </div>
              <h1 class="text-3xl font-bold text-gray-900 mb-3">{{ listing.post?.title }}</h1>
              <div class="flex items-center text-gray-500">
                <i class="fa-solid fa-location-dot mr-2 text-primary"></i>
                <span>{{ fullAddress }}</span>
              </div>
            </div>

            <!-- Quick Specs -->
            <div class="bg-white rounded-2xl p-6 shadow-sm">
              <h2 class="text-xl font-bold text-gray-900 mb-4">Spesifikasi</h2>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div v-for="spec in quickSpecs" :key="spec.label" class="text-center p-4 bg-gray-50 rounded-xl">
                  <i :class="[spec.icon, 'text-2xl text-primary mb-2']"></i>
                  <p class="text-lg font-bold text-gray-900">{{ spec.value }}</p>
                  <p class="text-sm text-gray-500">{{ spec.label }}</p>
                </div>
              </div>
            </div>

            <!-- Description -->
            <div class="bg-white rounded-2xl p-6 shadow-sm">
              <h2 class="text-xl font-bold text-gray-900 mb-4">Deskripsi</h2>
              <div class="prose prose-gray max-w-none" v-html="listing.post?.content"></div>
              <p v-if="getTagValue('deskripsi')" class="mt-4 text-gray-600">
                {{ getTagValue('deskripsi') }}
              </p>
            </div>

            <!-- All Specifications -->
            <div class="bg-white rounded-2xl p-6 shadow-sm">
              <h2 class="text-xl font-bold text-gray-900 mb-4">Detail Properti</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div 
                  v-for="detail in propertyDetails" 
                  :key="detail.label"
                  class="flex justify-between py-3 border-b border-gray-100"
                >
                  <span class="text-gray-500">{{ detail.label }}</span>
                  <span class="font-semibold text-gray-900">{{ detail.value }}</span>
                </div>
              </div>
            </div>

            <!-- Facilities -->
            <div v-if="getTagValue('fasilitas')" class="bg-white rounded-2xl p-6 shadow-sm">
              <h2 class="text-xl font-bold text-gray-900 mb-4">Fasilitas</h2>
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="(facility, index) in getTagValue('fasilitas').split(',')" 
                  :key="index"
                  class="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm"
                >
                  {{ facility.trim() }}
                </span>
              </div>
            </div>
          </div>

          <!-- Right Column - Price & Contact -->
          <div class="lg:col-span-1">
            <div class="bg-white rounded-2xl p-6 shadow-sm sticky top-4">
              <!-- Price -->
              <div class="mb-6">
                <p class="text-sm text-gray-500 mb-1">Harga</p>
                <p class="text-3xl font-bold text-primary">{{ formatPrice(listing.price) }}</p>
              </div>

              <!-- Condition -->
              <div class="mb-6 p-4 bg-gray-50 rounded-xl">
                <p class="text-sm text-gray-500 mb-1">Kondisi</p>
                <p class="font-semibold text-gray-900">{{ listing.kondisi || getTagValue('kondisi') || '-' }}</p>
              </div>

              <!-- Location Info -->
              <div class="mb-6">
                <h3 class="font-semibold text-gray-900 mb-3">Lokasi</h3>
                <div class="space-y-2 text-sm">
                  <div class="flex justify-between">
                    <span class="text-gray-500">Provinsi</span>
                    <span class="font-medium">{{ listing.provinsi || '-' }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-500">Kabupaten</span>
                    <span class="font-medium">{{ listing.kabupaten || '-' }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-500">Kecamatan</span>
                    <span class="font-medium">{{ listing.kecamatan || '-' }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-500">Kelurahan</span>
                    <span class="font-medium">{{ listing.kelurahan || '-' }}</span>
                  </div>
                </div>
              </div>

              <!-- CTA Buttons -->
              <div class="space-y-3">
                <a 
                  href="https://wa.me/6281234567890" 
                  target="_blank"
                  class="flex items-center justify-center gap-2 w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition"
                >
                  <i class="fa-brands fa-whatsapp text-xl"></i>
                  Hubungi via WhatsApp
                </a>
                <router-link 
                  to="/contact" 
                  class="flex items-center justify-center w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                  <i class="fa-solid fa-calendar-check mr-2"></i>
                  Jadwalkan Kunjungan
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Back Button -->
      <section class="container mx-auto px-4 pb-12">
        <router-link 
          to="/listing" 
          class="inline-flex items-center gap-2 text-primary hover:underline"
        >
          <i class="fa-solid fa-arrow-left"></i>
          Kembali ke Daftar Properti
        </router-link>
      </section>
    </div>

    <!-- Error State -->
    <div v-else class="container mx-auto px-4 py-24 text-center">
      <i class="fa-solid fa-exclamation-circle text-6xl text-gray-300 mb-4"></i>
      <h2 class="text-2xl font-bold text-gray-900 mb-2">Properti Tidak Ditemukan</h2>
      <p class="text-gray-500 mb-6">Maaf, properti yang Anda cari tidak tersedia.</p>
      <router-link 
        to="/listing" 
        class="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
      >
        Lihat Properti Lainnya
      </router-link>
    </div>

    <!-- Lightbox -->
    <div 
      v-if="lightboxOpen" 
      class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
      @click="closeLightbox"
    >
      <button 
        class="absolute top-4 right-4 text-white text-3xl hover:text-gray-300"
        @click="closeLightbox"
      >
        <i class="fa-solid fa-times"></i>
      </button>
      <button 
        class="absolute left-4 text-white text-3xl hover:text-gray-300"
        @click.stop="prevImage"
      >
        <i class="fa-solid fa-chevron-left"></i>
      </button>
      <img 
        :src="allImages[lightboxIndex]" 
        class="max-w-full max-h-[90vh] object-contain"
        @click.stop
      />
      <button 
        class="absolute right-4 text-white text-3xl hover:text-gray-300"
        @click.stop="nextImage"
      >
        <i class="fa-solid fa-chevron-right"></i>
      </button>
      <div class="absolute bottom-4 text-white text-sm">
        {{ lightboxIndex + 1 }} / {{ allImages.length }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import { API_ENDPOINTS } from '@/config/api';

const route = useRoute();
const listing = ref(null);
const loading = ref(true);
const lightboxOpen = ref(false);
const lightboxIndex = ref(0);

const fetchListing = async () => {
  try {
    loading.value = true;
    const postId = route.params.id;
    const response = await axios.get(API_ENDPOINTS.listingDetail(postId));
    listing.value = response.data.data || response.data;
  } catch (error) {
    console.error('Error fetching listing:', error);
    listing.value = null;
  } finally {
    loading.value = false;
  }
};

// Image handling
const mainImage = computed(() => {
  return listing.value?.post?.thumbnail_url || 'https://via.placeholder.com/800x600?text=No+Image';
});

const allImages = computed(() => {
  const images = [];
  if (listing.value?.post?.thumbnail_url) {
    images.push(listing.value.post.thumbnail_url);
  }
  if (listing.value?.post?.other_images?.length) {
    images.push(...listing.value.post.other_images);
  }
  return images;
});

const thumbnailImages = computed(() => {
  return allImages.value.slice(1, 5);
});

// Tag value helper
const getTagValue = (tagName) => {
  const tag = listing.value?.values?.find(v => v.tag_name === tagName);
  return tag?.value || '';
};

// Full address
const fullAddress = computed(() => {
  const parts = [
    getTagValue('alamat_lengkap'),
    listing.value?.kelurahan,
    listing.value?.kecamatan,
    listing.value?.kabupaten,
    listing.value?.provinsi
  ].filter(Boolean);
  return parts.join(', ') || 'Indonesia';
});

// Quick specs
const quickSpecs = computed(() => {
  return [
    { icon: 'fa-solid fa-bed', label: 'Kamar Tidur', value: getTagValue('jumlah_kamar_tidur') || '-' },
    { icon: 'fa-solid fa-bath', label: 'Kamar Mandi', value: getTagValue('jumlah_kamar_mandi') || '-' },
    { icon: 'fa-solid fa-ruler-combined', label: 'Luas Bangunan', value: getTagValue('luas_bangunan') ? `${getTagValue('luas_bangunan')} m²` : '-' },
    { icon: 'fa-solid fa-expand', label: 'Luas Tanah', value: getTagValue('luas_tanah') ? `${getTagValue('luas_tanah')} m²` : '-' },
  ];
});

// Property details
const propertyDetails = computed(() => {
  return [
    { label: 'Tipe Properti', value: getTagValue('tipe_properti') || '-' },
    { label: 'Sertifikat', value: getTagValue('sertifikat') || '-' },
    { label: 'Furnish', value: getTagValue('furnish') || '-' },
    { label: 'Lantai', value: getTagValue('lantai') || '-' },
    { label: 'Tahun Dibangun', value: getTagValue('tahun_dibangun') || '-' },
    { label: 'Kondisi', value: getTagValue('kondisi') || listing.value?.kondisi || '-' },
    { label: 'Parkir', value: getTagValue('parkir') || '-' },
    { label: 'Daya Listrik', value: getTagValue('listrik') ? `${getTagValue('listrik')} Watt` : '-' },
    { label: 'Sumber Air', value: getTagValue('air') || '-' },
  ];
});

// Price formatter
const formatPrice = (price) => {
  if (!price) return 'Hubungi Kami';
  const num = parseFloat(price);
  if (num >= 1000000000) {
    return `Rp ${(num / 1000000000).toFixed(1)} M`;
  } else if (num >= 1000000) {
    return `Rp ${(num / 1000000).toFixed(0)} Jt`;
  }
  return `Rp ${num.toLocaleString('id-ID')}`;
};

// Lightbox functions
const openLightbox = (index) => {
  lightboxIndex.value = index;
  lightboxOpen.value = true;
};

const closeLightbox = () => {
  lightboxOpen.value = false;
};

const nextImage = () => {
  lightboxIndex.value = (lightboxIndex.value + 1) % allImages.value.length;
};

const prevImage = () => {
  lightboxIndex.value = (lightboxIndex.value - 1 + allImages.value.length) % allImages.value.length;
};

onMounted(() => {
  fetchListing();
});
</script>

<style scoped>
.prose :deep(p) {
  margin-bottom: 1rem;
}
</style>
