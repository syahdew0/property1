<template>
  <div class="listing-page min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-gradient-to-r from-primary to-blue-800 text-white py-16">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold text-center">Daftar Properti</h1>
        <p class="text-center mt-2 text-blue-100">Temukan properti impian Anda</p>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-12">
      <div class="flex flex-col lg:flex-row gap-8">
        
        <!-- Sidebar -->
        <aside class="lg:w-1/4">
          <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
            <h2 class="text-lg font-bold text-gray-900 mb-4">Cari Properti</h2>
            
            <!-- Search -->
            <div class="mb-6">
              <input 
                v-model="searchQuery"
                type="text" 
                placeholder="Cari properti..."
                class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              />
            </div>

            <!-- Categories -->
            <div class="mb-6">
              <h3 class="font-semibold text-gray-700 mb-3">Kategori</h3>
              <ul class="space-y-2">
                <li 
                  v-for="category in categories" 
                  :key="category.id"
                  @click="selectedCategory = category.id"
                  :class="[
                    'cursor-pointer px-3 py-2 rounded-lg transition',
                    selectedCategory === category.id 
                      ? 'bg-primary text-white' 
                      : 'text-gray-600 hover:bg-gray-100'
                  ]"
                >
                  {{ category.name }}
                </li>
              </ul>
            </div>

            <!-- Price Range -->
            <div class="mb-6">
              <h3 class="font-semibold text-gray-700 mb-3">Rentang Harga</h3>
              <select 
                v-model="priceRange"
                class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              >
                <option value="">Semua Harga</option>
                <option value="0-500000000"> Rp 500 Jt</option>
                <option value="500000000-1000000000">Rp 500 Jt - 1 M</option>
                <option value="1000000000-2000000000">Rp 1 M - 2 M</option>
                <option value="2000000000-">> Rp 2 M</option>
              </select>
            </div>

            <!-- Reset Button -->
            <button 
              @click="resetFilters"
              class="w-full py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition font-medium"
            >
              Reset Filter
            </button>
          </div>
        </aside>

        <!-- Property Grid -->
        <section class="lg:w-3/4">
          <!-- Sort & View Options -->
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <p class="text-gray-600">
              Menampilkan <span class="font-semibold">{{ filteredProperties.length }}</span> properti
            </p>
            <div class="flex items-center gap-4">
              <select 
                v-model="sortBy"
                class="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              >
                <option value="newest">Terbaru</option>
                <option value="price-low">Harga: Terendah</option>
                <option value="price-high">Harga: Tertinggi</option>
              </select>
            </div>
          </div>

          <!-- Loading State -->
          <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div v-for="n in 4" :key="n" class="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse">
              <div class="h-48 bg-gray-200"></div>
              <div class="p-5 space-y-3">
                <div class="h-4 bg-gray-200 rounded w-1/4"></div>
                <div class="h-6 bg-gray-200 rounded w-3/4"></div>
                <div class="h-4 bg-gray-200 rounded w-full"></div>
                <div class="h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>

          <!-- Property Cards -->
          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article 
              v-for="property in filteredProperties" 
              :key="property.post_id"
              class="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <!-- Image -->
              <div class="relative overflow-hidden">
                <img 
                  :src="property.post?.thumbnail_url || 'https://via.placeholder.com/400x300?text=No+Image'" 
                  :alt="property.post?.title"
                  class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span class="absolute top-3 left-3 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {{ property.listingType?.name || 'Properti' }}
                </span>
              </div>
              
              <!-- Content -->
              <div class="p-5">
                <!-- Title & Price -->
                <div class="flex justify-between items-start mb-3">
                  <h3 class="text-lg font-bold text-gray-900 line-clamp-1">{{ property.post?.title }}</h3>
                </div>

                <!-- Specs -->
                <div class="flex flex-wrap gap-3 mb-3 text-sm text-gray-500">
                  <span v-for="(spec, index) in getSpecs(property)" :key="index" class="flex items-center gap-1">
                    <i :class="spec.icon"></i>
                    {{ spec.value }}
                  </span>
                </div>

                <!-- Price -->
                <div class="flex justify-between items-center pt-3 border-t border-gray-100">
                  <span class="text-xl font-bold text-primary">{{ formatPrice(property.price) }}</span>
                  <router-link 
                    :to="`/listing/${property.post_id}`"
                    class="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
                  >
                    Detail
                  </router-link>
                </div>

                <!-- Location -->
                <div class="mt-3 flex items-center text-sm text-gray-500">
                  <i class="fa-solid fa-location-dot mr-2 text-primary"></i>
                  {{ property.kabupaten || property.kecamatan || 'Indonesia' }}
                </div>
              </div>
            </article>
          </div>

          <!-- Empty State -->
          <div v-if="!loading && filteredProperties.length === 0" class="text-center py-16">
            <i class="fa-solid fa-home text-6xl text-gray-300 mb-4"></i>
            <p class="text-gray-500 text-lg">Tidak ada properti yang ditemukan</p>
            <button @click="resetFilters" class="mt-4 text-primary hover:underline">Reset filter</button>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';
