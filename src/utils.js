// Scales images down to a maximum dimension and compresses them as JPEGs.
// This prevents LocalStorage from exceeding its 5MB quota and crashing the website.
export function compressImage(dataUrl, maxDimension = 800, quality = 0.7) {
  return new Promise((resolve) => {
    if (!dataUrl || !dataUrl.startsWith('data:image')) {
      resolve(dataUrl)
      return
    }
    
    const img = new Image()
    img.onload = function() {
      let width = img.width
      let height = img.height
      
      // Scale keeping aspect ratio
      if (width > height) {
        if (width > maxDimension) {
          height = Math.round((height * maxDimension) / width)
          width = maxDimension
        }
      } else {
        if (height > maxDimension) {
          width = Math.round((width * maxDimension) / height)
          height = maxDimension
        }
      }
      
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, width, height)
      
      // Output as highly compressed JPEG
      resolve(canvas.toDataURL('image/jpeg', quality))
    }
    img.onerror = function() {
      resolve(dataUrl)
    }
    img.src = dataUrl
  })
}
