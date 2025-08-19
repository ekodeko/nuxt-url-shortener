<!-- <template>
  <div>
    <UrlForm @created="onCreated" />
    <div v-if="result" class="mt-6 p-4 border rounded bg-white">
      <p class="font-medium mb-1">Short URL:</p>
      <a :href="result.short_url" class="text-blue-600 underline" target="_blank">{{ result.short_url }}</a>
      <div class="text-sm opacity-70 mt-2">
        <div>Original: {{ result.original_url }}</div>
        <div v-if="result.expires_at">Expires at: {{ new Date(result.expires_at).toLocaleString() }}</div>
      </div>
      <div class="mt-4 flex gap-3">
        <NuxtLink :to="`/detail/${result.code}`" class="text-sm underline">Lihat Detail</NuxtLink>
        <button @click="copy" class="text-sm px-3 py-1 border rounded hover:bg-gray-50">Copy</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import UrlForm from '~/components/UrlForm.vue'
import type { CreateUrlResponse } from '~/domain/url'

const result = ref<CreateUrlResponse | null>(null)
function onCreated(res: CreateUrlResponse) { result.value = res }
async function copy() {
  if (!result.value) return
  await navigator.clipboard.writeText(result.value.short_url)
}
</script> -->


<template>
  <UrlForm />
</template>