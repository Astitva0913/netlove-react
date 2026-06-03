import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Page1 from './pages/Page1'
import Page2 from './pages/Page2'
import Page3 from './pages/Page3'
import Page4 from './pages/Page4'
import HeartSplash from './components/HeartSplash'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [showSplash, setShowSplash] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [appData, setAppData] = useState({
    title: 'Our Love Story',
    page1Photos: ['', '', ''],
    message: 'Our love is eternal and beautiful...',
    fontSize: 24,
    fontFamily: 'Arial',
    fontColor: '#e91e63',
    fontWeight: false,
    fontStyle: false,
    page2Photos: ['', '', '', '', '', ''],
    brightness: 100,
    contrast: 100,
    saturation: 100,
    grayscale: 0,
    sepia: 0,
    gifSpeed: 500,
    gifPhotos: [],
    
    // Clothesline Poster Details
    posterTitle: 'Best Friends',
    posterTitleFont: "'Great Vibes', cursive",
    posterSubtitle: "We look perfect when we're together.",
    posterDate: '05. 09. 2019',
    themePhotos: ['', '', '', ''],
    
    // Page 4 Proposal Text
    proposeText: 'Will You Be Mine Forever? 💕',
    proposeDesc: 'Our love is a journey that starts at forever and ends at never. Will you make this promise with me?',
    proposalPhoto: ''
  })

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('netloveData')
    if (savedData) {
      try {
        setAppData(JSON.parse(savedData))
      } catch (err) {
        console.error('Error parsing netloveData from localStorage', err)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save data to localStorage whenever appData changes, but ONLY if we are in Edit Mode and loading has completed
  useEffect(() => {
    if (!editMode || !isLoaded) return
    try {
      localStorage.setItem('netloveData', JSON.stringify(appData))
    } catch (e) {
      console.warn('Storage quota exceeded, could not save all changes.', e)
    }
  }, [appData, editMode, isLoaded])

  const handleLogin = (mode) => {
    setEditMode(mode === 'edit')
    setIsAuthenticated(true)
    setShowSplash(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setEditMode(false)
    setCurrentPage(1)
  }

  const updateData = (newData) => {
    if (!editMode) return // Prevent updates in view mode
    setAppData(prevData => ({
      ...prevData,
      ...newData
    }))
  }

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber)
    window.scrollTo(0, 0)
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app">
      {showSplash && <HeartSplash onComplete={() => setShowSplash(false)} />}
      <div className="app-header">
        <div className="header-left">
          <h2 className="app-title">💕 NetLove</h2>
        </div>
        <div className="header-center">
          <span className={`mode-badge ${editMode ? 'edit-mode' : 'view-mode'}`}>
            {editMode ? '✏️ EDIT MODE' : '👁️ VIEW ONLY'}
          </span>
        </div>
        <div className="header-right">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="pages-container">
        {currentPage === 1 && (
          <Page1 
            data={appData} 
            updateData={updateData} 
            onNext={() => goToPage(2)}
            editMode={editMode}
          />
        )}
        {currentPage === 2 && (
          <Page2 
            data={appData} 
            updateData={updateData} 
            onNext={() => goToPage(3)}
            onBack={() => goToPage(1)}
            editMode={editMode}
          />
        )}
        {currentPage === 3 && (
          <Page3 
            data={appData} 
            updateData={updateData} 
            onNext={() => goToPage(4)}
            onBack={() => goToPage(2)}
            editMode={editMode}
          />
        )}
        {currentPage === 4 && (
          <Page4 
            data={appData} 
            updateData={updateData} 
            onBack={() => goToPage(3)}
            editMode={editMode}
          />
        )}
      </div>
    </div>
  )
}

export default App
