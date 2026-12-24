export function fullName(user) {
  return `${user.firstName} ${user.lastName}`.trim()
}

export function initials(user) {
  return `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase()
}

export function locationLine(user) {
  return [user.address?.city, user.address?.country].filter(Boolean).join(', ')
}

const TONES = ['#1f6b4a', '#b5522a', '#2c4f73', '#8a5a12', '#5b3d78', '#0e6b66', '#8c3a4b', '#3d5a2e']

export function toneFor(label) {
  const text = label || 'Other'
  let hash = 0
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash + text.charCodeAt(i) * (i + 3)) % TONES.length
  }
  return TONES[hash]
}
