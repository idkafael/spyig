import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function FeedPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const btnDirect = document.getElementById('btn-direct')
    const btnVip = document.querySelector('.btn-vip')
    const btnLikeHeader = document.querySelector(
      '.header-actions button[aria-label="Notificações"]',
    )

    function handleDirectClick() {
      const search = window.location.search || ''
      navigate('/simulacao/direct' + search)
    }

    function handleVipClick() {
      navigate('/vip' + (window.location.search || ''))
    }

    function handleLikeHeaderClick() {
      const search = window.location.search || ''
      navigate('/simulacao/notificacoes' + search)
    }

    if (btnDirect) {
      btnDirect.addEventListener('click', handleDirectClick)
    }
    if (btnVip) {
      btnVip.addEventListener('click', handleVipClick)
    }
    if (btnLikeHeader) {
      btnLikeHeader.addEventListener('click', handleLikeHeaderClick)
    }

    return () => {
      if (btnDirect) {
        btnDirect.removeEventListener('click', handleDirectClick)
      }
      if (btnVip) {
        btnVip.removeEventListener('click', handleVipClick)
      }
      if (btnLikeHeader) {
        btnLikeHeader.removeEventListener('click', handleLikeHeaderClick)
      }
    }
  }, [navigate])

  useEffect(() => {
    const buttons = Array.from(document.querySelectorAll('.btn-like'))
    function onClick(thisArg, event) {
      const btnEl = thisArg
      const countEl = btnEl.querySelector('.like-count')
      const total = parseInt(btnEl.getAttribute('data-count') || '0', 10) || 0
      const isLiked = btnEl.classList.toggle('liked')
      if (countEl) {
        countEl.textContent = isLiked ? String(total) : String(Math.max(0, total - 1))
      }
      btnEl.setAttribute('aria-label', isLiked ? 'Descurtir' : 'Curtir')
    }

    const listeners = []
    buttons.forEach((btnEl) => {
      const handler = function (event) {
        onClick(this, event)
      }
      btnEl.addEventListener('click', handler)
      listeners.push({ btnEl, handler })
    })

    return () => {
      listeners.forEach(({ btnEl, handler }) => btnEl.removeEventListener('click', handler))
    }
  }, [])

  return (
    <div>
      <style>{`:root {
      --bg-feed: #0b1014;
      --bg-post: #121824;
      --text: #f9f9f9;
      --text-muted: #a8a8a8;
      --border: #1f2937;
      --ring-green: rgb(68, 176, 81);
      --ring-gradient: linear-gradient(45deg, rgb(240, 148, 51), rgb(230, 104, 60), rgb(220, 39, 67), rgb(204, 35, 102), rgb(188, 24, 136));
      --vip-gradient: linear-gradient(135deg, rgba(105, 85, 210, 0.98) 0%, rgba(122, 83, 217, 0.98) 100%);
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { font-size: 16px; -webkit-text-size-adjust: 100%; }
    body {
      font-family: "Inter", system-ui, sans-serif;
      background: var(--bg-feed);
      color: var(--text);
      min-height: 100vh;
      padding-bottom: 140px;
      -webkit-font-smoothing: antialiased;
    }

    .header {
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 50;
      padding: 12px 16px;
      background: var(--bg-feed);
      display: flex;
      align-items: center;
      justify-content: space-between;
      transition: transform 0.3s;
    }
    .header img { height: 28px; object-fit: contain; margin-top: 4px; }
    .header-actions { display: flex; align-items: center; gap: 16px; }
    .header-actions button {
      background: none; border: none; cursor: pointer;
      position: relative;
      padding: 4px;
      color: white;
    }
    .header-actions svg { width: 24px; height: 24px; display: block; }
    .badge-dot { position: absolute; top: -2px; right: -2px; min-width: 18px; height: 18px; background: #ef4444; border-radius: 9999px; font-size: 10px; font-weight: 700; color: white; display: flex; align-items: center; justify-content: center; padding: 0 4px; }

    .main { padding-top: 60px; }

    .stories-wrap { padding: 12px 16px; overflow-x: auto; scrollbar-width: none; -ms-overflow-style: none; }
    .stories-wrap::-webkit-scrollbar { display: none; }
    .stories-row { display: flex; gap: 12px; }
    .story-item { flex: 0 0 auto; display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .story-btn {
      width: 79px; height: 79px;
      padding: 0; border: none; background: none; cursor: pointer;
      border-radius: 50%;
    }
    .story-ring {
      width: 100%; height: 100%;
      border-radius: 50%;
      padding: 3px;
      background: var(--ring-green);
    }
    .story-ring.rainbow { background: var(--ring-gradient); }
    .story-inner {
      width: 100%; height: 100%;
      border-radius: 50%;
      background: var(--bg-feed);
      padding: 2px;
      overflow: hidden;
    }
    .story-inner img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; opacity: 0.9; }
    .story-user { font-size: 12px; color: #e5e7eb; text-align: center; max-width: 79px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    .post {
      background: var(--bg-feed);
      margin-bottom: 16px;
    }
    .post-header {
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .post-user { display: flex; align-items: center; gap: 12px; background: none; border: none; cursor: pointer; color: inherit; }
    .post-avatar { width: 32px; height: 32px; border-radius: 50%; overflow: hidden; background: var(--border); }
    .post-avatar img { width: 100%; height: 100%; object-fit: cover; opacity: 0.9; }
    .post-username { font-size: 14px; font-weight: 600; color: white; }
    .post-more { background: none; border: none; cursor: pointer; color: white; padding: 4px; }
    .post-more svg { width: 20px; height: 20px; }
    .post-media {
      width: 100%;
      aspect-ratio: 1 / 1;
      background: var(--bg-post);
      position: relative;
      overflow: hidden;
    }
    .post-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .post-actions {
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
    }
    .post-actions-left { display: flex; align-items: center; gap: 16px; }
    .post-actions-left button, .post-actions-right button {
      background: none; border: none; cursor: pointer;
      display: flex; align-items: center; gap: 4px;
      color: white;
    }
    .post-actions-left button svg, .post-actions-right button svg { width: 24px; height: 24px; }
    .post-actions-left span, .post-actions-right span { font-size: 14px; font-weight: 600; }
    .post-caption { padding: 0 16px 8px; font-size: 14px; line-height: 1.4; color: white; }
    .post-caption strong { font-weight: 600; }
    .post-caption .more { color: #9ca3af; background: none; border: none; cursor: pointer; margin-left: 4px; font-size: 14px; }
    .post-time { padding: 0 16px 12px; font-size: 12px; color: #9ca3af; }

    .banner-vip {
      position: fixed;
      bottom: 56px;
      left: 2.5%;
      right: 2.5%;
      z-index: 9999;
      border-radius: 16px 16px 0 0;
      padding: 10px 16px;
      background: var(--vip-gradient);
      backdrop-filter: blur(24px) saturate(180%);
      border: 1px solid rgba(255,255,255,0.25);
      box-shadow: 0 -8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2);
      animation: slideUpBanner 0.5s ease-out forwards;
    }
    @keyframes slideUpBanner {
      from { opacity: 0; transform: translateY(100%); }
      to { opacity: 1; transform: translateY(0); }
    }
    .banner-vip p { margin: 0; font-size: 13px; font-weight: 700; color: white; line-height: 1.2; }
    .banner-vip .sub { font-size: 11px; color: rgba(255,255,255,0.9); margin-top: 4px; line-height: 1.4; font-weight: 400; }
    .banner-vip .timer { display: inline-flex; align-items: center; gap: 4px; }
    .banner-vip .timer svg { width: 14px; height: 14px; animation: pulseTimer 1.5s ease-in-out infinite; }
    @keyframes pulseTimer {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    .btn-vip {
      position: absolute;
      top: 0;
      right: 0;
      background: white;
      color: #6955d2;
      border: none;
      padding: 5px 11px;
      border-radius: 0 16px 0 8px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      animation: pulseButton 2s ease-in-out infinite;
    }
    @keyframes pulseButton {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.03); }
    }

    .nav-bottom {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 1001;
      padding: 16px 24px;
      background: var(--bg-feed);
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .nav-bottom button {
      background: none;
      border: none;
      cursor: pointer;
      color: white;
      padding: 4px;
    }
    .nav-bottom button svg { width: 24px; height: 24px; display: block; }
    .nav-bottom .profile { width: 24px; height: 24px; border-radius: 50%; overflow: hidden; border: 2px solid white; }
    .nav-bottom .profile img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .hide { display: none !important; }
    .btn-like .like-icon-filled { display: none; }
    .btn-like .like-icon-outline { display: flex; align-items: center; }
    .btn-like.liked .like-icon-filled { display: flex; align-items: center; }
    .btn-like.liked .like-icon-outline { display: none; }`}</style>

      <header className="header">
        <img
          src="https://stalkea.ai/images/logos/logo-insta.png"
          alt="Instagram"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
            const span = e.currentTarget.nextElementSibling
            if (span) {
              span.classList.remove('hide')
            }
          }}
        />
        <span className="hide" style={{ fontWeight: 700, fontSize: 18, color: '#fff' }}>
          Instagram
        </span>
        <div className="header-actions">
          <button type="button" aria-label="Notificações">
            <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z" />
            </svg>
            <span className="badge-dot">3</span>
          </button>
          <button type="button" aria-label="Mensagens" id="btn-direct">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M13.973 20.046 21.77 6.928C22.8 5.195 21.55 3 19.535 3H4.466C2.138 3 .984 5.825 2.646 7.456l4.842 4.752 1.723 7.121c.548 2.266 3.571 2.721 4.762.717Z" />
              <line x1="7.488" x2="15.515" y1="12.208" y2="7.641" />
            </svg>
            <span className="badge-dot">3</span>
          </button>
        </div>
      </header>

      <main className="main">
        <div className="stories-wrap">
          <div className="stories-row">
            <div className="story-item">
              <button type="button" className="story-btn">
                <div className="story-ring">
                  <div className="story-inner">
                    <img src="https://via.placeholder.com/150/1f2937/fff?text=Você" alt="Seu story" />
                  </div>
                </div>
              </button>
              <span className="story-user">Seu story</span>
            </div>
            <div className="story-item">
              <button type="button" className="story-btn">
                <div className="story-ring">
                  <div className="story-inner">
                    <img src="https://via.placeholder.com/150/1f2937/e5e7eb?text=1" alt="" />
                  </div>
                </div>
              </button>
              <span className="story-user">ky0*****</span>
            </div>
            <div className="story-item">
              <button type="button" className="story-btn">
                <div className="story-ring rainbow">
                  <div className="story-inner">
                    <img src="https://via.placeholder.com/150/1f2937/e5e7eb?text=2" alt="" />
                  </div>
                </div>
              </button>
              <span className="story-user">gil*****</span>
            </div>
            <div className="story-item">
              <button type="button" className="story-btn">
                <div className="story-ring rainbow">
                  <div className="story-inner">
                    <img src="https://via.placeholder.com/150/1f2937/e5e7eb?text=3" alt="" />
                  </div>
                </div>
              </button>
              <span className="story-user">gab*****</span>
            </div>
          </div>
        </div>

        <article className="post">
          <div className="post-header">
            <button type="button" className="post-user">
              <div className="post-avatar">
                <img src="https://via.placeholder.com/80/1f2937/e5e7eb?text=gab" alt="" />
              </div>
              <span className="post-username">gab*****</span>
            </button>
            <button type="button" className="post-more" aria-label="Mais">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="5" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="12" cy="19" r="1.5" />
              </svg>
            </button>
          </div>
          <div className="post-media">
            <img
              src="https://via.placeholder.com/600/121824/e5e7eb?text=Post"
              alt="Post"
              loading="lazy"
            />
          </div>
          <div className="post-actions">
            <div className="post-actions-left">
              <button type="button" className="btn-like liked" data-count="3" aria-label="Descurtir">
                <span className="like-icon-filled">
                  <svg fill="#FF3040" viewBox="0 0 48 48">
                    <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z" />
                  </svg>
                </span>
                <span className="like-icon-outline">
                  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </span>
                <span className="like-count">3</span>
              </button>
              <button type="button">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" />
                </svg>
                <span>10</span>
              </button>
              <button type="button">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.973 20.046 21.77 6.928C22.8 5.195 21.55 3 19.535 3H4.466C2.138 3 .984 5.825 2.646 7.456l4.842 4.752 1.723 7.121c.548 2.266 3.571 2.721 4.762.717Z" />
                  <line x1="7.488" x2="15.515" y1="12.208" y2="7.641" />
                </svg>
              </button>
            </div>
            <button type="button">
              <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          </div>
          <p className="post-caption">
            <strong>gab*****</strong> Há muitos anos atrás, ainda havia o lastro do ouro com o dólar e a economia
            dele...{' '}
            <button type="button" className="more">
              mais
            </button>
          </p>
          <p className="post-time">há 6 dias</p>
        </article>

        <article className="post">
          <div className="post-header">
            <button type="button" className="post-user">
              <div className="post-avatar">
                <img src="https://via.placeholder.com/80/1f2937/e5e7eb?text=sou" alt="" />
              </div>
              <span className="post-username">sou*****</span>
            </button>
            <button type="button" className="post-more" aria-label="Mais">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="5" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="12" cy="19" r="1.5" />
              </svg>
            </button>
          </div>
          <div className="post-media">
            <img
              src="https://via.placeholder.com/600/121824/e5e7eb?text=Post2"
              alt="Post"
              loading="lazy"
            />
          </div>
          <div className="post-actions">
            <div className="post-actions-left">
              <button type="button" className="btn-like" data-count="27" aria-label="Curtir">
                <span className="like-icon-filled">
                  <svg fill="#FF3040" viewBox="0 0 48 48">
                    <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z" />
                  </svg>
                </span>
                <span className="like-icon-outline">
                  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </span>
                <span className="like-count">27</span>
              </button>
              <button type="button">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" />
                </svg>
                <span>24</span>
              </button>
              <button type="button">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M13.973 20.046 21.77 6.928C22.8 5.195 21.55 3 19.535 3H4.466C2.138 3 .984 5.825 2.646 7.456l4.842 4.752 1.723 7.121c.548 2.266 3.571 2.721 4.762.717Z" />
                  <line x1="7.488" x2="15.515" y1="12.208" y2="7.641" />
                </svg>
              </button>
            </div>
            <button type="button">
              <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          </div>
          <p className="post-caption">
            <strong>sou*****</strong> Eu te amo tanto! 🤍
          </p>
          <p className="post-time">16 de fevereiro de 2026</p>
        </article>
      </main>

      <div className="banner-vip">
        <p>
          ⚡ Prévia disponível por{' '}
          <span className="timer">
            9:51{' '}
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
        </p>
        <p className="sub">
          Você ganhou 10 minutos para testar gratuitamente nossa ferramenta, mas para liberar todas as funcionalidades e
          ter acesso permanente é necessário ser um membro VIP.
        </p>
        <button type="button" className="btn-vip">
          Virar VIP
        </button>
      </div>

      <nav className="nav-bottom">
        <button type="button" aria-label="Início">
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </button>
        <button type="button" aria-label="Busca">
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <button type="button" aria-label="Novo">
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 4v16m8-8H4" />
          </svg>
        </button>
        <button type="button" aria-label="Reels">
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
        <button type="button" aria-label="Perfil">
          <div className="profile">
            <img src="https://via.placeholder.com/48/1f2937/fff?text=Você" alt="Perfil" />
          </div>
        </button>
      </nav>
    </div>
  )
}

export default FeedPage

