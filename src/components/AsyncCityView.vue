<template>
  <div></div>
</template>

<script setup>
import axios from "axios";
import { useRoute } from "vue-router";

const route = useRoute();

const getWeatherData = async () => {
  try {
    const weatherData = await axios.get(
      "https://api.open-meteo.com/v1/forecast",
      {
        params: {
          latitude: route.query.lat,
          longitude: route.query.lng,
          current_weather: true,
          hourly: "temperature_2m,weathercode,wind_speed_10m",
          timezone: "auto",
        },
      }
    );

    console.log(weatherData.data);
  } catch (error) {
    console.error(error);
  }
};

getWeatherData();
</script>