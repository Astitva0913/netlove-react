import { useState } from 'react'
import '../styles/Login.css'

export default function Login({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const EDIT_PASSWORD = '13052020'
  const VIEW_PASSWORD = '16092024'

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    const trimmedPassword = password.trim()

    if (trimmedPassword === EDIT_PASSWORD) {
      onLogin('edit')
    } else if (trimmedPassword === VIEW_PASSWORD) {
      onLogin('view')
    } else {
      setError('Invalid password. Please try again.')
      setPassword('')
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>💕 NetLove 💕</h1>
          <p>Your Love Story Awaits</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="password">Enter Password:</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="password-input"
                autoFocus
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn">
            Enter ➜
          </button>
        </form>

        <div className="login-footer">
          <p className="hint">🔐 Enter the password to access your love story</p>
        </div>
      </div>

      <div className="login-background">
        <div className="floating-hearts">
          {[...Array(15)].map((_, i) => (
            <span key={i} className={`heart heart-${i}`}>
              {['❤️', '💕', '💖', '💗', '💝'][i % 5]}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
