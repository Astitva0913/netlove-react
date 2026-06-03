import { useRef, useState } from 'react'
import { compressImage } from '../utils'
import '../styles/Page4.css'

export default function Page4({ data, updateData, onBack, editMode }) {
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [isEditingDesc, setIsEditingDesc] = useState(false)
  
  const titleRef = useRef(null)
  const descRef = useRef(null)
  const fileInputRef = useRef(null)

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
      updateData({ proposeText: titleRef.current.innerText })
    }
  }

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      titleRef.current?.blur()
    }
  }

  const handleDescClick = () => {
    if (!editMode) return
    setIsEditingDesc(true)
    setTimeout(() => {
      if (descRef.current) {
        descRef.current.focus()
        // Place cursor at the end
        const range = document.createRange()
        const selection = window.getSelection()
        range.selectNodeContents(descRef.current)
        range.collapse(false)
        selection.removeAllRanges()
        selection.addRange(range)
      }
    }, 0)
  }

  const handleDescBlur = () => {
    setIsEditingDesc(false)
    if (descRef.current) {
      updateData({ proposeDesc: descRef.current.innerText })
    }
  }

  const handleDescKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      descRef.current?.blur()
    }
  }

  const handlePhotoClick = () => {
    if (!editMode) return
    fileInputRef.current?.click()
  }

  const handlePhotoChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        compressImage(event.target.result).then(compressedData => {
          updateData({ proposalPhoto: compressedData })
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const saveAllChanges = () => {
    updateData({}) // Trigger save
    alert('✨ Your beautiful creations have been saved successfully! 💕')
  }

  return (
    <div className="page page4">
      <div className="page4-content">
        <h2>✨ Proposal Studio ✨</h2>
        
        <div className="page4-grid-container">
          {/* Propose Illustration (Full screen/width) */}
          <div className="propose-illustration-panel">
            <div 
              className={`illustration-wrapper ${editMode ? 'editable' : ''}`}
              onClick={handlePhotoClick}
              style={{ cursor: editMode ? 'pointer' : 'default' }}
            >
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                onChange={handlePhotoChange} 
                style={{ display: 'none' }}
                disabled={!editMode}
              />
              {data.proposalPhoto ? (
                <img 
                  src={data.proposalPhoto} 
                  alt="Proposal Photo" 
                  className="propose-image" 
                />
              ) : (
                <div className={`propose-placeholder ${editMode ? 'editable' : ''}`}>
                  <span>📸</span>
                  <p>{editMode ? 'Click to add your photo' : 'Our Photo 💕'}</p>
                </div>
              )}
              <div className="propose-decorations">
                <span className="floating-heart heart-1">❤️</span>
                <span className="floating-heart heart-2">💖</span>
                <span className="floating-heart heart-3">💕</span>
                <span className="floating-heart heart-4">💝</span>
              </div>
            </div>
            <div className="propose-text-box">
              <h3
                ref={titleRef}
                className={`editable-proposal-title ${editMode ? 'editable' : 'view-only'}`}
                contentEditable={editMode && isEditingTitle}
                onBlur={handleTitleBlur}
                onKeyDown={handleTitleKeyDown}
                onClick={handleTitleClick}
                suppressContentEditableWarning
              >
                {data.proposeText || 'Will You Be Mine Forever? 💕'}
              </h3>
              <p
                ref={descRef}
                className={`editable-proposal-desc ${editMode ? 'editable' : 'view-only'}`}
                contentEditable={editMode && isEditingDesc}
                onBlur={handleDescBlur}
                onKeyDown={handleDescKeyDown}
                onClick={handleDescClick}
                suppressContentEditableWarning
              >
                {data.proposeDesc || 'Our love is a journey that starts at forever and ends at never. Will you make this promise with me?'}
              </p>
              {editMode && <span className="edit-hint">(Click title, description, or image slot to edit)</span>}
            </div>
          </div>
        </div>

        <div className="page4-footer">
          <button className="btn btn-back" onClick={onBack}>
            ← Back
          </button>
          {editMode && (
            <button className="btn btn-save" onClick={saveAllChanges}>
              💾 Save All
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
