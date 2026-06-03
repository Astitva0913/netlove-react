import { useState, useRef } from 'react'
import { compressImage } from '../utils'
import '../styles/Page1.css'

export default function Page1({ data, updateData, onNext, editMode }) {
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const titleRef = useRef(null)
  const fileInputRefs = [useRef(null), useRef(null), useRef(null)]

  const handleTitleClick = () => {
    if (!editMode) return
    setIsEditingTitle(true)
    setTimeout(() => {
      if (titleRef.current) {
        titleRef.current.focus()
        // Premium UX: Place cursor at the end of the text when clicked
        const range = document.createRange()
        const selection = window.getSelection()
        range.selectNodeContents(titleRef.current)
        range.collapse(false)
        selection.removeAllRanges()
        selection.addRange(range)
      }
    }, 0)
  }

  const handleTitleBlur = () => {
    setIsEditingTitle(false)
    if (titleRef.current) {
      updateData({ title: titleRef.current.innerText })
    }
  }

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      titleRef.current?.blur()
    }
  }

  const handlePhotoUpload = (index, file) => {
    if (!editMode || !file) return
    
    const reader = new FileReader()
    reader.onload = (e) => {
      compressImage(e.target.result).then((compressedData) => {
        const newPhotos = [...data.page1Photos]
        newPhotos[index] = compressedData
        updateData({ page1Photos: newPhotos })
      })
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="page page1">
      <div className="love-background">
        <div className="hearts-animation">
          {['❤️', '💕', '💖', '💗', '💝'].map((heart, i) => (
            <span key={i} className={`heart heart-${i}`}>{heart}</span>
          ))}
        </div>

        <div className="page1-content">
          <h1
            ref={titleRef}
            className={`editable-title ${editMode ? 'editable' : 'view-only'}`}
            contentEditable={editMode && isEditingTitle}
            onBlur={handleTitleBlur}
            onKeyDown={handleTitleKeyDown}
            onClick={handleTitleClick}
            suppressContentEditableWarning
          >
            {data.title}
          </h1>
          <p className="subtitle">{editMode ? 'Click the title to edit it' : 'View Mode'}</p>

          <div className="photo-grid">
            {data.page1Photos.map((photo, index) => (
              <div
                key={index}
                className={`photo-slot ${editMode ? 'editable' : 'view-only'}`}
                onClick={() => editMode && fileInputRefs[index].current?.click()}
              >
                <input
                  ref={fileInputRefs[index]}
                  type="file"
                  accept="image/*"
                  className="photo-input"
                  onChange={(e) => handlePhotoUpload(index, e.target.files[0])}
                  disabled={!editMode}
                />
                {photo ? (
                  <img src={photo} alt={`Photo ${index + 1}`} />
                ) : (
                  <div className="photo-placeholder">
                    <span>📸</span>
                    <p>{editMode ? `Click to add photo ${index + 1}` : 'No photo'}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <button className="btn btn-next" onClick={onNext}>
            Next ➜
          </button>
        </div>
      </div>
    </div>
  )
}
