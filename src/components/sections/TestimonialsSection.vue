<template>
  <section id="testimonials" class="section-container bg-slate-50 rounded-[32px]">
    <div class="text-center max-w-2xl mx-auto mb-10">
      <p class="text-sm font-semibold text-secondary uppercase tracking-wide">Kata Mereka</p>
      <h2 class="text-3xl font-bold text-slate-900">{{ data.title }}</h2>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        v-for="item in data.items"
        :key="item.name"
        class="p-6 rounded-2xl bg-white border border-slate-100 shadow-md space-y-3"
      >
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <i class="fa-solid fa-user"></i>
          </div>
          <div>
            <p class="font-semibold text-slate-900">{{ item.name }}</p>
            <p class="text-xs text-slate-500">{{ item.role }}</p>
          </div>
        </div>
        <p class="text-sm text-slate-700 leading-relaxed">"{{ item.quote }}"</p>
        <div class="flex items-center gap-1 text-secondary">
          <i v-for="star in 5" :key="star" class="fa-solid fa-star text-xs"></i>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
/* global defineProps */
defineProps({
  data: {
    type: Object,
    default: () => ({
      title: 'Kata Mereka',
      items: [
        {
          name: 'Nadia, Profesional',
          role: 'Pembeli Apartemen',
          quote: 'Proses cari apartemen jadi jauh lebih mudah. Tim Senyaman responsif dan transparan.',
        },
        {
          name: 'Reza, Investor',
          role: 'Pembeli Rumah Sewa',
          quote: 'Dibantu pilih rumah dengan yield sewa bagus. Semua data disiapkan lengkap.',
        },
        {
          name: 'Sari, Founder',
          role: 'Pemilik Properti',
          quote: 'Listing saya cepat laku karena difoto profesional dan dipromosikan ke jaringan mereka.',
        },
      ],
    }),
  },
});
</script>
