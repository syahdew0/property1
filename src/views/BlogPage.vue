<template>
  <main class="section-container pt-28">
    <div class="max-w-3xl mb-10">
      <p class="text-sm font-semibold text-primary uppercase tracking-wide">Blog</p>
      <h1 class="text-4xl font-bold text-slate-900 mb-3">Insight Properti & Investasi</h1>
      <p class="text-slate-600">
        Baca artikel seputar tren properti, tips investasi, hingga panduan pembiayaan untuk bantu Anda mengambil keputusan terbaik.
      </p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <article
        v-for="post in posts"
        :key="post.id"
        class="bg-white border border-slate-100 rounded-2xl shadow-md overflow-hidden flex flex-col"
      >
        <img :src="post.image" :alt="post.title" class="w-full h-44 object-cover" />
        <div class="p-5 flex-1 flex flex-col gap-3">
          <div class="text-xs uppercase tracking-wide text-primary font-semibold">{{ post.category }}</div>
          <h2 class="text-lg font-semibold text-slate-900">{{ post.title }}</h2>
          <p class="text-sm text-slate-600 line-clamp-3">{{ post.excerpt }}</p>
          <div class="text-xs text-slate-500">{{ post.date }}</div>
          <a :href="post.link" class="text-sm font-semibold text-primary hover:underline mt-auto">Baca Selengkapnya</a>
        </div>
      </article>
    </div>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

/* global defineProps */
defineProps({
  settings: {
    type: Object,
    default: () => ({}),
  },
});

const posts = ref([]);

const fetchPosts = async () => {
  try {
    const res = await axios.get(API_ENDPOINTS.allPosts());
    const data = res?.data?.data || res?.data || [];
    posts.value = data.map((post) => ({
      id: post.id || post.slug,
      title: post.title,
      excerpt: post.excerpt || post.summary,
      category: post.category || 'Properti',
      date: post.created_at || post.date || 'Hari ini',
      image:
        post.image ||
        'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80',
      link: `/blog/${post.slug || post.id || ''}`,
    }));
  } catch (error) {
    console.warn('Using fallback blog posts', error);
    posts.value = [
      {
        id: 1,
        title: 'Tips memilih apartemen dengan akses transportasi terbaik',
        excerpt: 'Cari apartemen dekat MRT atau KRL? Simak cara evaluasi lokasi, developer, dan potensi nilai sewa.',
        category: 'Panduan',
        date: '5 Des 2023',
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80',
        link: '#',
      },
      {
        id: 2,
        title: 'Strategi investasi properti sewa dengan yield optimal',
        excerpt: 'Pelajari cara menghitung yield sewa, risiko yang perlu diwaspadai, dan contoh kasus sukses.',
        category: 'Investasi',
        date: '2 Des 2023',
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80',
        link: '#',
      },
      {
        id: 3,
        title: 'Checklist sebelum ajukan KPR pertama Anda',
        excerpt: 'Dokumen yang perlu disiapkan, rasio cicilan ideal, dan cara memanfaatkan pre-approval.',
        category: 'KPR',
        date: '30 Nov 2023',
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80',
        link: '#',
      },
    ];
  }
};

onMounted(async () => {
  await fetchPosts();
});
</script>
