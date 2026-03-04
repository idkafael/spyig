import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

function TrapPage() {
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
    try {
      const params = new URLSearchParams(window.location.search)
      const ig = params.get('instagram')
      if (ig) {
        const input = document.querySelector('input[name="instagram"]')
        if (input) {
          input.value = ig
        }
      }
    } catch {
      // mantém comportamento silencioso do script original
    }
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const input = form.querySelector('input[name="instagram"]')
    let val = (input && input.value) ? input.value.trim() : 'phl.rafael'
    if (!val) val = 'phl.rafael'
    navigate('/confirme?instagram=' + encodeURIComponent(val))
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
    .overflow-hidden { overflow: hidden; }
    .flex { display: flex; }
    .items-center { align-items: center; }
    .justify-center { justify-content: center; }
    .w-full { width: 100%; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .text-center { text-align: center; }
    .py-5 { padding-top: 1.25rem; padding-bottom: 1.25rem; }
    .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
    .max-w-[420px] { max-width: 420px; }
    .pointer-events-none { pointer-events: none; }
    .z-0 { z-index: 0; }
    .z-10 { z-index: 10; }
    .top-0 { top: 0; }
    .left-0 { left: 0; }
    .h-full { height: 100%; }

    .glass-card {
      background: var(--bg-card);
      -webkit-backdrop-filter: blur(40px) saturate(180%);
      backdrop-filter: blur(40px) saturate(180%);
      border: 1px solid var(--border-light);
      box-shadow: 0 20px 60px #0006, inset 0 1px #ffffff1a;
      border-radius: 28px;
      padding: 23px;
      margin-top: -30px;
    }

    .gradient-text {
      -webkit-text-fill-color: transparent;
      background: linear-gradient(135deg, #4a37b6, #ab58f4);
      -webkit-background-clip: text;
      background-clip: text;
    }

    .btn-primary {
      background: var(--primary-gradient);
      box-shadow: 0 10px 30px #4a37b64d, inset 0 1px #fff3;
      border: none;
      cursor: pointer;
      border-radius: 24px;
      padding: 16px 24px;
      width: 100%;
      color: #fff;
      font-weight: 600;
      font-size: 16px;
      font-family: inherit;
      position: relative;
      z-index: 10;
      text-decoration: none;
      display: block;
      text-align: center;
    }
    .btn-primary:active { opacity: 0.9; transform: scale(0.97); }

    .btn-shimmer { position: relative; overflow: hidden; }
    .btn-shimmer::before {
      content: "";
      background: linear-gradient(90deg, transparent 0% 35%, rgba(255,255,255,0.3) 40% 60%, transparent 65% 100%);
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
      background-size: 200% 100%;
      animation: shimmer 4s ease-in-out infinite;
    }
    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }

    .input-dark {
      color: #e5e7eb;
      background: #0c1011;
      border: 1px solid var(--border-light);
      border-radius: 14px;
      padding: 14px 18px;
      width: 100%;
      font-size: 16px;
      font-family: inherit;
      margin-bottom: 16px;
      transition: box-shadow 0.3s;
    }
    .input-dark:focus {
      outline: none;
      box-shadow: inset 0 0 0 2px #4a37b6;
    }
    .input-dark::placeholder { color: #6b7280; }

    .logo-wrap { max-width: 97px; margin-bottom: 20px; }
    .object-contain { object-fit: contain; }
    .trap-title {
      font-weight: 700;
      font-size: clamp(22px, 4vw, 28px);
      line-height: 1.3;
      color: #f3f4f6;
      margin-bottom: 8px;
    }
    .trap-sub {
      font-size: 15px;
      color: #9ca3af;
      margin-bottom: 20px;
    }
    .trap-stats {
      display: flex;
      justify-content: center;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 24px;
    }
    .trap-stat {
      text-align: center;
    }
    .trap-stat-num {
      font-weight: 700;
      font-size: 18px;
      background: linear-gradient(135deg, #4a37b6, #ab58f4);
      -webkit-text-fill-color: transparent;
      -webkit-background-clip: text;
      background-clip: text;
    }
    .trap-stat-label { font-size: 11px; color: #9ca3af; }
    #bg-canvas { opacity: 0.525; width: 100%; height: 100%; }`}</style>

      <div className="min-h-screen relative overflow-hidden" style={{ background: 'rgb(4, 6, 7)' }}>
        <canvas
          id="bg-canvas"
          ref={canvasRef}
          className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
        ></canvas>

        <div className="flex items-center justify-center min-h-screen py-5">
          <div className="px-6">
            <div className="w-full max-w-[420px] mx-auto relative">
              <div className="glass-card">
                <div className="flex justify-center">
                  <div className="logo-wrap">
                    <img
                      alt="Logo"
                      className="w-full h-auto object-contain"
                      src="https://stalkea.ai/images/logos/logo-vert-transparente.png"
                    />
                  </div>
                </div>

                <h1 className="text-center trap-title">Analisador de Perfis do Instagram</h1>
                <p className="text-center trap-sub">
                  Introduz um username ou link do perfil para obter as estatísticas da conta.
                </p>

                <form id="trap-form" action="#" method="get" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="instagram"
                    className="input-dark"
                    placeholder="@username ou link do perfil"
                    defaultValue="phl.rafael"
                    autoComplete="username"
                  />
                  <button type="submit" className="btn-primary btn-shimmer">
                    Analisar
                  </button>
                </form>

                <div className="trap-stats">
                  <div className="trap-stat">
                    <div className="trap-stat-num">18M</div>
                    <div className="trap-stat-label">perfis analisados</div>
                  </div>
                  <div className="trap-stat">
                    <div className="trap-stat-num">Seguidores</div>
                    <div className="trap-stat-label">e taxa de engajamento</div>
                  </div>
                  <div className="trap-stat">
                    <div className="trap-stat-num">Posts</div>
                    <div className="trap-stat-label">e stories</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrapPage

