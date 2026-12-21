/** Compress / resize an image for catalog storage (data URL or upload blob). */

export async function fileToCatalogImage(
  file: File,
  options: { maxWidth?: number; quality?: number } = {},
): Promise<string> {
  const { dataUrl } = await fileToCatalogUpload(file, options)
  return dataUrl
}

export async function fileToCatalogUpload(
  file: File,
  options: { maxWidth?: number; quality?: number } = {},
): Promise<{
  dataUrl: string
  blob: Blob
  contentType: string
  extension: string
}> {
  const maxWidth = options.maxWidth ?? 1200
  const quality = options.quality ?? 0.78

  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file.')
  }

  if (file.size > 8 * 1024 * 1024) {
    throw new Error('Image must be under 8 MB.')
  }

  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxWidth / bitmap.width)
  const width = Math.round(bitmap.width * scale)
  const height = Math.round(bitmap.height * scale)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Could not process image.')
  ctx.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  const usePng = file.type === 'image/png'
  const contentType = usePng ? 'image/png' : 'image/jpeg'
  const extension = usePng ? 'png' : 'jpg'
  const dataUrl = canvas.toDataURL(contentType, quality)

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (!result) reject(new Error('Could not process image.'))
        else resolve(result)
      },
      contentType,
      quality,
    )
  })

  return { dataUrl, blob, contentType, extension }
}

export async function dataUrlToBlob(dataUrl: string): Promise<{
  blob: Blob
  contentType: string
  extension: string
}> {
  const res = await fetch(dataUrl)
  const blob = await res.blob()
  const contentType = blob.type || 'image/jpeg'
  const extension = contentType.includes('png') ? 'png' : 'jpg'
  return { blob, contentType, extension }
}
