export function useApiBase() {
  const config = useRuntimeConfig()
  return config.public.apiBase as string
}
// helper untuk panggilan API dengan ofetch/$fetch
export function useApiFetch<T>(path: string, opts?: Parameters<typeof $fetch>[1]) {
  const base = useApiBase()
  return $fetch<T>(`${base}${path}`, { ...opts })
}
