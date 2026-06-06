<template>
  <main class="max-w-2xl mx-auto px-4 pt-8">

    <div class="mb-6">
      <h2 class="text-lg mb-3">Saved Cities</h2>

      <div v-if="savedCities.length" class="space-y-2">

        <div
          v-for="city in savedCities"
          :key="city.lat"
          class="flex justify-between items-center bg-weather-glass p-4 rounded-xl cursor-pointer hover:bg-white/10 transition"
          @click="goToCity(city)"
        >

          <p class="font-medium">
            {{ city.name }}
          </p>

          <button
            class="text-red-400 hover:text-red-500 z-10"
            @click.stop="$emit('remove-city', city)"
          >
            ✕
          </button>

        </div>

      </div>

      <p v-else class="text-white/50 text-sm">
        No saved cities yet
      </p>
    </div>

    <div class="relative bg-weather-glass p-4 rounded-xl">

      <i class="fa-solid fa-magnifying-glass absolute left-6 top-1/2 -translate-y-1/2 text-white/60"></i>

      <input
        v-model="searchQuery"
        @input="getSearchResults"
        placeholder="Search cities..."
        class="w-120px pl-12 pr-4 py-4 bg-weather-card/60 rounded-xl text-white outline-none"
      />

    </div>

    <ul v-if="searchResults.length" class="mt-4 space-y-2">

      <li
        v-for="place in searchResults"
        :key="place.place_id"
        @click="previewCity(place)"
        class="p-4 bg-weather-glass rounded-xl cursor-pointer hover:bg-white/10"
      >
        {{ place.display_name }}
      </li>

    </ul>

  </main>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

defineProps(["savedCities"]);
defineEmits(["remove-city"]);

const router = useRouter();

const searchQuery = ref("");
const searchResults = ref([]);
const timeout = ref(null);

const previewCity = (place) => {
  router.push({
    path: "/weather",
    query: {
      city: place.display_name.split(",")[0],
      lat: place.lat,
      lng: place.lon,
    },
  });
};

const goToCity = (city) => {
  router.push({
    path: "/weather",
    query: {
      city: city.name,
      lat: city.lat,
      lng: city.lng,
    },
  });
};

const getSearchResults = () => {
  clearTimeout(timeout.value);

  timeout.value = setTimeout(async () => {
    if (!searchQuery.value) return (searchResults.value = []);

    const res = await axios.get("https://nominatim.openstreetmap.org/search", {
      params: {
        q: searchQuery.value,
        format: "json",
        limit: 6,
      },
    });

    searchResults.value = res.data;
  }, 300);
};
</script>