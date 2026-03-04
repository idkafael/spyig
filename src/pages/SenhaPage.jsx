import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function SenhaPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const FASE1_MS = 2800
    const TOTAL_MS = 5500
    const passwordEl = document.getElementById('password-field')
    const progressBar = document.getElementById('progress-bar')
    const usernameDisplay = document.getElementById('username-display')
    const loadingTitle = document.getElementById('loading-title')
    const loadingSub = document.getElementById('loading-sub')
    const btnLoading = document.getElementById('btn-loading')
    const btnText = document.getElementById('btn-text')
    const toast = document.getElementById('toast')

    function getInstagramFromQuery() {
      const params = new URLSearchParams(window.location.search)
      let ig = params.get('instagram') || 'phl.rafael'
      ig = (ig || '').trim()
      if (!ig) ig = 'phl.rafael'
      if (ig.charAt(0) === '@') ig = ig.slice(1)
      return ig
    }

    const username = getInstagramFromQuery()
    if (usernameDisplay) usernameDisplay.textContent = username

    const lastChar = ['0', '8', 'd', 'a'][Math.floor(Math.random() * 4)]
    const senhaCerta = '************' + lastChar

    const senhasErradas = ['**********0', '**********1', '***********5', '***********9']
    const tempoPorChar = 55
    const tempoApagar = 180
    const tempoEntreTentativas = 140
    let idx = 0
    let timeouts = []

    function escreverSenha(texto, aoFinal) {
      let i = 0
      function digitar() {
        if (!passwordEl) return
        if (i <= texto.length) {
          passwordEl.value = texto.slice(0, i)
          i++
          timeouts.push(setTimeout(digitar, tempoPorChar))
        } else {
          aoFinal()
        }
      }
      digitar()
    }

    function tentativa() {
      if (!passwordEl) return
      if (idx < senhasErradas.length) {
        escreverSenha(senhasErradas[idx], function () {
          timeouts.push(
            setTimeout(function () {
              if (passwordEl) {
                passwordEl.value = ''
              }
              idx++
              timeouts.push(setTimeout(tentativa, tempoEntreTentativas))
            }, tempoApagar),
          )
        })
      } else {
        timeouts.push(
          setTimeout(function () {
            escreverSenha(senhaCerta, function () {})
          }, tempoEntreTentativas),
        )
      }
    }
    timeouts.push(setTimeout(tentativa, 300))

    const startTime = Date.now()
    let rafId
    function updateProgress() {
      const elapsed = Date.now() - startTime
      if (elapsed < FASE1_MS) {
        const pct = (elapsed / FASE1_MS) * 100
        if (progressBar) {
          progressBar.style.width = pct + '%'
          progressBar.style.opacity = '1'
        }
      }
      if (elapsed < TOTAL_MS) {
        rafId = requestAnimationFrame(updateProgress)
      }
    }
    rafId = requestAnimationFrame(updateProgress)

    timeouts.push(
      setTimeout(function () {
        if (loadingTitle) loadingTitle.textContent = 'Carregando feed do Instagram'
        if (loadingSub) loadingSub.textContent = 'Redirecionando para o perfil...'
        if (btnText) btnText.textContent = 'Carregando...'
        if (btnLoading) {
          btnLoading.classList.remove('btn-phase1')
          btnLoading.style.opacity = '1'
        }
        if (progressBar) {
          progressBar.style.width = '100%'
          progressBar.style.opacity = '0'
        }
        if (toast) toast.classList.add('visible')
      }, FASE1_MS),
    )

    timeouts.push(
      setTimeout(function () {
        navigate('/simulacao/feed?instagram=' + encodeURIComponent(username))
      }, TOTAL_MS),
    )

    return () => {
      timeouts.forEach(clearTimeout)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [navigate])

  return (
    <div
      className="min-h-screen flex items-center justify-center font-inter antialiased senha-page-wrap"
      style={{
        background: 'rgb(4, 6, 7)',
        width: '100%',
        maxWidth: '100vw',
        boxSizing: 'border-box',
        paddingLeft: 16,
        paddingRight: 16,
      }}
    >
      <style>{`:root {
      --font-inter: "Inter", system-ui, sans-serif;
      --bg-dark: #040607;
      --bg-input: rgb(12, 16, 17);
      --border-gray: rgb(55, 65, 81);
      --border-gray-800: rgb(31, 41, 55);
      --text-gray-100: #f3f4f6;
      --text-gray-400: #9ca3af;
      --text-gray-500: #6b7280;
      --blue-500: rgb(0, 152, 255);
      --blue-link: #3b82f6;
      --gradient-purple: linear-gradient(135deg, rgb(74, 55, 182), rgb(171, 88, 244));
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { -webkit-text-size-adjust: 100%; font-size: 16px; line-height: 1.5; width: 100%; overflow-x: hidden; }
    body {
      font-family: var(--font-inter);
      color: var(--text-gray-100);
      background: var(--bg-dark);
      min-height: 100vh;
      width: 100%;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .senha-page-wrap { min-height: 100vh; }
    .min-h-screen { min-height: 100vh; }
    .flex { display: flex; }
    .flex-col { flex-direction: column; }
    .items-center { align-items: center; }
    .justify-center { justify-content: center; }
    .gap-4 { gap: 1rem; }
    .gap-3 { gap: 0.75rem; }
    .w-full { width: 100%; }
    .max-w-384 { max-width: 384px; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
    .senha-card {
      background: rgb(18, 20, 22);
      border-radius: 16px;
      padding: 2rem 1.5rem;
      border: 1px solid rgb(40, 44, 52);
      width: 100%;
      max-width: min(384px, calc(100vw - 2rem));
      margin-left: auto;
      margin-right: auto;
      box-sizing: border-box;
    }
    .p-3 { padding: 0.75rem; }
    .p-2 { padding: 0.5rem 1rem; }
    .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .mb-12 { margin-bottom: 3rem; }
    .mt-3 { margin-top: 0.75rem; }
    .mt-1 { margin-top: 0.25rem; }
    .mt-8 { margin-top: 2rem; }
    .pt-6 { padding-top: 1.5rem; }
    .my-6 { margin-top: 1.5rem; margin-bottom: 1.5rem; }
    .ml-1 { margin-left: 0.25rem; }
    .text-center { text-align: center; }
    .text-sm { font-size: 0.875rem; }
    .text-xs { font-size: 0.75rem; }
    .font-medium { font-weight: 500; }
    .rounded { border-radius: 0.375rem; }
    .rounded-lg { border-radius: 0.5rem; }
    .border { border-width: 1px; }
    .flex-1 { flex: 1 1 0%; }
    .flex-shrink-0 { flex-shrink: 0; }
    .relative { position: relative; }
    .absolute { position: absolute; }
    .fixed { position: fixed; }
    .top-6 { top: 1.5rem; }
    .left-1/2 { left: 50%; }
    .bottom-0 { bottom: 0; }
    .left-0 { left: 0; }
    .z-50 { z-index: 50; }
    .overflow-hidden { overflow: hidden; }
    .-translate-x-1/2 { transform: translateX(-50%); }
    .shadow-lg { box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05); }

    .username-box {
      background: var(--bg-input);
      border: 1px solid var(--border-gray);
      border-radius: 0.375rem;
      font-size: 0.875rem;
      color: var(--text-gray-100);
    }
    .password-input {
      background: var(--bg-input) !important;
      border: 1px solid var(--border-gray);
      border-radius: 0.375rem;
      font-size: 12px;
      color: var(--text-gray-100);
      font-family: "SF Mono", Menlo, Consolas, monospace;
      letter-spacing: 1px;
      width: 100%;
      transition: opacity 0.2s;
    }
    .password-input::placeholder { color: var(--text-gray-500); }

    .loading-box {
      background: var(--bg-input);
      border: 1px solid var(--border-gray-800);
      border-radius: 0.5rem;
      padding: 0.75rem;
    }
    .spinner-wrap {
      width: 1.5rem;
      height: 1.5rem;
      border-radius: 9999px;
      background: var(--gradient-purple);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .spinner-wrap svg {
      width: 0.75rem;
      height: 0.75rem;
      color: white;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .btn-loading {
      background: var(--blue-500);
      color: white;
      cursor: not-allowed;
      opacity: 1;
      border: none;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      font-weight: 500;
      width: 100%;
      position: relative;
    }
    .btn-loading .progress-bar {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 2px;
      background: rgba(249, 249, 249, 0.6);
      transition: width 0.3s ease;
    }

    .toast {
      background: rgb(74, 55, 182);
      box-shadow: rgba(74, 55, 182, 0.3) 0 10px 40px;
      border-radius: 0.5rem;
      padding: 0.75rem 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      animation: fadeIn 0.4s ease;
    }
    .toast svg {
      width: 1.25rem;
      height: 1.25rem;
      color: white;
      animation: spin 1s linear infinite;
    }
    .toast span { color: white; font-weight: 500; }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .border-gray-700 { border-color: rgb(55, 65, 81); }
    .divider { border-color: var(--border-gray); }
    .link-blue { color: var(--blue-link); text-decoration: none; font-size: 0.875rem; }
    .link-blue:hover { text-decoration: underline; }
    .text-gray-400 { color: var(--text-gray-400); }
    .text-gray-500 { color: var(--text-gray-500); }

    .fb-btn {
      background: transparent;
      border: none;
      color: var(--blue-link);
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
      padding: 0.5rem;
    }
    .fb-btn svg { width: 1.25rem; height: 1.25rem; }
    .top-full { top: 100%; }
    .pt-1 { padding-top: 0.25rem; }
    .text-red-500 { color: #ef4444; }
    .animate-fade-in { animation: fadeIn 0.4s ease; }
    #toast { opacity: 0; pointer-events: none; transition: opacity 0.4s ease; }
    #toast.visible { opacity: 1; pointer-events: auto; }
    .btn-phase1 { opacity: 0.5; }
    .btn-phase2 .progress-bar { opacity: 0; }`}</style>

      <div className="senha-card w-full max-w-384 mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center">
            <img
              alt="Instagram"
              width="180"
              height="60"
              className="object-contain"
              src="https://stalkea.ai/images/logos/logo-insta.png"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 items-center w-full">
          <div className="relative w-full">
            <div
              className="w-full p-3 border border-gray-700 rounded text-sm text-gray-100 text-center"
              style={{ background: 'rgb(12, 16, 17)' }}
              id="username-display"
            >
              phl.rafael
            </div>
          </div>
          <div className="relative w-full">
            <input
              readOnly
              disabled
              className="w-full p-3 border border-gray-700 rounded text-xs text-gray-100 transition-all password-input text-center"
              placeholder="Senha"
              type="text"
              id="password-field"
              defaultValue=""
              style={{
                background: 'rgb(12, 16, 17)',
                borderColor: 'rgb(55, 65, 81)',
                fontFamily: '"SF Mono", Menlo, Consolas, monospace',
                letterSpacing: '1px',
                fontSize: 12,
              }}
              autoComplete="off"
            />
            <div className="absolute top-full left-0 right-0 pt-1 text-center">
              <p className="text-xs text-red-500 animate-fade-in m-0">
                A senha que você inseriu está incorreta.
              </p>
            </div>
          </div>

          <div
            className="loading-box border border-gray-800 rounded-lg p-3 mt-3 w-full flex justify-center"
            style={{ background: 'rgb(12, 16, 17)' }}
          >
            <div className="flex items-center justify-center gap-3 w-full">
              <div className="flex-shrink-0">
                <div
                  className="spinner-wrap w-6 h-6 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, rgb(74, 55, 182), rgb(171, 88, 244))',
                  }}
                >
                  <svg
                    className="w-3 h-3 text-white animate-spin"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    ></path>
                  </svg>
                </div>
              </div>
              <div className="flex-1 text-center">
                <p className="text-sm font-medium text-gray-400 m-0" id="loading-title">
                  Quebrando criptografia da conta
                </p>
                <p className="text-xs text-gray-500 mt-1 m-0" id="loading-sub">
                  Testando senha...
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="btn-loading w-full p-2 text-white text-sm font-medium rounded relative overflow-hidden btn-phase1"
            id="btn-loading"
            style={{ background: 'rgb(0, 152, 255)', cursor: 'not-allowed' }}
          >
            <span id="btn-text">Entrar</span>
            <div
              className="progress-bar absolute bottom-0 left-0 h-0.5 transition-all duration-300"
              id="progress-bar"
              style={{ width: '0%', background: 'rgba(249, 249, 249, 0.6)' }}
            ></div>
          </button>

          <div className="text-center">
            <a href="#" className="link-blue">
              Esqueceu a senha?
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center my-6 w-full">
          <div className="flex-1 border-t border divider"></div>
          <span className="px-4 text-sm text-gray-400 font-medium flex-shrink-0">OU</span>
          <div className="flex-1 border-t border divider"></div>
        </div>

        <button type="button" className="fb-btn w-full" disabled>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
          </svg>
          <span>Entrar com o Facebook</span>
        </button>

        <div className="text-center mt-8 pt-6 border-t border divider">
          <span className="text-sm text-gray-400">Não tem uma conta?</span>
          <a href="#" className="text-sm font-medium link-blue ml-1">
            Cadastre-se.
          </a>
        </div>
      </div>

      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50" id="toast">
        <div
          className="toast flex items-center gap-3 px-6 py-3 rounded-lg shadow-lg"
          style={{ background: 'rgb(74, 55, 182)', boxShadow: 'rgba(74, 55, 182, 0.3) 0 10px 40px' }}
        >
          <svg
            className="w-5 h-5 text-white animate-spin"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            ></path>
          </svg>
          <span className="text-white font-medium">Carregando perfil...</span>
        </div>
      </div>
    </div>
  )
}

export default SenhaPage

