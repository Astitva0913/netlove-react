import { useRef } from 'react'
import { compressImage } from '../utils'
import '../styles/Page2.css'

export default function Page2({ data, updateData, onNext, onBack, editMode }) {
  const fileInputRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)]

  const handleMessageChange = (e) => {
    if (!editMode) return
    updateData({ message: e.target.value })
  }

  const handlePhotoUpload = (index, file) => {
    if (!editMode || !file) return
    
    const reader = new FileReader()
    reader.onload = (e) => {
      compressImage(e.target.result).then((compressedData) => {
        const newPhotos = [...data.page2Photos]
        newPhotos[index] = compressedData
        updateData({ page2Photos: newPhotos })
      })
    }
    reader.readAsDataURL(file)
  }

  const hasPhotos = data.page2Photos.some(photo => photo)

  return (
    <div className="page page2">
      <div className="page2-container">
        {/* Left Half - Love Description */}
        <div className="love-description-section">
          <div className="description-content">
            <h2>💕 Our Love Story 💕</h2>
            <div className="message-box">
              <textarea
                value={data.message}
                onChange={handleMessageChange}
                placeholder={editMode ? "Write your love message here..." : ""}
                className={`love-message ${editMode ? 'editable' : 'view-only'}`}
                disabled={!editMode}
              />
            </div>
            <div className="love-decorations">
              <span>💖</span>
              <span>💕</span>
              <span>💗</span>
            </div>
          </div>
        </div>

        {/* Right Half - Photo Gallery */}
        <div className="photo-gallery-section">
          <h3>{editMode ? '📸 Add Photos (6 total)' : '📸 Photo Gallery'}</h3>
          
          {(!editMode && !hasPhotos) ? (
            <div className="no-photos-view">
              <p>No photos added to the gallery yet. 💕</p>
            </div>
          ) : (
            <div className="gallery-grid">
              {data.page2Photos.map((photo, index) => {
                if (editMode) {
                  return (
                    <div
                      key={index}
                      className="gallery-photo-slot editable"
                      onClick={() => fileInputRefs[index].current?.click()}
                    >
                      <input
                        ref={fileInputRefs[index]}
                        type="file"
                        accept="image/*"
                        className="upload-photo-input"
                        onChange={(e) => handlePhotoUpload(index, e.target.files[0])}
                      />
                      {photo ? (
                        <img src={photo} alt={`Photo ${index + 1}`} className="full-size-photo" />
                      ) : (
                        <div className="upload-placeholder">
                          <span>➕</span>
                          <p>Photo {index + 1}</p>
                        </div>
                      )}
                    </div>
                  )
                } else {
                  // View mode: only show slots that actually have images
                  if (!photo) return null
                  return (
                    <div key={index} className="gallery-photo-card">
                      <img src={photo} alt={`Photo ${index + 1}`} className="full-size-photo" />
                    </div>
                  )
                }
              })}
            </div>
          )}
        </div>
      </div>

      <div className="button-group page2-buttons">
        <button className="btn btn-back" onClick={onBack}>
          ← Back
        </button>
        <button className="btn btn-next" onClick={onNext}>
          Next ➜
        </button>
      </div>
    </div>
  )
}
