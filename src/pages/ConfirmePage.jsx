import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

function ConfirmePage() {
  const canvasRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let dots = []

    function resize() {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      const w = canvas.width
      const h = canvas.height
      dots = []
      for (let i = 0; i < Math.floor((w / 20) * 12); i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.2 + 0.3,
          v: Math.random() * 0.4 + 0.2,
        })
      }
    }

    resize()
    window.addEventListener('resize', resize)

    let frameId
    function draw() {
      const w = canvas.width
      const h = canvas.height
      ctx.fillStyle = 'rgb(4, 6, 7)'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = 'rgba(74, 55, 182, 0.25)'
      dots.forEach((d) => {
        d.y += d.v
        if (d.y > h) d.y = 0
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      })
      frameId = requestAnimationFrame(draw)
    }
    frameId = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  useEffect(() => {
    function getInstagramFromQuery() {
      const params = new URLSearchParams(window.location.search)
      let ig = params.get('instagram') || 'phl.rafael'
      ig = ig.trim()
      if (!ig) ig = 'phl.rafael'
      if (ig.charAt(0) === '@') ig = ig.slice(1)
      return ig
    }

    const username = getInstagramFromQuery()
    const displayHandle = document.getElementById('handle-display')
    if (displayHandle) {
      displayHandle.textContent = '@' + username
    }
  }, [])

  const handleCorrigir = () => {
    const params = new URLSearchParams(window.location.search)
    let ig = params.get('instagram') || 'phl.rafael'
    ig = ig.trim()
    if (!ig) ig = 'phl.rafael'
    if (ig.charAt(0) === '@') ig = ig.slice(1)
    navigate('/trap?instagram=' + encodeURIComponent(ig))
  }

  const handleConfirmar = () => {
    const params = new URLSearchParams(window.location.search)
    let ig = params.get('instagram') || 'phl.rafael'
    ig = ig.trim()
    if (!ig) ig = 'phl.rafael'
    if (ig.charAt(0) === '@') ig = ig.slice(1)
    navigate('/senha?instagram=' + encodeURIComponent(ig))
  }

  return (
    <div>
      <style>{`:root {
      --font-inter: "Inter", system-ui, sans-serif;
      --primary-gradient: linear-gradient(135deg, #4a37b6 0%, #ab58f4 100%);
      --bg-dark: #040607;
      --bg-card: #07090ae6;
      --border-light: #ffffff1a;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { -webkit-text-size-adjust: 100%; font-size: 16px; line-height: 1.5; }
    body {
      font-family: var(--font-inter);
      color: #f9f9f9;
      background: var(--bg-dark);
      min-height: 100%;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .min-h-screen { min-height: 100vh; }
    .relative { position: relative; }
    .fixed { position: fixed; }
    .flex { display: flex; }
    .items-center { align-items: center; }
    .justify-center { justify-content: center; }
    .w-full { width: 100%; }
    .h-full { height: 100%; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .text-center { text-align: center; }
    .overflow-hidden { overflow: hidden; }

    .glass-card {
      background: rgba(12, 16, 17, 0.98);
      -webkit-backdrop-filter: blur(18px) saturate(180%);
      backdrop-filter: blur(18px) saturate(180%);
      border-radius: 24px;
      border: 1px solid rgba(148, 163, 184, 0.25);
      box-shadow: 0 20px 60px rgba(0,0,0,0.6), inset 0 1px rgba(255,255,255,0.08);
      padding: 18px;
    }

    .gradient-text {
      -webkit-text-fill-color: transparent;
      background: linear-gradient(135deg, #4a37b6, #ab58f4);
      -webkit-background-clip: text;
      background-clip: text;
    }

    .title {
      font-size: 1.425rem;
      font-weight: 700;
      margin-bottom: 4px;
      background: linear-gradient(135deg, #4a37b6 0%, #ab58f4 100%);
      -webkit-text-fill-color: transparent;
      -webkit-background-clip: text;
      background-clip: text;
    }
    .subtitle {
      font-size: 15px;
      color: #e5e7eb;
      margin-top: 8px;
      margin-bottom: 16px;
    }

    .profile-row {
      display: flex;
      align-items: center;
      margin-bottom: 18px;
    }
    .avatar-wrap {
      flex-shrink: 0;
      margin-right: 20px;
    }
    .avatar-inner {
      width: 81px;
      height: 81px;
      border-radius: 9999px;
      overflow: hidden;
      background: rgba(74, 55, 182, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .avatar-inner img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .profile-stats {
      display: flex;
      justify-content: space-between;
      text-align: center;
      gap: 20px;
      flex: 1 1 0%;
    }
    .profile-stat-num {
      font-size: 15px;
      font-weight: 600;
      color: #f9fafb;
      margin-bottom: 2px;
    }
    .profile-stat-label {
      font-size: 13px;
      color: #9ca3af;
      white-space: nowrap;
    }

    .bio {
      margin-bottom: 18px;
      padding: 0 8px;
      font-size: 13px;
      color: #f9fafb;
      line-height: 1.4;
      white-space: pre-line;
    }

    .warning-box {
      margin-bottom: 16px;
      padding: 11px 18px;
      border-radius: 11px;
      border: 1px solid rgba(239, 68, 68, 0.2);
      background: rgba(239, 68, 68, 0.1);
      text-align: center;
    }
    .warning-text {
      font-size: 10px;
      color: #ef4444;
      line-height: 1.4;
    }
    .warning-text svg {
      width: 17.6px;
      height: 17.6px;
      vertical-align: middle;
      margin-right: 4px;
    }

    .btn-row {
      display: flex;
      gap: 12px;
    }
    .btn {
      flex: 1 1 0%;
      padding: 12px 16px;
      border-radius: 16px;
      font-size: 14px;
      font-weight: 700;
      border: none;
      cursor: pointer;
      transition: opacity 0.2s ease, background-color 0.2s ease;
    }
    .btn-secondary {
      color: #f9fafb;
      background: transparent;
      outline: 2px solid #374151;
      outline-offset: 0;
    }
    .btn-secondary:hover {
      background: #111827;
    }
    .btn-primary {
      color: #f9fafb;
      background: var(--primary-gradient);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    .btn-primary svg {
      width: 20px;
      height: 20px;
    }
    .btn-primary:hover {
      opacity: 0.9;
    }

    #bg-canvas { opacity: 0.525; width: 100%; height: 100%; }`}</style>

      <div className="min-h-screen relative overflow-hidden" style={{ background: 'rgb(4, 6, 7)' }}>
        <canvas
          id="bg-canvas"
          ref={canvasRef}
          className="fixed top-0 left-0 w-full h-full pointer-events-none"
        ></canvas>

        <div className="flex items-center justify-center min-h-screen" style={{ padding: '20px 0' }}>
          <div className="mx-auto" style={{ padding: '0 18px', width: '100%', maxWidth: 420 }}>
            <div className="glass-card">
              <div className="text-center" style={{ marginBottom: 4 }}>
                <h3 className="title">Confirme o Instagram</h3>
                <p className="subtitle">
                  Você deseja espionar o perfil{' '}
                  <span className="gradient-text" id="handle-display">
                    @phl.rafael
                  </span>
                  ?
                </p>
              </div>

              <div className="profile-row">
                <div className="avatar-wrap">
                  <div className="avatar-inner">
                    <img
                      src="https://proxt-insta.projetinho-solo.workers.dev/?url=https%3A%2F%2Fscontent-bos5-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F548872041_18294124867265725_1365292984011686668_n.jpg%3Fstp%3Ddst-jpg_e0_s150x150_tt6%26cb%3D8438d1d6-5c681109%26efg%3DeyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby42NDAuYzIifQ%26_nc_ht%3Dscontent-bos5-1.cdninstagram.com%26_nc_cat%3D101%26_nc_oc%3DQ6cZ2QFFyvWfkL6rzC32OiGnxroG0hNR54dUNa0j6eUHYnz414S2yENpGibHSUDNyT6dmSs%26_nc_ohc%3DpexHq_MzkJMQ7kNvwEIZ8K8%26_nc_gid%3DHa-3i6xqCgh5DkrbeouG8A%26edm%3DAO4kU9EBAAAA%26ccb%3D7-5%26ig_cache_key%3DGGkftyC9pDDeaP5AAAyDWT68fvISbmNDAQAB1501500j-ccb7-5-cb8438d1d6-5c681109%26oh%3D00_AfvhW2d3l3wAeoRBxjJ6Fh4V6-BHiLQrZWXQ11-yswnkKQ%26oe%3D69A785A1%26_nc_sid%3D164c1d"
                      alt="Foto de perfil"
                    />
                  </div>
                </div>
                <div className="profile-stats">
                  <div>
                    <p className="profile-stat-num">0</p>
                    <p className="profile-stat-label">posts</p>
                  </div>
                  <div>
                    <p className="profile-stat-num">85</p>
                    <p className="profile-stat-label">seguidores</p>
                  </div>
                  <div>
                    <p className="profile-stat-num">91</p>
                    <p className="profile-stat-label">seguindo</p>
                  </div>
                </div>
              </div>

              <div className="bio">💍| @ecvitoria</div>

              <div className="warning-box">
                <span className="warning-text">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v2m0 4h.01M6.938 4h10.124c1.54 0 2.502 1.667 1.732 2.5L13.732 20a2 2 0 0 1-3.464 0L5.206 6.5C4.436 5.667 5.398 4 6.938 4Z"
                    />
                  </svg>
                  Limite de apenas 1 pesquisa por dispositivo, certifique-se que digitou o usuário corretamente.
                </span>
              </div>

              <div className="btn-row">
                <button type="button" className="btn btn-secondary" id="btn-corrigir" onClick={handleCorrigir}>
                  @ Corrigir
                </button>
                <button type="button" className="btn btn-primary" id="btn-confirmar" onClick={handleConfirmar}>
                  Confirmar
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmePage

