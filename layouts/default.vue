<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <Navbar />
    <main class="flex-1 container mx-auto px-4 py-6">
      <slot />
    </main>
    <footer class="text-center py-4 text-gray-500">
      © 2025 URL Shortener 🚀
    </footer>
  </div>
</template>

<script setup lang="ts">
import Navbar from '~/components/Navbar.vue'
</script>
