<template>
  <main class="section-container pt-28">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      <div class="space-y-6">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
          <i class="fa-solid fa-headset"></i>
          Hubungi Kami
        </div>
        <h1 class="text-4xl font-bold text-slate-900">Konsultasi Gratis untuk Hunian Terbaik</h1>
        <p class="text-slate-600">
          Sampaikan kebutuhan Anda, tim Senyaman Living Property siap membantu mencari properti terbaik dan menjadwalkan viewing.
        </p>
        <div class="space-y-3 text-sm text-slate-700">
          <div class="flex items-center gap-3">
            <i class="fa-solid fa-location-dot text-primary"></i>
            <span>Jl. Senyaman No. 8, Jakarta Selatan</span>
          </div>
          <div class="flex items-center gap-3">
            <i class="fa-solid fa-phone text-primary"></i>
            <a href="tel:+628123456789" class="text-primary font-semibold">+62 812-3456-789</a>
          </div>
          <div class="flex items-center gap-3">
            <i class="fa-solid fa-envelope text-primary"></i>
            <a href="mailto:hello@senyamanliving.id" class="text-primary font-semibold">hello@senyamanliving.id</a>
          </div>
          <div class="flex items-center gap-3">
            <i class="fa-brands fa-whatsapp text-primary"></i>
            <a :href="whatsappLink" target="_blank" rel="noreferrer" class="text-primary font-semibold">
              Chat WhatsApp Admin
            </a>
          </div>
        </div>
        <div class="rounded-2xl overflow-hidden shadow-md border border-slate-100">
          <iframe
            class="w-full h-72"
            loading="lazy"
            allowfullscreen
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.27299760741!2d106.81498617517213!3d-6.227002761022892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3efc76d9b1d%3A0x6b5a0a67e693deb3!2sJakarta%20Selatan!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
          ></iframe>
        </div>
      </div>

      <div class="space-y-6">
        <form class="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 space-y-4">
          <div class="flex items-center gap-2">
            <span class="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold">Appointment Viewing</span>
            <span class="text-xs text-slate-500">Pilih jadwal kunjungan properti</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label class="text-sm text-slate-700">
              Nama Lengkap
              <input type="text" placeholder="Nama Anda" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </label>
            <label class="text-sm text-slate-700">
              Nomor HP
              <input type="tel" placeholder="08xxxxxxxxxx" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </label>
            <label class="text-sm text-slate-700">
              Pilih Properti
              <select class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option v-for="option in propertyOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </label>
            <label class="text-sm text-slate-700">
              Jadwal Tanggal
              <input type="date" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </label>
            <label class="text-sm text-slate-700">
              Jam
              <input type="time" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </label>
            <label class="text-sm text-slate-700">
              Email (opsional)
              <input type="email" placeholder="email@contoh.com" class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </label>
          </div>
          <label class="text-sm text-slate-700">
            Catatan
            <textarea rows="3" placeholder="Preferensi khusus, kebutuhan kamar, budget, dsb." class="mt-1 w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"></textarea>
          </label>
          <button type="button" class="btn-primary w-full justify-center">
            Kirim Permintaan Viewing
          </button>
        </form>
        <div class="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-sm text-slate-700">
          <div class="flex items-center gap-2 font-semibold text-slate-900 mb-2">
            <i class="fa-solid fa-circle-info text-primary"></i>
            Respons Cepat
          </div>
          <p>Admin akan menghubungi Anda via WhatsApp untuk konfirmasi jadwal dan pilihan properti.</p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue';

/* global defineProps */
const props = defineProps({
  settings: {
    type: Object,
    default: () => ({}),
  },
});

const propertyOptions = [
  'Apartemen Sudirman Suites',
  'Rumah Taman Surya',
  'Cluster Emerald',
  'Soho Creative Hub',
];

const whatsappLink = computed(() => {
  const number = props.settings?.whatsapp || '628123456789';
  return `https://wa.me/${number}`;
});
</script>
