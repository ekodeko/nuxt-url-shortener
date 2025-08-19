export interface UrlEntity {
  code: string
  original_url: string
  short_url: string
  expires_at?: string | null
  clicks?: number
  created_at?: string
  updated_at?: string
}
export interface CreateUrlRequest {
  original_url: string
  custom_alias?: string | null
  ttl_hours?: number | null
}
export interface CreateUrlResponse {
  code: string
  short_url: string
  original_url: string
  expires_at?: string | null
}
