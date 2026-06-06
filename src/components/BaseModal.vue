<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-show="modalActive" class="fixed inset-0 bg-black/50 flex justify-center items-start pt-24 px-4">

        <Transition name="scale">
          <div v-if="modalActive" class="bg-white p-6 rounded-xl max-w-lg w-full shadow-weather">
            <slot />
            <button class="mt-6 px-4 py-2 bg-weather-primary text-white rounded" @click="$emit('close-modal')">
              Close
            </button>
          </div>
        </Transition>

      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineProps({ modalActive: Boolean });
defineEmits(["close-modal"]);
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.scale-enter-active,
.scale-leave-active {
  transition: transform 0.2s;
}
.scale-enter-from,
.scale-leave-to {
  transform: scale(0.95);
}
</style>