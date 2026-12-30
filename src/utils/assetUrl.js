export function assetUrl(path) {
  const value = String(path || '')
  if (/^https?:\/\//.test(value)) return value

  const menuIndex = value.indexOf('menu/')
  const cleanPath = menuIndex >= 0 ? value.slice(menuIndex) : value.replace(/^\//, '')
  return `${import.meta.env.BASE_URL}${cleanPath}`
}
