<template>
  <div class="space-y-4">
    <div class="flex items-center gap-2">
      <NuxtLink to="/" class="text-sm underline">← Back</NuxtLink>
      <h2 class="text-xl font-semibold">Detail</h2>
    </div>

    <div v-if="loading">Loading...</div>
    <div v-else-if="error" class="text-red-600">{{ error }}</div>
    <div v-else-if="data" class="p-4 border rounded bg-white">
      <div class="mb-2"><span class="font-medium">Code:</span> {{ data.code }}</div>
      <div class="mb-2"><span class="font-medium">Original:</span> <a :href="data.original_url" target="_blank"
          class="underline text-blue-600">{{ data.original_url }}</a></div>
      <div class="mb-2"><span class="font-medium">Clicks:</span> {{ data.clicks ?? 0 }}</div>
      <div class="mb-2" v-if="data.expires_at"><span class="font-medium">Expires at:</span> {{ new
        Date(data.expires_at).toLocaleString() }}</div>
      <div class="flex gap-4 mt-6">
        <button @click="handleRedirect" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Visit Url
        </button>
        <button @click="remove" class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
          Delete
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ucGetDetail, ucDelete } from '~/usecase/urlUsecase'
import type { UrlEntity } from '~/domain/url'

const config = useRuntimeConfig()

const route = useRoute()
const code = route.params.code as string

const loading = ref(true)
const error = ref<string | null>(null)
const data = ref<UrlEntity | null>(null)

onMounted(async () => {
  try {
    data.value = await ucGetDetail(code)
  } catch (e: any) {
    error.value = e?.message ?? 'Gagal mengambil data'
  } finally {
    loading.value = false
  }
})

async function remove() {
  if (!confirm('Yakin hapus?')) return
  try {
    await ucDelete(code)
    navigateTo('/')
  } catch (e: any) {
    alert(e?.message ?? 'Gagal menghapus')
  }
}

function handleRedirect() {
  const url = `${config.public.apiBase}/${code}`
  return window.location.href = url
}
</script>
