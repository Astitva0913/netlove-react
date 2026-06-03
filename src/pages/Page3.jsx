import { useRef } from 'react'
import { compressImage } from '../utils'
import '../styles/Page3.css'

export default function Page3({ data, updateData, onNext, onBack, editMode }) {
  const themeInputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)]

  // Handle Clothesline Theme Poster photo upload
  const handlePosterPhotoUpload = (index, file) => {
    if (!editMode || !file) return
    const reader = new FileReader()
    reader.onload = (e) => {
      compressImage(e.target.result).then((compressedData) => {
        const newThemePhotos = [...(data.themePhotos || ['', '', '', ''])]
        newThemePhotos[index] = compressedData
        updateData({ themePhotos: newThemePhotos })
      })
    }
    reader.readAsDataURL(file)
  }

  // Download Theme Poster Canvas Export
  const downloadThemePoster = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 1200
    canvas.height = 900
    const ctx = canvas.getContext('2d')
    
    // Fill white background
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    // Draw black outer frame
    ctx.lineWidth = 36
    ctx.strokeStyle = '#1a1a1a'
    ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36)
    
    // Draw Title text
    const titleText = data.posterTitle || 'Best Friends'
    const titleFont = data.posterTitleFont || "'Great Vibes', cursive"
    ctx.fillStyle = '#1a1a1a'
    ctx.textAlign = 'center'
    ctx.font = `80px ${titleFont}`
    ctx.fillText(titleText, 600, 150)
    
    // Draw Subtitle & Date
    const subtitleText = data.posterSubtitle || ''
    ctx.font = "normal 500 24px 'Montserrat', sans-serif"
    ctx.fillText(subtitleText, 600, 740)
    
    const dateText = data.posterDate || ''
    ctx.font = "normal 500 18px 'Montserrat', sans-serif"
    ctx.fillStyle = '#666666'
    ctx.fillText(dateText, 600, 790)
    
    // Draw brown clothesline curve
    ctx.beginPath()
    ctx.moveTo(50, 320)
    ctx.quadraticCurveTo(600, 440, 1150, 320)
    ctx.strokeStyle = '#795548'
    ctx.lineWidth = 6
    ctx.stroke()
    
    // Load poster slot previews from state
    const themePhotos = data.themePhotos || ['', '', '', '']
    const imagePromises = themePhotos.map(src => {
      return new Promise((resolve) => {
        if (!src) {
          resolve(null)
          return
        }
        const img = new Image()
        img.onload = () => resolve(img)
        img.onerror = () => resolve(null)
        img.src = src
      })
    })
    
    Promise.all(imagePromises).then((images) => {
      const configs = [
        { x: 220, y: 360, angle: -7 * Math.PI / 180 },
        { x: 470, y: 390, angle: 5 * Math.PI / 180 },
        { x: 730, y: 395, angle: -3 * Math.PI / 180 },
        { x: 980, y: 375, angle: 6 * Math.PI / 180 }
      ]
      
      const pw = 190
      const ph = 230
      
      images.forEach((img, idx) => {
        const config = configs[idx]
        
        ctx.save()
        ctx.translate(config.x, config.y)
        ctx.rotate(config.angle)
        
        // Add card drop shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.15)'
        ctx.shadowBlur = 15
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 8
        
        // Draw Polaroid Card Background
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(-pw/2, -ph/2, pw, ph)
        
        // Turn off shadows
        ctx.shadowColor = 'transparent'
        
        // Inner Card border
        ctx.strokeStyle = '#eaeaea'
        ctx.lineWidth = 1
        ctx.strokeRect(-pw/2, -ph/2, pw, ph)
        
        // Draw Photo inside Card
        const iw = 170
        const ih = 160
        const ix = -iw / 2
        const iy = -ph / 2 + 10
        
        if (img) {
          ctx.drawImage(img, ix, iy, iw, ih)
          ctx.strokeStyle = '#dddddd'
          ctx.lineWidth = 1
          ctx.strokeRect(ix, iy, iw, ih)
        } else {
          // Light grey placeholder
          ctx.fillStyle = '#f5f5f5'
          ctx.fillRect(ix, iy, iw, ih)
          ctx.strokeStyle = '#d1c4e9'
          ctx.lineWidth = 1
          ctx.strokeRect(ix, iy, iw, ih)
          
          // Draw camera emoji
          ctx.fillStyle = '#b39ddb'
          ctx.font = '40px Arial'
          ctx.textAlign = 'center'
          ctx.fillText('📸', 0, iy + ih/2 + 15)
        }
        
        // Draw Wooden Peg Clip
        ctx.save()
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)'
        ctx.shadowBlur = 4
        ctx.shadowOffsetX = 1
        ctx.shadowOffsetY = 2
        
        const pinW = 14
        const pinH = 45
        const pinGrad = ctx.createLinearGradient(-pinW/2, -ph/2 - 15, pinW/2, -ph/2 - 15)
        pinGrad.addColorStop(0, '#d7ccc8')
        pinGrad.addColorStop(1, '#a1887f')
        ctx.fillStyle = pinGrad
        ctx.fillRect(-pinW/2, -ph/2 - 15, pinW, pinH)
        ctx.restore()
        
        ctx.restore()
      })
      
      // Save poster
      const link = document.createElement('a')
      link.download = `${titleText.toLowerCase().replace(/\s+/g, '-')}-poster.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    })
  }

  const themePhotos = data.themePhotos || ['', '', '', '']

  return (
    <div className="page page3">
      <div className="page3-content">
        <h2>🖼️ Clothesline Theme Poster Creator 🖼️</h2>
        <p className="page3-subtitle">Design a beautiful hanging clothesline memories poster</p>

        <div className="theme-poster-editor">
          <div className="editor-controls-panel">
            <h3>Theme Poster Settings</h3>
            
            <div className="control-group">
              <label htmlFor="posterTitle">Title Text:</label>
              <input 
                type="text" 
                id="posterTitle" 
                value={data.posterTitle} 
                onChange={(e) => editMode && updateData({ posterTitle: e.target.value })}
                placeholder="e.g. Best Friends"
                disabled={!editMode}
              />
            </div>

            <div className="control-group">
              <label htmlFor="posterTitleFont">Title Font:</label>
              <select 
                id="posterTitleFont"
                value={data.posterTitleFont}
                onChange={(e) => editMode && updateData({ posterTitleFont: e.target.value })}
                disabled={!editMode}
              >
                <option value="'Great Vibes', cursive">Great Vibes</option>
                <option value="'Dancing Script', cursive">Dancing Script</option>
                <option value="'Playball', cursive">Playball</option>
              </select>
            </div>

            <div className="control-group">
              <label htmlFor="posterSubtitle">Subtitle Text:</label>
              <input 
                type="text" 
                id="posterSubtitle" 
                value={data.posterSubtitle} 
                onChange={(e) => editMode && updateData({ posterSubtitle: e.target.value })}
                placeholder="e.g. We look perfect when we're together."
                disabled={!editMode}
              />
            </div>

            <div className="control-group">
              <label htmlFor="posterDate">Date:</label>
              <input 
                type="text" 
                id="posterDate" 
                value={data.posterDate} 
                onChange={(e) => editMode && updateData({ posterDate: e.target.value })}
                placeholder="e.g. 05. 09. 2019"
                disabled={!editMode}
              />
            </div>

            <div className="control-group" style={{ marginTop: '20px' }}>
              <button 
                className="btn btn-save" 
                onClick={downloadThemePoster}
                style={{ width: '100%' }}
              >
                ⬇️ Download Theme Poster
              </button>
            </div>
          </div>

          {/* Poster Live Canvas Preview */}
          <div className="poster-preview-container">
            <div className="poster-canvas" id="posterCanvasElement">
              <div 
                className="poster-title-text" 
                style={{ fontFamily: data.posterTitleFont }}
              >
                {data.posterTitle || 'Best Friends'}
              </div>
              
              <div className="clothesline-container">
                {/* Wavy clothesline line */}
                <svg className="clothesline-svg" viewBox="0 0 600 100" preserveAspectRatio="none">
                  <path d="M 0,30 Q 150,80 300,50 T 600,40" fill="none" stroke="#795548" strokeWidth="3" strokeLinecap="round"></path>
                </svg>

                {/* Hanging polaroids */}
                <div className="hanging-polaroids">
                  {themePhotos.map((photo, index) => (
                    <div 
                      key={index} 
                      className={`hanging-item hanging-slot-${index + 1}`}
                      onClick={() => editMode && themeInputRefs[index].current?.click()}
                    >
                      <div className="wooden-pin"></div>
                      <div className="polaroid-card">
                        <input 
                          ref={themeInputRefs[index]}
                          type="file" 
                          accept="image/*" 
                          className="theme-photo-input" 
                          onChange={(e) => handlePosterPhotoUpload(index, e.target.files[0])}
                          style={{ display: 'none' }}
                          disabled={!editMode}
                        />
                        {photo ? (
                          <img src={photo} alt={`Poster Photo ${index + 1}`} className="polaroid-preview" />
                        ) : (
                          <div className="polaroid-placeholder">
                            <span>📸</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="poster-footer-text">
                <div className="poster-subtitle-text">{data.posterSubtitle}</div>
                <div className="poster-date-text">{data.posterDate}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="page3-footer">
          <button className="btn btn-back" onClick={onBack}>
            ← Back
          </button>
          <button className="btn btn-next" onClick={onNext}>
            Next ➜
          </button>
        </div>
      </div>
    </div>
  )
}
