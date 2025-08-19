import type { CreateUrlRequest, CreateUrlResponse, UrlEntity } from '~/domain/url'
import { useApiFetch } from '~/composables/useApi'

export async function repoCreateUrl(payload: CreateUrlRequest): Promise<CreateUrlResponse> {
  return await useApiFetch<CreateUrlResponse>('/api/v1/urls', {
    method: 'POST',
    headers:{
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: payload
  })
}

export async function repoGetDetail(code: string): Promise<UrlEntity> {
  return await useApiFetch<UrlEntity>(`/api/v1/urls/${code}`, { method: 'GET' })
}

export async function repoDelete(code: string): Promise<void> {
  await useApiFetch(`/api/v1/urls/${code}`, { method: 'DELETE' })
}

export async function repoRedirect(code: string): Promise<void> {
  await useApiFetch(`/${code}`, { method: 'GET' })
}
