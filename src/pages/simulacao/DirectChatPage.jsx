import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function DirectChatPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const names = { fer: 'Fer*****', ws: 'ws_*****', sou: 'sou*****', bru: '𝕭𝖗𝖚****' }
    const params = new URLSearchParams(window.location.search)
    const chat = params.get('chat') || 'fer'
    const nameEl = document.getElementById('chat-user-name')
    if (nameEl) nameEl.textContent = names[chat] || chat
  }, [])

  useEffect(() => {
    const btn = document.getElementById('btn-voltar')
    const handler = () => {
      const p = new URLSearchParams(window.location.search)
      p.delete('chat')
      const q = p.toString()
      navigate('/simulacao/direct' + (q ? '?' + q : ''))
    }
    if (btn) {
      btn.addEventListener('click', handler)
    }
    return () => {
      if (btn) btn.removeEventListener('click', handler)
    }
  }, [navigate])

  useEffect(() => {
    const messagesEl = document.getElementById('chatMessages')
    if (messagesEl) {
      messagesEl.scrollTop = messagesEl.scrollHeight
    }
  }, [])

  return (
    <div>
      <style>{`:root { --bg: #0b1014; --text: #f9f9f9; --text-muted: #9ca3af; --bubble-them: #1c1e21; --bubble-you: #584ff9; --border-header: #1c1e21; --input-bg: #191b1e; --input-icon-bg: #5653fc; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: "Inter", system-ui, sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; -webkit-font-smoothing: antialiased; }
    .chat-area { background-color: var(--bg); flex-direction: column; width: 100%; min-height: 100vh; display: flex; position: relative; }
    .chat-header { z-index: 100; background: var(--bg); border-bottom: 1px solid var(--border-header); justify-content: space-between; align-items: center; padding: 14px 16px; display: flex; position: fixed; top: 0; left: 0; right: 0; }
    .chat-header-left, .chat-user-info { flex: 1; align-items: center; gap: 12px; display: flex; min-width: 0; }
    .back-button { cursor: pointer; background: none; border: none; padding: 4px; color: var(--text); }
    .back-button svg { width: 29px; height: 29px; display: block; }
    .chat-avatar-btn, .chat-name-btn { cursor: pointer; background: none; border: none; padding: 0; text-align: left; }
    .chat-avatar-gradient { background: none; border-radius: 50%; width: 40px; height: 40px; padding: 0; display: inline-block; flex-shrink: 0; }
    .chat-avatar-inner { border-radius: 50%; width: 100%; height: 100%; padding: 0; display: block; overflow: hidden; }
    .chat-avatar-img { object-fit: cover; clip-path: circle(50%); border-radius: 50%; width: 100%; height: 100%; }
    .chat-user-name { color: var(--text); margin: 0; font-size: 16px; font-weight: 600; display: block; }
    .chat-user-status { color: var(--text-muted); margin: 0; font-size: 12px; display: block; }
    .chat-header-right { align-items: center; gap: 16px; display: flex; }
    .header-icon-btn { cursor: pointer; background: none; border: none; justify-content: center; align-items: center; padding: 4px; display: flex; color: var(--text); }
    .header-icon-btn svg { width: 24px; height: 24px; filter: brightness(0) invert(1); }
    .chat-messages { background-color: var(--bg); flex-direction: column; gap: 2px; padding: 16px 12px; display: flex; position: fixed; inset: 60px 0 80px; overflow: visible auto; }
    .message-date { text-align: center; color: var(--text-muted); letter-spacing: .5px; text-transform: uppercase; margin: 16px 0; font-size: 10px; font-weight: 300; }
    .message { align-items: flex-end; gap: 8px; margin-bottom: 2px; display: flex; position: relative; overflow: visible; }
    .message.received { align-self: flex-start; max-width: 76%; }
    .message.sent { flex-direction: row-reverse; align-self: flex-end; max-width: 76%; }
    .message.received + .message.sent, .message.sent + .message.received { margin-top: 9px; }
    .message-avatar { object-fit: cover; clip-path: circle(50%); border-radius: 50%; flex-shrink: 0; width: 28px; height: 28px; }
    .message.received:has(+ .message.received) .message-avatar { visibility: hidden; opacity: 0; }
    .message-bubble { flex-direction: column; max-width: 100%; display: flex; position: relative; overflow: visible; }
    .message.sent .message-bubble { align-items: flex-end; }
    .message.received .message-bubble { align-items: flex-start; }
    .message-content { overflow-wrap: break-word; word-break: normal; white-space: normal; box-sizing: border-box; border-radius: 18px; min-width: 0; max-width: 100%; padding: 10px 12px; font-size: 15px; line-height: 20px; display: inline-block; user-select: none; }
    .message.received .message-content { color: var(--text); background-color: var(--bubble-them); }
    .message.sent .message-content { color: var(--text); background: var(--bubble-you); align-self: flex-end; }
    .message-content-heart { background: none !important; border: none !important; border-radius: 0 !important; padding: 8px 0 !important; font-size: 56px !important; line-height: 1 !important; display: inline-block !important; }
    .message-unread-divider { align-items: center; gap: 12px; margin: 16px 0; padding: 0 20px; display: flex; }
    .message-unread-line { background: #a0a0a0; flex: 1; height: .5px; }
    .message-unread-text { color: #a0a0a0; letter-spacing: 0; font-size: 8.64px; font-weight: 600; }
    .message-reaction { cursor: pointer; background-color: #191b1e; border: 2px solid var(--bg); border-radius: 14px; justify-content: center; align-items: center; padding: 2.7px 7px; font-size: 13px; display: flex; position: absolute; bottom: -20px; left: 4px; box-shadow: 0 2px 4px rgba(0,0,0,.3); }
    .message.received .message-reaction { left: -4px; right: auto; }
    .message:has(.message-reaction) { margin-bottom: 20px; }
    .blurred-history-section { flex-direction: column; gap: 2px; padding-bottom: 6px; display: flex; position: relative; }
    .blurred-history-msg { filter: blur(5px); opacity: .7; pointer-events: none; }
    .message-input-container { z-index: 100; box-sizing: border-box; background: var(--bg); align-items: center; height: 80px; padding: 12px 16px; display: flex; position: fixed; bottom: 0; left: 0; right: 0; }
    .message-input-wrapper { box-sizing: border-box; background-color: var(--input-bg); border: none; border-radius: 9999px; outline: none; flex-shrink: 0; align-items: center; gap: 12px; width: 100%; min-width: 0; max-width: 100%; padding: 12px 8px; display: flex; overflow: hidden; }
    .message-input-icon { background-color: var(--input-icon-bg); border-radius: 50%; flex-shrink: 0; justify-content: center; align-items: center; width: 35px; height: 35px; display: flex; }
    .message-input-icon svg { width: 20px; height: 20px; fill: white; }
    .message-input { color: var(--text); background: none; border: none; outline: none; flex: 1; width: 100%; min-width: 0; max-width: 100%; padding: 10px 0; font-size: 14px; font-family: inherit; }
    .message-input::placeholder { color: #8e9399; }
    .message-input-actions { flex-shrink: 0; align-items: center; gap: 10px; padding-right: 12px; display: flex; }
    .input-action-icon { cursor: pointer; justify-content: center; align-items: center; padding: 4px; display: flex; color: var(--text); }
    .input-action-icon svg { width: 22px; height: 22px; filter: brightness(0) invert(1); }
    .blur-word { filter: blur(4px); background: rgba(255,255,255,.2); border-radius: 4px; padding: 2px 4px; }`}</style>

      <div className="chat-area">
        <div className="chat-header">
          <div className="chat-header-left">
            <button
              type="button"
              className="back-button"
              id="btn-voltar"
              aria-label="Voltar"
            >
              <svg width="29" height="29" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15.6 18.6L8.4 12L15.6 5.4"
                  stroke="#F9F9F9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="chat-user-info">
              <button
                type="button"
                className="chat-avatar-btn"
                aria-label="Avatar do usuário"
              >
                <span className="chat-avatar-gradient">
                  <span className="chat-avatar-inner">
                    <img
                      alt=""
                      className="chat-avatar-img"
                      width="40"
                      height="40"
                      src="https://stalkea.ai/images/screenshots/chat1.png"
                    />
                  </span>
                </span>
              </button>
              <button type="button" className="chat-name-btn">
                <span className="chat-user-name" id="chat-user-name">
                  Fer*****
                </span>
                <span className="chat-user-status">Online</span>
              </button>
            </div>
          </div>
          <div className="chat-header-right">
            <button
              type="button"
              className="header-icon-btn"
              aria-label="Ligação de áudio"
            >
              <svg
                aria-label="Ligação de áudio"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <path d="M18.227 22.912c-4.913 0-9.286-3.627-11.486-5.828C4.486 14.83.731 10.291.921 5.231a3.289 3.289 0 0 1 .908-2.138 17.116 17.116 0 0 1 1.865-1.71 2.307 2.307 0 0 1 3.004.174 13.283 13.283 0 0 1 3.658 5.325 2.551 2.551 0 0 1-.19 1.941l-.455.853a.463.463 0 0 0-.024.387 7.57 7.57 0 0 0 4.077 4.075.455.455 0 0 0 .386-.024l.853-.455a2.548 2.548 0 0 1 1.94-.19 13.278 13.278 0 0 1 5.326 3.658 2.309 2.309 0 0 1 .174 3.003 17.319 17.319 0 0 1-1.71 1.866 3.29 3.29 0 0 1-2.138.91 10.27 10.27 0 0 1-.368.006Z" />
              </svg>
            </button>
            <button
              type="button"
              className="header-icon-btn"
              aria-label="Ligação de vídeo"
            >
              <svg
                aria-label="Ligação de vídeo"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <rect
                  fill="none"
                  height="18"
                  rx="3"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  width="17"
                  x="1"
                  y="3"
                />
                <path
                  d="m18 9.146 2.495-2.256A1.5 1.5 0 0 1 23 8.003v7.994a1.5 1.5 0 0 1-2.506 1.113L18 14.854"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="chat-messages" id="chatMessages">
          <div className="message-date">ONTEM, 21:34</div>
          <div className="message received">
            <img
              alt=""
              className="message-avatar"
              src="https://stalkea.ai/images/screenshots/chat1.png"
            />
            <div className="message-bubble">
              <div className="message-content">Amor</div>
            </div>
          </div>
          <div className="message received">
            <img
              alt=""
              className="message-avatar"
              src="https://stalkea.ai/images/screenshots/chat1.png"
            />
            <div className="message-bubble">
              <div className="message-content">Ta podendo falar?</div>
            </div>
          </div>
          <div className="message sent">
            <div className="message-bubble">
              <div className="message-content">Oii bb</div>
            </div>
          </div>
          <div className="message received">
            <img
              alt=""
              className="message-avatar"
              src="https://stalkea.ai/images/screenshots/chat1.png"
            />
            <div className="message-bubble">
              <div className="message-content">
                Perai que <span className="blur-word">* ** *** ** **</span>
              </div>
            </div>
          </div>
          <div className="message sent">
            <div className="message-bubble">
              <div className="message-content">kkkkkkkkk</div>
            </div>
          </div>
          <div className="message received">
            <img
              alt=""
              className="message-avatar"
              src="https://stalkea.ai/images/screenshots/chat1.png"
            />
            <div className="message-bubble">
              <div className="message-content">🦌🦌🦌 kkkk</div>
              <div className="message-reaction">😂</div>
            </div>
          </div>
          <div className="message received message-heart">
            <img
              alt=""
              className="message-avatar"
              src="https://stalkea.ai/images/screenshots/chat1.png"
            />
            <div className="message-bubble">
              <div className="message-content-heart">❤️</div>
            </div>
          </div>
          <div className="message sent">
            <div className="message-bubble">
              <div className="message-content">Tá aonde</div>
            </div>
          </div>
          <div className="message sent">
            <div className="message-bubble">
              <div className="message-content">Na sua prima?</div>
            </div>
          </div>
          <div className="message received">
            <img
              alt=""
              className="message-avatar"
              src="https://stalkea.ai/images/screenshots/chat1.png"
            />
            <div className="message-bubble">
              <div className="message-content">Não</div>
            </div>
          </div>
          <div className="message received">
            <img
              alt=""
              className="message-avatar"
              src="https://stalkea.ai/images/screenshots/chat1.png"
            />
            <div className="message-bubble">
              <div className="message-content">
                Casa de <span className="blur-word">** ** ** **</span>
              </div>
            </div>
          </div>
          <div className="message sent">
            <div className="message-bubble">
              <div className="message-content">Tá bom 😘</div>
            </div>
          </div>
          <div className="message-unread-divider">
            <div className="message-unread-line"></div>
            <span className="message-unread-text">Novas mensagens</span>
            <div className="message-unread-line"></div>
          </div>
          <div className="message-date">12:11</div>
          <div className="message received">
            <img
              alt=""
              className="message-avatar"
              src="https://stalkea.ai/images/screenshots/chat1.png"
            />
            <div className="message-bubble">
              <div className="message-content">
                afael. adivinha o que vc esqueceu aqui? kkkk
              </div>
            </div>
          </div>
        </div>

        <div className="message-input-container">
          <div className="message-input-wrapper">
            <div className="message-input-icon">
              <svg width="30" height="30" viewBox="0 0 83 83" fill="none">
                <path
                  d="M35.87 20.23C36.9 20.11 40.2 20.11 43.2 20.24 48.58 20.46 48.69 20.5 51.06 23.14 52.84 25.11 54 25.82 55.5 25.82 58.22 25.82 61.64 28.01 63 30.61 63.9 32.38 64.05 34.78 63.87 45.24 63.66 57.51 63.62 57.79 61.95 59.6 58.82 63 57.05 63.32 41.54 63.32 24.9 63.32 22.87 62.86 20.47 58.59 19.13 56.2 19 54.99 19 44.62 19 31.78 19.57 29.42 23.22 27.2 24.46 26.44 26.42 25.82 27.58 25.82 29.2 25.82 30.17 25.21 31.84 23.14 33.22 21.42 34.66 20.38 35.87 20.23zM41.5 33.06c-5.82 0-10.55 4.72-10.55 10.55s4.73 10.55 10.55 10.55 10.55-4.72 10.55-10.55-4.73-10.55-10.55-10.55zm0 3.52c3.88 0 7.03 3.15 7.03 7.03s-3.15 7.03-7.03 7.03-7.03-3.15-7.03-7.03 3.15-7.03 7.03-7.03z"
                  fill="white"
                />
              </svg>
            </div>
            <input
              placeholder="Mensagem..."
              className="message-input"
              type="text"
              readOnly
            />
            <div className="message-input-actions">
              <div className="input-action-icon" aria-label="Clipe de voz">
                <svg
                  fill="currentColor"
                  height="22"
                  viewBox="0 0 24 24"
                  width="22"
                >
                  <path
                    d="M19.5 10.671v.897a7.5 7.5 0 0 1-15 0v-.897"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <line
                    x1="12"
                    x2="12"
                    y1="19.068"
                    y2="22"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <line
                    x1="8.706"
                    x2="15.104"
                    y1="22"
                    y2="22"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 15.745a4 4 0 0 1-4-4V6a4 4 0 0 1 8 0v5.745a4 4 0 0 1-4 4Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div
                className="input-action-icon"
                aria-label="Adicionar foto ou vídeo"
              >
                <svg
                  fill="currentColor"
                  height="22"
                  viewBox="0 0 24 24"
                  width="22"
                >
                  <path
                    d="M6.549 5.013A1.557 1.557 0 1 0 8.106 6.57a1.557 1.557 0 0 0-1.557-1.557Z"
                    fillRule="evenodd"
                  />
                  <path
                    d="m2 18.605 3.901-3.9a.908.908 0 0 1 1.284 0l2.807 2.806a.908.908 0 0 0 1.283 0l5.534-5.534a.908.908 0 0 1 1.283 0l3.905 3.905"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M18.44 2.004A3.56 3.56 0 0 1 22 5.564h0v12.873a3.56 3.56 0 0 1-3.56 3.56H5.568a3.56 3.56 0 0 1-3.56-3.56V5.563a3.56 3.56 0 0 1 3.56-3.56Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className="input-action-icon" aria-label="GIF ou figurinha">
                <svg
                  fill="currentColor"
                  height="22"
                  viewBox="0 0 24 24"
                  width="22"
                >
                  <path
                    d="M13.11 22H7.416A5.417 5.417 0 0 1 2 16.583V7.417A5.417 5.417 0 0 1 7.417 2h9.166A5.417 5.417 0 0 1 22 7.417v5.836a2.083 2.083 0 0 1-.626 1.488l-6.808 6.664A2.083 2.083 0 0 1 13.11 22Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="8.238" cy="9.943" r="1.335" />
                  <circle cx="15.762" cy="9.943" r="1.335" />
                  <path
                    d="M15.174 15.23a4.887 4.887 0 0 1-6.937-.301"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className="input-action-icon" aria-label="Curtir">
                <svg
                  fill="currentColor"
                  height="22"
                  viewBox="0 0 24 24"
                  width="22"
                >
                  <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DirectChatPage

