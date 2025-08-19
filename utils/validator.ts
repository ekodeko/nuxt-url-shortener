export function validateUrl(value: string): boolean {
  try {
    const u = new URL(value)
    return ['http:', 'https:'].includes(u.protocol)
  } catch {
    return false
  }
}