import { API_ENDPOINTS } from '@/config/api';

const properties = ref([]);
const loading = ref(true);
const searchQuery = ref('');
const selectedCategory = ref(null);
const priceRange = ref('');
const sortBy = ref('newest');

const categories = ref([
  { id: null, name: 'Semua' },
]);

// Get config from window (index.html) or use defaults
const LISTING_TYPE = window.LISTING_TYPE || 1;
const LISTING_DISPLAY_IN = window.LISTING_DISPLAY_IN || 8;

const fetchCategories = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE }
    });
    const data = response.data.data || response.data || [];
    
    // Extract unique categories dari listings
    const categoriesMap = {};
    data
      .filter(listing => listing.listing_type === LISTING_TYPE)
      .forEach(listing => {
        (listing.post?.categories || []).forEach(cat => {
          if (cat.display_in === LISTING_DISPLAY_IN) {
            categoriesMap[cat.id] = {
              id: cat.id,
              name: cat.name,
              slug: cat.slug
            };
          }
        });
      });
    
    categories.value = [
      { id: null, name: 'Semua' },
      ...Object.values(categoriesMap)
    ];
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const fetchProperties = async () => {
  try {
    loading.value = true;
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE }
    });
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

const filteredProperties = computed(() => {
  let result = [...properties.value];

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(p => 
      p.post?.title?.toLowerCase().includes(query) ||
      p.kabupaten?.toLowerCase().includes(query) ||
      p.kecamatan?.toLowerCase().includes(query)
    );
  }

  // Category filter
  if (selectedCategory.value) {
    result = result.filter(p => {
      // Check if property has this category in post.categories
      const hasCategory = p.post?.categories?.some(c => c.id === selectedCategory.value);
      return hasCategory;
    });
  }

  // Price filter
  if (priceRange.value) {
    const [min, max] = priceRange.value.split('-').map(Number);
    result = result.filter(p => {
      const price = parseFloat(p.price) || 0;
      if (max) {
        return price >= min && price <= max;
      }
      return price >= min;
    });
  }

  // Sorting
  if (sortBy.value === 'price-low') {
    result.sort((a, b) => parseFloat(a.price || 0) - parseFloat(b.price || 0));
  } else if (sortBy.value === 'price-high') {
    result.sort((a, b) => parseFloat(b.price || 0) - parseFloat(a.price || 0));
  } else {
    result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }

  return result;
});

const getSpecs = (property) => {
  const specs = [];
  const values = property.values || [];
  
  const bedroomVal = values.find(v => v.tag_name === 'jumlah_kamar_tidur');
  if (bedroomVal) specs.push({ icon: 'fa-solid fa-bed', value: `${bedroomVal.value} KT` });
  
  const bathroomVal = values.find(v => v.tag_name === 'jumlah_kamar_mandi');
  if (bathroomVal) specs.push({ icon: 'fa-solid fa-bath', value: `${bathroomVal.value} KM` });
  
  const areaVal = values.find(v => v.tag_name === 'luas_bangunan');
  if (areaVal) specs.push({ icon: 'fa-solid fa-ruler-combined', value: `${areaVal.value} m²` });

  return specs;
};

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

const resetFilters = () => {
  searchQuery.value = '';
  selectedCategory.value = null;
  priceRange.value = '';
  sortBy.value = 'newest';
};

onMounted(() => {
  fetchCategories();
  fetchProperties();
});
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
