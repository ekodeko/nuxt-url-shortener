import type { CreateUrlRequest, CreateUrlResponse, UrlEntity } from '~/domain/url'
import { validateUrl } from '~/utils/validator'
import { repoCreateUrl, repoGetDetail, repoDelete,repoRedirect } from '~/repository/urlRepository'

export async function ucCreateShortUrl(req: CreateUrlRequest): Promise<CreateUrlResponse> {
  if (!validateUrl(req.original_url)) {
    throw new Error('Invalid URL')
  }
  if (req.custom_alias && !/^[a-zA-Z0-9]{3,16}$/.test(req.custom_alias)) {
    throw new Error('Custom alias harus alfanumerik 3-16 karakter')
  }
  if (req.ttl_hours && (req.ttl_hours < 1 || req.ttl_hours > 87600)) {
    throw new Error('TTL jam harus 1..87600')
  }
  return await repoCreateUrl(req)
}

export async function ucGetDetail(code: string): Promise<UrlEntity> {
  if (!code) throw new Error('Code kosong')
  return await repoGetDetail(code)
}

export async function ucDelete(code: string): Promise<void> {
  if (!code) throw new Error('Code kosong')
  return await repoDelete(code)
}

export async function ucGetRedirect(code: string): Promise<void> {
  if (!code) throw new Error('Code kosong')
  return await repoRedirect(code)
}