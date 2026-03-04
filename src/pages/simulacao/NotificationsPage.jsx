import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function NotificationsPage() {
  const navigate = useNavigate()

  useEffect(() => {
    // garante CSS global do stalkea (mesmo usado na VipPage)
    if (!document.getElementById('vip-css-root')) {
      const link = document.createElement('link')
      link.id = 'vip-css-root'
      link.rel = 'stylesheet'
      link.href = 'https://stalkea.ai/assets/root-zQuPsh3d.css'
      document.head.appendChild(link)
    }
  }, [])

  useEffect(() => {
    // corrige imagens relativas /images/notifications/... para o domínio original
    const imgs = Array.from(document.querySelectorAll('.notif-page img')) || []
    imgs.forEach((img) => {
      const src = img.getAttribute('src')
      if (src && src.startsWith('/images/notifications/')) {
        img.src = `https://stalkea.ai${src}`
      }
    })
  }, [])

  function handleBack() {
    const p = new URLSearchParams(window.location.search)
    const q = p.toString()
    navigate('/simulacao/feed' + (q ? '?' + q : ''))
  }

  return (
    <div className="notif-page">
      <header className="notif-header">
        <div className="notif-header-content">
          <button type="button" className="notif-back-btn" onClick={handleBack} aria-label="Voltar">
            <svg width="29" height="29" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18L9 12L15 6"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <h1 className="notif-header-title">phlafael</h1>
        </div>
      </header>

      <div className="notif-container">
        <section className="notif-section">
          <h2 className="notif-section-title">Hoje</h2>

          <div className="notif-item" style={{ cursor: 'pointer' }}>
            <div className="notif-row">
              <div className="notif-avatar-col">
                <div className="notif-single-avatar" style={{ position: 'relative' }}>
                  <img
                    alt=""
                    className="notif-avatar-img notif-avatar-full notif-blur"
                    src="/images/notifications/post-image-1.png"
                  />
                  <div className="notif-lock-icon">
                    <svg
                      fill="none"
                      stroke="#F9F9F9"
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      style={{ filter: 'drop-shadow(0 0 4px #000)', opacity: 0.85 }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="notif-text-col">
                <span className="notif-text">
                  <span className="notif-username">Kau******</span> curtiu seu comentário:
                  <span className="notif-content"> Delíciaaaa 😍😍😍</span>{' '}
                  <span className="notif-time">48 min</span>
                </span>
              </div>
              <div className="notif-right-col">
                <img
                  alt=""
                  className="notif-thumbnail notif-blur-thumb"
                  width="44"
                  height="44"
                  src="/images/notifications/post-image-1.png"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="notif-section">
          <h2 className="notif-section-title">Ontem</h2>

          <div className="notif-item" style={{ cursor: 'pointer' }}>
            <div className="notif-row">
              <div className="notif-avatar-col">
                <div className="notif-single-avatar" style={{ position: 'relative' }}>
                  <img
                    alt=""
                    className="notif-avatar-img notif-avatar-full"
                    src="https://proxt-insta.projetinho-solo.workers.dev/?url=https%3A%2F%2Fscontent-vie1-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F619208059_17849119458664251_5257364784072902471_n.jpg%3Fstp%3Ddst-jpg_e0_s150x150_tt6%26efg%3DeyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0%26_nc_ht%3Dscontent-vie1-1.cdninstagram.com%26_nc_cat%3D103%26_nc_oc%3DQ6cZ2QGmXR55TTAyT0HfhrsGtjbwYpht9KZufuRl26lLrw8_0npci0duO-Ep5fFLbz6Y9sw%26_nc_ohc%3DM679W2rtZYkQ7kNvwGKozfg%26_nc_gid%3DWO1r_8JkP6GUwwiQ4yW2Dw%26edm%3DAOG-cTkBAAAA%26ccb%3D7-5%26ig_cache_key%3DGHtd6CQ7H_P4rWk-AEdHUJlq6fVIbmNDAQAB1501500j-ccb7-5%26oh%3D00_AfzyzyYx1aieYiCULu44T2WHhH_QMmmGeMVNdh9zFfJk8A%26oe%3D69ADFC6B%26_nc_sid%3D17ea04"
                  />
                </div>
              </div>
              <div className="notif-text-col">
                <span className="notif-text">
                  <span className="notif-username">tec*****</span> começou a seguir você.{' '}
                  <span className="notif-time">9 h</span>
                </span>
              </div>
              <div className="notif-right-col">
                <button type="button" className="notif-btn notif-btn-secondary">
                  Seguindo
                </button>
              </div>
            </div>
          </div>

          <div className="notif-item" style={{ cursor: 'pointer' }}>
            <div className="notif-row">
              <div className="notif-avatar-col">
                <div className="notif-single-avatar" style={{ position: 'relative' }}>
                  <img
                    alt=""
                    className="notif-avatar-img notif-avatar-full"
                    src="https://proxt-insta.projetinho-solo.workers.dev/?url=https%3A%2F%2Fscontent-vie1-1.cdninstagram.com%2Fv%2Ft51.2885-19%2F266555412_456118595857644_2959511123783127696_n.jpg%3Fstp%3Ddst-jpg_e0_s150x150_tt6%26efg%3DeyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0%26_nc_ht%3Dscontent-vie1-1.cdninstagram.com%26_nc_cat%3D100%26_nc_oc%3DQ6cZ2QGmXR55TTAyT0HfhrsGtjbwYpht9KZufuRl26lLrw8_0npci0duO-Ep5fFLbz6Y9sw%26_nc_ohc%3Di9Lwg29tQFcQ7kNvwFxB1ks%26_nc_gid%3DWO1r_8JkP6GUwwiQ4yW2Dw%26edm%3DAOG-cTkBAAAA%26ccb%3D7-5%26ig_cache_key%3DGBRQ4w-srOFi1p4BAJAS6dmvSxIpbkULAAAB1501500j-ccb7-5%26oh%3D00_AfygvTQNIWwN8LGIqPglb5BgD4G7ijcQgrzg0PaToERZAw%26oe%3D69AE2994%26_nc_sid%3D17ea04"
                  />
                </div>
              </div>
              <div className="notif-text-col">
                <span className="notif-text">
                  <span className="notif-username">mia*****</span> começou a seguir você.{' '}
                  <span className="notif-time">12 h</span>
                </span>
              </div>
              <div className="notif-right-col">
                <button type="button" className="notif-btn notif-btn-secondary">
                  Seguindo
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="notif-section">
          <h2 className="notif-section-title">Últimos 7 dias</h2>

          <div className="notif-item" style={{ cursor: 'pointer' }}>
            <div className="notif-row">
              <div className="notif-avatar-col">
                <div className="notif-single-avatar" style={{ position: 'relative' }}>
                  <img
                    alt=""
                    className="notif-avatar-img notif-avatar-full notif-blur"
                    src="/images/notifications/foto-sugerida1.jpg"
                  />
                  <div className="notif-lock-icon">
                    <svg
                      fill="none"
                      stroke="#F9F9F9"
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      style={{ filter: 'drop-shadow(0 0 4px #000)', opacity: 0.85 }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="notif-text-col">
                <span className="notif-text">
                  Nova sugestão para seguir:{' '}
                  <span className="notif-username">_bru*******</span>.{' '}
                  <span className="notif-time">1 d</span>
                </span>
              </div>
              <div className="notif-right-col">
                <button type="button" className="notif-btn notif-btn-primary">
                  Seguir
                </button>
              </div>
            </div>
          </div>

          <div className="notif-item" style={{ cursor: 'pointer' }}>
            <div className="notif-row">
              <div className="notif-avatar-col">
                <div className="notif-multi-avatar">
                  <div className="notif-multi-avatar-top">
                    <img
                      alt=""
                      className="notif-avatar-img notif-blur"
                      src="/images/notifications/avatar-chat1.png"
                      style={{ width: 32, height: 32 }}
                    />
                  </div>
                  <div className="notif-multi-avatar-bottom">
                    <img
                      alt=""
                      className="notif-avatar-img notif-blur"
                      src="/images/notifications/avatar-chat3.png"
                      style={{ width: 32, height: 32 }}
                    />
                  </div>
                </div>
              </div>
              <div className="notif-text-col">
                <span className="notif-text">
                  <span className="notif-username">Ali*****, _lui*****</span>
                  <span style={{ fontWeight: 'normal' }}> e outras 3 pessoas</span> curtiram seu
                  comentário:
                  <span className="notif-content"> Pegava muito</span>{' '}
                  <span className="notif-time">1 d</span>
                </span>
              </div>
              <div className="notif-right-col">
                <img
                  alt=""
                  className="notif-thumbnail notif-blur-thumb"
                  width="44"
                  height="44"
                  src="/images/notifications/kau-thumb.png"
                />
              </div>
            </div>
          </div>

          {/* Aviso VIP */}
          <div className="notif-vip-notice">
            <svg fill="currentColor" height="16" viewBox="0 0 24 24" width="16">
              <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
              <path d="M11 11h2v6h-2zm0-4h2v2h-2z" />
            </svg>
            <p className="notif-vip-text">
              Somente algumas notificações estão disponíveis para visualização, adquira o plano VIP
              do Stalkea.ai para liberar todas as atividades.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default NotificationsPage

