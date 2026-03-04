import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function DirectPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    let ig = params.get('instagram') || 'phl.rafael'
    if (ig.charAt(0) === '@') ig = ig.slice(1)
    const el = document.getElementById('header-username')
    if (el) el.textContent = ig
  }, [])

  useEffect(() => {
    const btn = document.getElementById('btn-voltar')
    const handler = () => {
      const p = new URLSearchParams(window.location.search)
      const q = p.toString()
      navigate('/simulacao/feed' + (q ? '?' + q : ''))
    }
    if (btn) {
      btn.addEventListener('click', handler)
    }
    return () => {
      if (btn) btn.removeEventListener('click', handler)
    }
  }, [navigate])

  useEffect(() => {
    const rows = Array.from(document.querySelectorAll('.chat-item'))
    function onRowClick(row) {
      const chat = row.getAttribute('data-chat')
      const p = new URLSearchParams(window.location.search)
      const search = p.toString()
      navigate(
        '/simulacao/direct-chat?chat=' + chat + (search ? '&' + search : ''),
      )
    }
    const handlers = []
    rows.forEach((row) => {
      const handler = () => onRowClick(row)
      row.addEventListener('click', handler)
      handlers.push({ row, handler })
    })
    return () => {
      handlers.forEach(({ row, handler }) => row.removeEventListener('click', handler))
    }
  }, [navigate])

  return (
    <div>
      <style>{`:root {
      --bg: #0b1014;
      --text: #f9f9f9;
      --text-muted: #a8a8a8;
      --border: #1f2937;
      --blue: rgb(81, 122, 255);
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: "Inter", system-ui, sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; -webkit-font-smoothing: antialiased; }
    .header {
      position: fixed; top: 0; left: 0; right: 0; z-index: 50;
      padding: 12px 16px;
      background: var(--bg);
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
    }
    .header-left { display: flex; align-items: center; gap: 12px; }
    .btn-back {
      background: none; border: none; cursor: pointer; padding: 8px; color: var(--text);
    }
    .btn-back svg { width: 24px; height: 24px; display: block; }
    .header-username { font-size: 20px; font-weight: 600; color: var(--text); letter-spacing: -0.3px; }
    .header-right { display: flex; align-items: center; gap: 16px; }
    .header-right button { background: none; border: none; cursor: pointer; padding: 4px; color: var(--text); }
    .header-right svg { width: 24px; height: 24px; display: block; }
    .search-wrap { padding: 12px 16px 0; position: relative; }
    .search-input {
      width: 100%; padding: 11px 12px 11px 40px; border-radius: 9999px; border: none; outline: none;
      background: rgb(37, 40, 45); color: rgb(142, 147, 153); font-size: 16.5px;
      font-family: inherit;
    }
    .search-wrap .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); width: 20px; height: 20px; pointer-events: none; color: rgb(142, 147, 153); }
    .main { padding-top: 56px; padding-bottom: 24px; }
    .section-title { padding: 12px 16px 8px; display: flex; justify-content: space-between; align-items: center; }
    .section-title h2 { font-size: 18px; font-weight: 600; color: white; }
    .section-title .pedidos { font-size: 14px; color: var(--blue); background: none; border: none; cursor: pointer; }
    .chat-list { padding: 0 16px; }
    .chat-item {
      display: flex; align-items: center; padding: 12px 0;
      cursor: pointer;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .chat-item:active { opacity: 0.8; }
    .chat-avatar {
      width: 56px; height: 56px; border-radius: 50%; overflow: hidden;
      margin-right: 12px; flex-shrink: 0;
      background: var(--border);
    }
    .chat-avatar img { width: 100%; height: 100%; object-fit: cover; opacity: 0.9; }
    .chat-body { flex: 1; min-width: 0; }
    .chat-name { font-size: 15px; font-weight: 600; color: var(--text); margin-bottom: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .chat-preview { font-size: 13px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .chat-preview.unread { color: var(--text); font-weight: 600; }
    .chat-meta { flex-shrink: 0; margin-left: 8px; text-align: right; }
    .chat-time { font-size: 13px; color: var(--text-muted); }
    .chat-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--blue); margin: 4px 0 0 auto; }
    .chat-actions { display: flex; align-items: center; gap: 12px; margin-left: 12px; flex-shrink: 0; }
    .chat-actions svg { width: 19px; height: 19px; opacity: 1; color: var(--text-muted); }
    .chat-item:not(.has-unread) .chat-actions .chat-dot { display: none; }
    .chat-item:not(.has-unread) .chat-actions svg { opacity: 0.5; }`}</style>

      <header className="header">
        <div className="header-left">
          <button type="button" className="btn-back" id="btn-voltar" aria-label="Voltar">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <span className="header-username" id="header-username">
            phl.rafael
          </span>
        </div>
        <div className="header-right">
          <button type="button" aria-label="Câmera">
            <svg viewBox="0 0 69 69" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M30.8471 0.558896C27.5641 1.4949 25.7521 3.6039 19.6111 13.6319C17.4081 17.2299 15.3201 19.0549 10.7811 21.3459C7.51206 22.9959 3.92306 25.5089 2.80506 26.9299C-2.18494 33.2729 -0.395945 40.6819 7.20506 45.1619C16.6311 50.7169 18.1311 52.0689 21.3811 57.9379C25.9281 66.1469 28.6881 68.4199 34.1131 68.4199C39.7151 68.4199 43.4841 65.3589 47.7611 57.3319C50.5401 52.1179 51.8141 50.8849 58.1341 47.2889C65.8431 42.9029 68.6341 39.4949 68.6341 34.4659C68.6341 29.1849 66.2281 26.1259 58.4791 21.5519C51.9381 17.6909 50.6991 16.4519 47.1581 10.2269C42.1781 1.4739 37.4551 -1.3261 30.8471 0.558896Z"
                fill="currentColor"
              />
            </svg>
          </button>
          <button type="button" aria-label="Nova mensagem">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path
                d="M12.202 3.203H5.25a3 3 0 0 0-3 3V18.75a3 3 0 0 0 3 3h12.547a3 3 0 0 0 3-3v-6.952"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.002 17.226H6.774v-3.228L18.607 2.165a1.417 1.417 0 0 1 2.004 0l1.224 1.225a1.417 1.417 0 0 1 0 2.004Z"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                x1="16.848"
                x2="20.076"
                y1="3.924"
                y2="7.153"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <div className="search-wrap">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Pergunte à Meta AI ou pesquise"
          readOnly
          aria-label="Pesquisar"
        />
      </div>

      <main className="main">
        <div className="section-title">
          <h2>Mensagens</h2>
          <button type="button" className="pedidos">
            Pedidos (4)
          </button>
        </div>
        <div className="chat-list">
          <div className="chat-item has-unread" data-chat="fer">
            <div className="chat-avatar">
              <img
                src="https://via.placeholder.com/56/1f2937/9ca3af?text=F"
                alt="Fer*****"
              />
            </div>
            <div className="chat-body">
              <div className="chat-name">Fer*****</div>
              <div className="chat-preview unread">
                afael. adivinha o que vc esqueceu aqui? kkkkk
              </div>
            </div>
            <div className="chat-meta">
              <span className="chat-time">Agora</span>
            </div>
            <div className="chat-actions">
              <div className="chat-dot"></div>
              <svg viewBox="0 0 66 64" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M24.743 0.806959C22.974 1.01696 20.854 2.54296 18.826 5.06696C16.383 8.10696 14.966 9.00096 12.583 9.00396C10.887 9.00596 8.01 9.91596 6.19 11.026C0.838 14.289 0 17.748 0 36.582C0 51.783 0.187 53.561 2.159 57.069C5.68 63.333 8.651 64 33.052 64C55.815 64 58.402 63.529 63 58.551C65.45 55.898 65.506 55.477 65.811 37.491C66.071 22.148 65.858 18.626 64.513 16.024C62.544 12.217 57.524 9.00896 53.527 9.00396C51.336 9.00096 49.627 7.96696 47.027 5.07196C43.551 1.19996 43.384 1.13796 35.5 0.811961C31.1 0.629961 26.259 0.627959 24.743 0.806959ZM43.216 9.57496C44.622 12.66 48.789 15 52.878 15C54.903 15 56.518 15.843 57.927 17.635C59.831 20.055 60 21.594 60 36.524C60 59.297 62.313 57.5 33.052 57.5C3.655 57.5 6 59.35 6 36.204C6 20.562 6.122 19.499 8.174 17.314C9.469 15.936 11.511 15 13.224 15C17.15 15 21.289 12.696 22.954 9.58496C24.282 7.10396 24.693 6.99996 33.19 6.99996C41.731 6.99996 42.084 7.09096 43.216 9.57496Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
          <div className="chat-item has-unread" data-chat="ws">
            <div className="chat-avatar">
              <img
                src="https://via.placeholder.com/56/1f2937/9ca3af?text=W"
                alt="ws_*****"
              />
            </div>
            <div className="chat-body">
              <div className="chat-name">ws_*****</div>
              <div className="chat-preview unread">
                Encaminhou um reel de jonas.milgrau
              </div>
            </div>
            <div className="chat-meta">
              <span className="chat-time">33 min</span>
            </div>
            <div className="chat-actions">
              <div className="chat-dot"></div>
              <svg viewBox="0 0 66 64" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M24.743 0.806959C22.974 1.01696 20.854 2.54296 18.826 5.06696C16.383 8.10696 14.966 9.00096 12.583 9.00396C10.887 9.00596 8.01 9.91596 6.19 11.026C0.838 14.289 0 17.748 0 36.582C0 51.783 0.187 53.561 2.159 57.069C5.68 63.333 8.651 64 33.052 64C55.815 64 58.402 63.529 63 58.551C65.45 55.898 65.506 55.477 65.811 37.491C66.071 22.148 65.858 18.626 64.513 16.024C62.544 12.217 57.524 9.00896 53.527 9.00396C51.336 9.00096 49.627 7.96696 47.027 5.07196C43.551 1.19996 43.384 1.13796 35.5 0.811961C31.1 0.629961 26.259 0.627959 24.743 0.806959ZM43.216 9.57496C44.622 12.66 48.789 15 52.878 15C54.903 15 56.518 15.843 57.927 17.635C59.831 20.055 60 21.594 60 36.524C60 59.297 62.313 57.5 33.052 57.5C3.655 57.5 6 59.35 6 36.204C6 20.562 6.122 19.499 8.174 17.314C9.469 15.936 11.511 15 13.224 15C17.15 15 21.289 12.696 22.954 9.58496C24.282 7.10396 24.693 6.99996 33.19 6.99996C41.731 6.99996 42.084 7.09096 43.216 9.57496Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
          <div className="chat-item" data-chat="sou">
            <div className="chat-avatar">
              <img
                src="https://via.placeholder.com/56/1f2937/9ca3af?text=S"
                alt="sou*****"
              />
            </div>
            <div className="chat-body">
              <div className="chat-name">sou*****</div>
              <div className="chat-preview">Blz depois a gente se fala</div>
            </div>
            <div className="chat-meta">
              <span className="chat-time">2 h</span>
            </div>
            <div className="chat-actions">
              <svg viewBox="0 0 66 64" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M24.743 0.806959C22.974 1.01696 20.854 2.54296 18.826 5.06696C16.383 8.10696 14.966 9.00096 12.583 9.00396C10.887 9.00596 8.01 9.91596 6.19 11.026C0.838 14.289 0 17.748 0 36.582C0 51.783 0.187 53.561 2.159 57.069C5.68 63.333 8.651 64 33.052 64C55.815 64 58.402 63.529 63 58.551C65.45 55.898 65.506 55.477 65.811 37.491C66.071 22.148 65.858 18.626 64.513 16.024C62.544 12.217 57.524 9.00896 53.527 9.00396C51.336 9.00096 49.627 7.96696 47.027 5.07196C43.551 1.19996 43.384 1.13796 35.5 0.811961C31.1 0.629961 26.259 0.627959 24.743 0.806959ZM43.216 9.57496C44.622 12.66 48.789 15 52.878 15C54.903 15 56.518 15.843 57.927 17.635C59.831 20.055 60 21.594 60 36.524C60 59.297 62.313 57.5 33.052 57.5C3.655 57.5 6 59.35 6 36.204C6 20.562 6.122 19.499 8.174 17.314C9.469 15.936 11.511 15 13.224 15C17.15 15 21.289 12.696 22.954 9.58496C24.282 7.10396 24.693 6.99996 33.19 6.99996C41.731 6.99996 42.084 7.09096 43.216 9.57496Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
          <div className="chat-item has-unread" data-chat="bru">
            <div className="chat-avatar">
              <img
                src="https://via.placeholder.com/56/1f2937/9ca3af?text=B"
                alt="𝕭𝖗𝖚****"
              />
            </div>
            <div className="chat-body">
              <div className="chat-name">𝕭𝖗𝖚****</div>
              <div className="chat-preview unread">4 novas mensagens</div>
            </div>
            <div className="chat-meta">
              <span className="chat-time">22 h</span>
            </div>
            <div className="chat-actions">
              <div className="chat-dot"></div>
              <svg viewBox="0 0 66 64" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M24.743 0.806959C22.974 1.01696 20.854 2.54296 18.826 5.06696C16.383 8.10696 14.966 9.00096 12.583 9.00396C10.887 9.00596 8.01 9.91596 6.19 11.026C0.838 14.289 0 17.748 0 36.582C0 51.783 0.187 53.561 2.159 57.069C5.68 63.333 8.651 64 33.052 64C55.815 64 58.402 63.529 63 58.551C65.45 55.898 65.506 55.477 65.811 37.491C66.071 22.148 65.858 18.626 64.513 16.024C62.544 12.217 57.524 9.00896 53.527 9.00396C51.336 9.00096 49.627 7.96696 47.027 5.07196C43.551 1.19996 43.384 1.13796 35.5 0.811961C31.1 0.629961 26.259 0.627959 24.743 0.806959ZM43.216 9.57496C44.622 12.66 48.789 15 52.878 15C54.903 15 56.518 15.843 57.927 17.635C59.831 20.055 60 21.594 60 36.524C60 59.297 62.313 57.5 33.052 57.5C3.655 57.5 6 59.35 6 36.204C6 20.562 6.122 19.499 8.174 17.314C9.469 15.936 11.511 15 13.224 15C17.15 15 21.289 12.696 22.954 9.58496C24.282 7.10396 24.693 6.99996 33.19 6.99996C41.731 6.99996 42.084 7.09096 43.216 9.57496Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default DirectPage

