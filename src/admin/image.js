// Crop to centered square, resize to 400px, return a JPEG File (~30-60KB) ready to upload as multipart
export function compressImage(file, size = 400, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error('Please choose an image file'))
    if (file.size > 10 * 1024 * 1024) return reject(new Error('Image is too large (max 10MB)'))
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const side = Math.min(img.width, img.height)
      const c = document.createElement('canvas'); c.width = c.height = size
      c.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size)
      URL.revokeObjectURL(url)
      c.toBlob((blob) => (blob ? resolve(new File([blob], 'profile.jpg', { type: 'image/jpeg' })) : reject(new Error('Could not process image'))), 'image/jpeg', quality)
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not read this image')) }
    img.src = url
  })
}
