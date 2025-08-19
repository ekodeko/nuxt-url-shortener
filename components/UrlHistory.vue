<template>
  <div class="bg-white p-6 rounded-2xl shadow-lg">
    <h2 class="text-2xl font-bold mb-4 text-gray-800">Riwayat URL</h2>

    <table class="w-full border-collapse">
      <thead>
        <tr class="bg-gray-100 text-left">
          <th class="p-3">Original URL</th>
          <th class="p-3">Short URL</th>
          <th class="p-3">Created At</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="url in urls" :key="url.id" class="border-t">
          <td class="p-3 truncate max-w-xs">{{ url.original_url }}</td>
          <td class="p-3">
            <a :href="url.short_url" target="_blank" class="text-primary underline">{{ url.short_url }}</a>
          </td>
          <td class="p-3 text-gray-500">{{ new Date(url.created_at).toLocaleString() }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { UrlEntity } from '~/domain/url'
import { repoGetDetail } from '~/repository/urlRepository'

const route = useRoute()

const urls = ref<UrlEntity | null>(null)
const code = route.params.code as string

onMounted(async () => {
  urls.value = await repoGetDetail(code)
})
</script>
