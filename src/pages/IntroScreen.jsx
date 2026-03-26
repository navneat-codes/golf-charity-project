import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ballVideo from '../assets/ball_video.mp4'

export default function IntroScreen() {
  const [phase, setPhase] = useState('idle')   // 'idle' | 'playing' | 'flipping'
  const videoRef = useRef(null)
  const navigate = useNavigate()
  const timerRef = useRef(null)
  const autoRef = useRef(null)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    vid.currentTime = 0
    vid.pause()

    // Auto-redirect after 12s if user never clicks — never get stuck
    autoRef.current = setTimeout(() => navigate('/home'), 12000)

    return () => {
      clearTimeout(timerRef.current)
      clearTimeout(autoRef.current)
    }
  }, [])

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.currentTime >= 4) {
      triggerFlip()
    }
  }

  const triggerFlip = () => {
    if (phase === 'flipping') return
    clearTimeout(timerRef.current)
    clearTimeout(autoRef.current)
    if (videoRef.current) videoRef.current.pause()
    setPhase('flipping')
    // Navigate to HOME (scrollable landing page) after flip
    setTimeout(() => navigate('/home'), 900)
  }

  const handleStart = () => {
    if (phase !== 'idle') return
    clearTimeout(autoRef.current)
    setPhase('playing')
    const vid = videoRef.current
    if (vid) {
      vid.currentTime = 0
      vid.play().catch(() => {})
    }
    // Hard 4-second cutoff
    timerRef.current = setTimeout(triggerFlip, 4000)
  }

  const handleSkip = (e) => {
    e.stopPropagation()
    triggerFlip()
  }

  return (
    <div className={`intro-wrapper${phase === 'flipping' ? ' flipping' : ''}`}>

      {/* Video always fills background */}
      <video
        ref={videoRef}
        src={ballVideo}
        className="intro-video"
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={triggerFlip}
      />

      {/* Overlay fades when video plays */}
      <div className={`splash-overlay${phase === 'playing' ? ' splash-overlay--hidden' : ''}`}>
        <div className="splash-ring splash-ring-1" />
        <div className="splash-ring splash-ring-2" />
        <div className="splash-ring splash-ring-3" />

        <div className="splash-content">
          <div className="splash-logo">
            <span className="splash-logo-icon">⛳</span>
          </div>

          <h1 className="splash-title">
            {/* "Let's Go" is readable on its own → "lf" completes "Golf" */}
            <span className="lgolf-lets">Let's </span>
            <span className="lgolf-go">Go</span>
            <span className="lgolf-lf">lf</span>
          </h1>

          <p className="splash-sub">Play golf. Win prizes. Change lives.</p>

          <button
            id="lets-golf-btn"
            className="lets-golf-btn"
            onClick={handleStart}
          >
            <span className="lets-golf-text">Let's Golf</span>
            <span className="lets-golf-arrow">›</span>
          </button>

          <p className="splash-hint">Click to watch the ball drop</p>
        </div>
      </div>

      {/* Skip button — always visible once loaded */}
      <button className="skip-btn" onClick={handleSkip}>
        Skip intro ›
      </button>

    </div>
  )
}
