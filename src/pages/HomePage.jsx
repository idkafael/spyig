import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const H1_PREFIX = 'O que seu '
const H1_GRADIENT = 'Cônjuge'
const H1_SUFFIX = ' faz quando está no Instagram?'
const H1_FULL_LEN = H1_PREFIX.length + H1_GRADIENT.length + H1_SUFFIX.length

const H2_PREFIX = 'Descubra a verdade sobre '
const H2_GRADIENT = 'qualquer pessoa'
const H2_SUFFIX = ', acessando o instagram dela!'
const H2_FULL_LEN = H2_PREFIX.length + H2_GRADIENT.length + H2_SUFFIX.length

const CHAR_MS = 55
const CURSOR_PAUSE_MS = 500
const BEFORE_BUTTON_MS = 200
const BEFORE_BADGES_MS = 450
const BEFORE_FOOTER_MS = 350

function HomePage() {
  const canvasRef = useRef(null)
  const navigate = useNavigate()
  const [h1Len, setH1Len] = useState(0)
  const [h2Len, setH2Len] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const [showButton, setShowButton] = useState(false)
  const [showBadges, setShowBadges] = useState(false)
  const [showFooter, setShowFooter] = useState(false)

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
    let cancelled = false
    const run = async () => {
      for (let i = 1; i <= H1_FULL_LEN; i++) {
        if (cancelled) return
        setH1Len(i)
        await new Promise((r) => setTimeout(r, CHAR_MS))
      }
      await new Promise((r) => setTimeout(r, CURSOR_PAUSE_MS))
      if (cancelled) return
      setShowCursor(false)
      await new Promise((r) => setTimeout(r, BEFORE_BUTTON_MS))
      for (let i = 1; i <= H2_FULL_LEN; i++) {
        if (cancelled) return
        setH2Len(i)
        await new Promise((r) => setTimeout(r, CHAR_MS))
      }
      if (cancelled) return
      setShowButton(true)
      await new Promise((r) => setTimeout(r, BEFORE_BADGES_MS))
      if (cancelled) return
      setShowBadges(true)
      await new Promise((r) => setTimeout(r, BEFORE_FOOTER_MS))
      if (cancelled) return
      setShowFooter(true)
    }
    run()
    return () => { cancelled = true }
  }, [])

  const handleClick = () => {
    navigate('/trap' + window.location.search)
  }

  const p1 = H1_PREFIX.length
  const p2 = p1 + H1_GRADIENT.length
  const h2p1 = H2_PREFIX.length
  const h2p2 = h2p1 + H2_GRADIENT.length

  return (
    <div className="font-inter antialiased">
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
    .h-full { height: 100%; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .text-center { text-align: center; }
    .object-contain { object-fit: contain; }
    .pointer-events-none { pointer-events: none; }
    .transition-opacity { transition-property: opacity; transition-duration: 0.3s; }
    .duration-1000 { transition-duration: 1s; }
    .opacity-100 { opacity: 1; }

    .top-0 { top: 0; }
    .left-0 { left: 0; }
    .z-0 { z-index: 0; }
    .z-10 { z-index: 10; }

    .py-5 { padding-top: 1.25rem; padding-bottom: 1.25rem; }
    .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
    .max-w-[420px] { max-width: 420px; }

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
      transition: opacity 0.4s ease-out, transform 0.4s ease-out, visibility 0.4s ease-out;
      position: relative;
      z-index: 10;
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

    .typing-cursor {
      color: #ab58f4;
      margin-left: 2px;
      font-weight: 400;
      animation: blink-cursor 0.7s step-end infinite;
      display: inline-block;
    }
    @keyframes blink-cursor {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }

    @keyframes logoFadeIn {
      0% { opacity: 0; transform: translateY(-8px) scale(0.98); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    .animate-logo-fade-in { animation: logoFadeIn 2.2s ease-out forwards; }

    @keyframes eyeBlink {
      0%, 90%, 100% { opacity: 1; transform: scaleY(1); }
      95% { opacity: 0.3; transform: scaleY(0.1); }
    }
    .animate-eye-blink { animation: eyeBlink 3s ease-in-out infinite; }

    @keyframes fadeInUp {
      0% { opacity: 0; transform: translateY(10px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in { animation: fadeInUp 0.4s ease-out forwards; }
    .delay-1 { animation-delay: 0.1s; animation-fill-mode: both; }
    .delay-2 { animation-delay: 0.5s; animation-fill-mode: both; }
    .delay-3 { animation-delay: 0.6s; animation-fill-mode: both; }

    .logo-wrap { max-width: 97px; margin-bottom: 25px; }
    .title-wrap { margin-bottom: 24px; }
    .h1 {
      font-weight: 700;
      line-height: 1.3;
      letter-spacing: -0.02em;
      font-size: clamp(25.2px, 4.2vw, 37.8px);
      margin-bottom: 12px;
      min-height: 78px;
      color: #f3f4f6;
    }
    .h1 .gradient-text { font-size: clamp(26.46px, 4.41vw, 39.69px); }
    .h2 {
      font-weight: 500;
      line-height: 1.3;
      letter-spacing: -0.01em;
      font-size: 18px;
      color: #9ca3af;
      min-height: 54px;
    }
    .title-h2-reveal {
      animation: titleReveal 0.35s ease-out forwards;
    }
    @keyframes titleReveal {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .btn-wrap { margin-bottom: 20px; min-height: 56px; }
    .badges-wrap {
      display: flex;
      flex-wrap: nowrap;
      gap: 3px;
      justify-content: center;
      margin-bottom: 0;
    }
    .badge {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 6px 10px;
    }
    .badge svg { flex-shrink: 0; width: 12px; height: 12px; color: rgb(107, 89, 216); }
    .badge span { font-size: 11px; font-weight: 400; color: rgb(245, 245, 245); white-space: nowrap; }
    .footer-wrap { margin-top: 16px; }
    .footer-wrap p {
      font-size: 14px;
      letter-spacing: -0.01em;
      color: #9ca3af;
      font-weight: 500;
    }
    .footer-wrap .num {
      background: linear-gradient(135deg, rgb(74, 55, 182), rgb(171, 88, 244));
      -webkit-text-fill-color: transparent;
      -webkit-background-clip: text;
      background-clip: text;
      font-weight: 700;
    }
    .btn-inner { display: flex; align-items: center; justify-content: center; gap: 8px; }
    .btn-inner svg { width: 20px; height: 20px; flex-shrink: 0; }
    #bg-canvas { opacity: 0.525; width: 100%; height: 100%; }
    .font-semibold { font-weight: 600; }`}</style>

      <div
        className="min-h-screen relative overflow-hidden transition-opacity duration-1000 opacity-100"
        style={{ background: 'rgb(4, 6, 7)' }}
      >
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
                  <div className="logo-wrap animate-logo-fade-in">
                    <img
                      alt="Logo do projeto"
                      className="w-full h-auto object-contain"
                      src="https://stalkea.ai/images/logos/logo-vert-transparente.png"
                    />
                  </div>
                </div>

                <div className="text-center title-wrap">
                  <h1 className="h1">
                    {h1Len <= p1 && H1_PREFIX.slice(0, h1Len)}
                    {h1Len > p1 && (
                      <>
                        {H1_PREFIX}
                        <span className="gradient-text">
                          {h1Len <= p2 ? H1_GRADIENT.slice(0, h1Len - p1) : H1_GRADIENT}
                        </span>
                        {h1Len > p2 && H1_SUFFIX.slice(0, h1Len - p2)}
                      </>
                    )}
                    {showCursor && h1Len > 0 && <span className="typing-cursor">|</span>}
                  </h1>
                  {h1Len >= H1_FULL_LEN && (
                    <h2 className="h2 title-h2-reveal">
                      {h2Len <= h2p1 && H2_PREFIX.slice(0, h2Len)}
                      {h2Len > h2p1 && (
                        <>
                          {H2_PREFIX}
                          <span className="gradient-text font-semibold">
                            {h2Len <= h2p2 ? H2_GRADIENT.slice(0, h2Len - h2p1) : H2_GRADIENT}
                          </span>
                          {h2Len > h2p2 && H2_SUFFIX.slice(0, h2Len - h2p2)}
                        </>
                      )}
                    </h2>
                  )}
                </div>

                <div
                  className="btn-wrap"
                  style={{
                    opacity: showButton ? 1 : 0,
                    transform: showButton ? 'translateY(0)' : 'translateY(10px)',
                    visibility: showButton ? 'visible' : 'hidden',
                    transition: 'opacity 0.4s ease-out, transform 0.4s ease-out, visibility 0.4s ease-out',
                  }}
                >
                  <button
                    type="button"
                    className="btn-primary btn-shimmer"
                    style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}
                    onClick={handleClick}
                  >
                    <span className="btn-inner">
                      <svg className="animate-eye-blink" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        ></path>
                      </svg>
                      <span>espionar agora</span>
                    </span>
                  </button>
                </div>

                <div
                  style={{
                    opacity: showBadges ? 1 : 0,
                    transform: showBadges ? 'translateY(0)' : 'translateY(10px)',
                    visibility: showBadges ? 'visible' : 'hidden',
                    transition: 'opacity 0.4s ease-out, transform 0.4s ease-out, visibility 0.5s ease-in',
                  }}
                >
                  <div className="badges-wrap">
                    <div className="badge">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        ></path>
                      </svg>
                      <span>100% Anônimo</span>
                    </div>
                    <div className="badge">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                        ></path>
                      </svg>
                      <span>Sem Senha</span>
                    </div>
                    <div className="badge">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span>Teste Grátis</span>
                    </div>
                  </div>
                </div>

                <div
                  className="footer-wrap"
                  style={{
                    opacity: showFooter ? 1 : 0,
                    visibility: showFooter ? 'visible' : 'hidden',
                    transition: 'opacity 0.4s ease-out 0.1s, visibility 0.5s ease-in',
                  }}
                >
                  <p className="text-center">
                    <span className="num">+83.567</span> perfis analisados hoje (quinta-feira)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage

