<template>
  <main class="section-container pt-28">
    <div class="max-w-3xl mb-8">
      <p class="text-sm font-semibold text-primary uppercase tracking-wide">Bantuan</p>
      <h1 class="text-4xl font-bold text-slate-900 mb-3">FAQ & Pusat Bantuan</h1>
      <p class="text-slate-600">
        Temukan jawaban cepat seputar layanan Senyaman Living Property. Jika belum menemukan jawaban, hubungi tim kami.
      </p>
    </div>
    <div class="bg-white border border-slate-100 rounded-2xl shadow-md divide-y divide-slate-100">
      <div v-for="(item, idx) in faqs" :key="item.question" class="p-5">
        <button class="w-full text-left flex items-center justify-between gap-4" @click="toggle(idx)">
          <div>
            <p class="font-semibold text-slate-900">{{ item.question }}</p>
            <p v-if="openIndex === idx" class="text-sm text-slate-600 mt-2">{{ item.answer }}</p>
          </div>
          <i
            class="fa-solid fa-chevron-down text-sm text-slate-500 transition"
            :class="{ 'rotate-180': openIndex === idx }"
          ></i>
        </button>
      </div>
    </div>
    <div class="mt-8 bg-primary text-white rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div>
        <p class="text-sm uppercase tracking-wide font-semibold">Masih butuh bantuan?</p>
        <h2 class="text-2xl font-bold">Chat WhatsApp admin untuk respon cepat</h2>
      </div>
      <a :href="whatsappLink" target="_blank" rel="noreferrer" class="btn-secondary bg-white text-primary">
        <i class="fa-brands fa-whatsapp mr-2"></i>
        Chat Sekarang
      </a>
    </div>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue';

/* global defineProps */
const props = defineProps({
  settings: {
    type: Object,
    default: () => ({}),
  },
});

const faqs = [
  {
    question: 'Bagaimana cara menjadwalkan viewing?',
    answer: 'Pilih properti yang diminati lalu isi form appointment. Admin akan menghubungi Anda untuk konfirmasi jadwal.',
  },
  {
    question: 'Apakah ada biaya konsultasi?',
    answer: 'Konsultasi gratis. Kami hanya mengenakan biaya sesuai ketentuan transaksi dan transparan.',
  },
  {
    question: 'Bank apa saja yang bekerja sama untuk KPR?',
    answer: 'Kami bermitra dengan berbagai bank nasional dan swasta. Tim kami akan mencarikan opsi terbaik.',
  },
];

const openIndex = ref(null);
const toggle = (idx) => {
  openIndex.value = openIndex.value === idx ? null : idx;
};

const whatsappLink = computed(() => {
  const number = props.settings?.whatsapp || '628123456789';
  return `https://wa.me/${number}`;
});
</script>
