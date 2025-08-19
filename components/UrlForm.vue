<template>
  <div class="bg-white p-6 rounded-2xl shadow-lg">
    <form @submit.prevent="onSubmit" class="space-y-3">
      <div>
        <label class="block text-sm font-medium mb-1">Original URL</label>
        <input v-model="original" type="url" placeholder="https://example.com/article"
          class="w-full border rounded px-3 py-2" required>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label class="block text-sm font-medium mb-1">Custom Alias (opsional)</label>
          <input v-model="alias" type="text" placeholder="mycode" class="w-full border rounded px-3 py-2">
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">TTL (jam, opsional)</label>
          <input v-model.number="ttl" type="number" min="1" max="87600" placeholder="24"
            class="w-full border rounded px-3 py-2">
        </div>
      </div>
      <div class="flex items-center gap-3">
        <button :disabled="loading"
          class="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700 disabled:opacity-50">Shorten</button>
        <span v-if="error" class="text-red-600 text-sm">{{ error }}</span>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ucCreateShortUrl } from '~/usecase/urlUsecase'
import type { CreateUrlResponse } from '~/domain/url'

const router = useRouter();

const emit = defineEmits<{ (e: 'created', data: CreateUrlResponse): void }>()

const original = ref('')
const alias = ref<string | null>(null)
const ttl = ref<number | null>(null)
const loading = ref(false)
const error = ref<string | null>(null)

async function onSubmit() {
  loading.value = true
  error.value = null
  try {
    const resp = await ucCreateShortUrl({
      original_url: original.value,
      custom_alias: alias.value || undefined,
      ttl_hours: ttl.value || undefined
    })
    emit('created', resp)
    router.push({
      path: `/detail/${resp.code}`
    })
  } catch (e: any) {
    error.value = e?.message ?? 'Gagal membuat short URL'
  } finally {
    loading.value = false
  }
}
</script>
