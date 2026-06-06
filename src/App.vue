<template>
  <div class="min-h-screen bg-weather-gradient text-white flex flex-col">
    <SiteNavigation @save-city="saveCity" />
    <RouterView :saved-cities="savedCities" @remove-city="removeCity" />

    <div class="fixed top-4 left-1/2 -translate-x-1/2 space-y-2 z-50 w-full max-w-md px-4">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="px-4 py-3 rounded-xl shadow-weather text-white text-center animate-fade"
        :class="toast.type === 'success'
          ? 'bg-green-600/90'
          : 'bg-red-600/90'"
      >
        {{ toast.message }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { RouterView } from "vue-router";
import SiteNavigation from "./components/SiteNavigation.vue";

const savedCities = ref([]);
const toasts = ref([]);

const addToast = (message, type) => {
  const id = Date.now();
  toasts.value.push({ id, message, type });

  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id);
  }, 2200);
};

onMounted(() => {
  const data = localStorage.getItem("savedCities");
  if (data) savedCities.value = JSON.parse(data);
});

const saveCity = (city) => {
  const exists = savedCities.value.find(
    (c) => c.lat === city.lat && c.lng === city.lng
  );

  if (!exists) {
    savedCities.value.push(city);
    localStorage.setItem("savedCities", JSON.stringify(savedCities.value));
    addToast("🌤️ City added", "success");
  }
};

const removeCity = (city) => {
  savedCities.value = savedCities.value.filter(
    (c) => !(c.lat === city.lat && c.lng === city.lng)
  );

  localStorage.setItem("savedCities", JSON.stringify(savedCities.value));
  addToast("🗑️ City deleted", "error");
};
</script>

<style>
@keyframes fade {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade {
  animation: fade 0.2s ease-out;
}
</style>