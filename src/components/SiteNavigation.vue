<template>
  <header class="sticky top-0 bg-weather-primary shadow-weather z-50">
    <nav class="container flex justify-between items-center py-6 px-4">

      <RouterLink :to="{ name: 'home' }">
        <div class="flex items-center gap-3">
          <i class="fa-solid fa-cloud text-2xl text-weather-secondary"></i>
          <p class="text-xl">Weather Atlas</p>
        </div>
      </RouterLink>

      <div class="flex items-center gap-5">

        <i
          class="fa-solid fa-plus text-xl cursor-pointer hover:text-weather-secondary"
          @click="emitSave"
        ></i>

        <i
          class="fa-solid fa-circle-info text-xl cursor-pointer hover:text-weather-secondary"
          @click="toggleModal"
        ></i>

      </div>

      <BaseModal :modalActive="modalActive" @close-modal="toggleModal">

        <div class="text-black space-y-4">
          <h1 class="text-2xl font-bold">Weather Atlas</h1>

          <p>
            Search and save cities to track them instantly from your home page.
          </p>

          <p>
            Use the + button to save a city. Use the delete button in the saved cities list on the home page
            to remove it.
          </p>
        </div>

      </BaseModal>

    </nav>
  </header>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink, useRoute } from "vue-router";
import BaseModal from "./BaseModal.vue";

const route = useRoute();
const modalActive = ref(false);
const toggleModal = () => (modalActive.value = !modalActive.value);

const emit = defineEmits(["save-city"]);

const emitSave = () => {
  if (!route.query.lat || !route.query.lng) return;

  emit("save-city", {
    name: route.query.city,
    lat: route.query.lat,
    lng: route.query.lng,
  });
};
</script>