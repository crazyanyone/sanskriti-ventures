/** Replace known-dead Unsplash IDs so live catalog rows keep working. */
const REPLACEMENTS: Record<string, string> = {
  'photo-1565026057447-bc90a1d1e8e8':
    'photo-1473625247510-8ceb1760943f',
  'photo-1624222247344-550fb60583fd':
    'photo-1617137968427-85924c800a22',
  'photo-1609091839311-b9b3c4a2a5e0':
    'photo-1609091839311-d5365f9ff1c5',
  'photo-1513519245088-0e12902e35a6':
    'photo-1616486338812-3dadae4b4ace',
  'photo-1597481499750-3e6b22627149':
    'photo-1544816155-12df9643f363',
}

export function resolveCatalogImage(url: string): string {
  if (!url) return url
  for (const [dead, live] of Object.entries(REPLACEMENTS)) {
    if (url.includes(dead)) return url.replace(dead, live)
  }
  return url
}
