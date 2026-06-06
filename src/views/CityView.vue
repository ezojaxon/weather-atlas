<template>
  <div v-if="weather" class="flex flex-col items-center text-white px-4 pb-10">

    <h1 class="text-4xl mt-10 font-semibold">{{ route.query.city }}</h1>

    <div class="bg-weather-glass backdrop-blur-md rounded-2xl p-8 mt-6 w-full max-w-md text-center shadow-weather">

      <i class="text-6xl mb-4 fa-solid" :class="getIcon(weather.current.weathercode)"></i>

      <p class="text-7xl font-light">
        {{ Math.round(weather.current.temperature_2m) }}°
      </p>

      <p class="text-white/60 mt-2">Current conditions</p>

    </div>

    <hr class="w-full border-white/10 my-10" />

    <div class="w-full max-w-3xl">

      <h2 class="mb-3 font-semibold">Hourly Forecast</h2>

      <div class="flex gap-4 overflow-x-auto pb-3">

        <div
          v-for="(temp, i) in weather.hourly.temperature_2m.slice(0, 12)"
          :key="i"
          class="min-w-[80px] bg-weather-glass rounded-xl p-3 text-center"
        >
          <p class="text-xs">
            {{ weather.hourly.time[i].slice(11, 16) }}
          </p>

          <i class="fa-solid my-2" :class="getIcon(weather.hourly.weathercode[i])"></i>

          <p>{{ Math.round(temp) }}°</p>
        </div>

      </div>

    </div>

    <hr class="w-full border-white/10 my-10" />

    <div class="w-full max-w-3xl">

      <h2 class="mb-3 font-semibold">7 Day Forecast</h2>

      <div
        v-for="(temp, i) in weather.daily.temperature_2m_max"
        :key="i"
        class="flex justify-between items-center py-3 px-4 bg-weather-glass rounded-xl mb-2"
      >
        <p>{{ weather.daily.time[i] }}</p>

        <i class="fa-solid" :class="getIcon(weather.daily.weathercode[i])"></i>

        <p>
          {{ Math.round(temp) }}° / {{ Math.round(weather.daily.temperature_2m_min[i]) }}°
        </p>
      </div>

    </div>

  </div>
</template>

<script setup>
import axios from "axios";
import { useRoute } from "vue-router";
import { ref } from "vue";

const route = useRoute();
const weather = ref(null);

const getIcon = (code) => {
  if (code === 0) return "fa-sun";
  if (code <= 3) return "fa-cloud-sun";
  if (code <= 48) return "fa-smog";
  if (code <= 67) return "fa-cloud-rain";
  if (code <= 82) return "fa-cloud-showers-heavy";
  return "fa-cloud-bolt";
};

const loadWeather = async () => {
  const res = await axios.get("https://api.open-meteo.com/v1/forecast", {
    params: {
      latitude: route.query.lat,
      longitude: route.query.lng,
      current: "temperature_2m,weathercode",
      hourly: "temperature_2m,weathercode",
      daily: "temperature_2m_max,temperature_2m_min,weathercode",
      timezone: "auto",
    },
  });

  weather.value = res.data;
};

loadWeather();
</script>