import { useEffect } from 'react'

function VipPage() {
  useEffect(() => {
    // injeta o CSS original do stalkea (root-zQuPsh3d.css) uma única vez
    if (!document.getElementById('vip-css-root')) {
      const link = document.createElement('link')
      link.id = 'vip-css-root'
      link.rel = 'stylesheet'
      link.href = 'https://stalkea.ai/assets/root-zQuPsh3d.css'
      document.head.appendChild(link)
    }
  }, [])

  useEffect(() => {
    // corrige imagens relativas /images/... para apontar para o domínio original
    const imgs = Array.from(document.querySelectorAll('.cta-page img')) || []
    imgs.forEach((img) => {
      const src = img.getAttribute('src')
      if (src && src.startsWith('/images/')) {
        img.src = `https://stalkea.ai${src}`
      }
    })
  }, [])

  return (
    <div className="cta-page min-h-screen bg-[#040607] text-white relative">
      <canvas
        className="fixed top-0 left-0 w-full h-full pointer-events-none matrix-canvas"
        width="447"
        height="708"
      />

      {/* Barra de contagem regressiva */}
      <div className="cta-timer-bar">
        <p>
          <strong style={{ fontWeight: 900 }}>
            Finalize sua compra em <span id="countdown">08:36</span>
          </strong>
          <br />
          <span style={{ display: 'inline-block', marginTop: 3 }}>
            Ao zerar o cronômetro, nunca mais será possível acessar o instagram de afael..
          </span>
        </p>
        <div
          style={{
            overflow: 'hidden',
            maxWidth: 200,
            opacity: 1,
            marginLeft: 12,
            transition: 'max-width 0.3s, opacity 0.3s, margin-left 0.3s',
          }}
        >
          <button type="button" className="cta-timer-button" style={{ whiteSpace: 'nowrap' }}>
            Desbloquear
            <br />
            Acesso Agora
          </button>
        </div>
      </div>

      <div className="cta-container">
        {/* Logo e título */}
        <div className="cta-logo-section">
          <img
            alt="Stalkea.ai Logo"
            src="https://stalkea.ai/images/logos/logo-vert-transparente.png"
          />
          <h1 className="cta-main-title">
            A maior ferramenta
            <br />
            de <span className="cta-gradient">Stalker</span> do Brasil
          </h1>
        </div>

        {/* Card do perfil */}
        <div className="cta-profile-card">
          <div className="cta-profile-card-content">
            <div className="cta-profile-card-avatar-wrapper">
              <div className="cta-profile-card-avatar-border">
                <div className="cta-profile-card-avatar-inner">
                  <img
                    alt="Perfil"
                    className="cta-profile-card-avatar-img"
                    src="https://proxt-insta.projetinho-solo.workers.dev/?url=https%3A%2F%2Fscontent-bos5-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F548872041_18294124867265725_1365292984011686668_n.jpg%3Fstp%3Ddst-jpg_e0_s150x150_tt6%26cb%3D8438d1d6-5c681109%26efg%3DeyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby42NDAuYzIifQ%26_nc_ht%3Dscontent-bos5-1.cdninstagram.com%26_nc_cat%3D101%26_nc_oc%3DQ6cZ2QFFyvWfkL6rzC32OiGnxroG0hNR54dUNa0j6eUHYnz414S2yENpGibHSUDNyT6dmSs%26_nc_ohc%3DpexHq_MzkJMQ7kNvwEIZ8K8%26_nc_gid%3DHa-3i6xqCgh5DkrbeouG8A%26edm%3DAO4kU9EBAAAA%26ccb%3D7-5%26ig_cache_key%3DGGkftyC9pDDeaP5AAAyDWT68fvISbmNDAQAB1501500j-ccb7-5-cb8438d1d6-5c681109%26oh%3D00_AfvhW2d3l3wAeoRBxjJ6Fh4V6-BHiLQrZWXQ11-yswnkKQ%26oe%3D69A785A1%26_nc_sid%3D164c1d"
                  />
                </div>
              </div>
            </div>
            <div className="cta-profile-card-info">
              <h2 className="cta-profile-card-username">afael.</h2>
              <p className="cta-profile-card-name">@phlafael</p>
              <div className="cta-profile-card-stats">
                <div className="cta-profile-card-stat">
                  <span className="cta-profile-card-stat-number">0</span>
                  <span className="cta-profile-card-stat-label"> posts</span>
                </div>
                <div className="cta-profile-card-stat">
                  <span className="cta-profile-card-stat-number">85</span>
                  <span className="cta-profile-card-stat-label"> seguidores</span>
                </div>
                <div className="cta-profile-card-stat">
                  <span className="cta-profile-card-stat-number">91</span>
                  <span className="cta-profile-card-stat-label"> seguindo</span>
                </div>
              </div>
            </div>
          </div>
          <p className="cta-profile-card-bio">💍| @ecvitoria</p>
        </div>

        {/* Badge de espionagem finalizada */}
        <div className="cta-profile-card-badge">
          <p className="cta-badge-text">
            <strong className="cta-badge-title">Espionagem 100% finalizada!</strong> 🥳
            <br />
            <span className="cta-badge-line-1">Adquira seu acesso VIP e tenha</span>
            <br />
            <span className="cta-badge-line-2">acesso imediatamente a:</span>
          </p>
        </div>

        <div className="cta-scroll-indicator">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>

        {/* Seção de features / benefícios */}
        <div className="cta-features-section">
          {/* Mídias */}
          <div className="cta-feature-item">
            <div className="cta-feature-header">
              <div className="cta-headline-cta">
                <svg className="cta-feature-icon" fill="none" stroke="#6B59D8" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
                <h3 className="cta-feature-title">Veja Mídias de afael.</h3>
              </div>
              <p className="cta-feature-desc">
                Veja todas as mídias recebidas e
                <br />
                enviadas, incluindo itens apagados.
              </p>
            </div>
            <div className="cta-media-grid-instagram">
              <div className="cta-media-item-gallery" style={{ gridArea: 'span 2 / span 2' }}>
                <img
                  alt=""
                  src="/images/screenshots/fotoblur1.jpg"
                  style={{ filter: 'blur(12px)', transition: 'filter 0.5s' }}
                />
                <div className="cta-media-overlay">
                  <svg
                    width="32"
                    height="32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
              </div>
              <div className="cta-media-item-gallery">
                <img
                  alt=""
                  src="/images/screenshots/nudes1-chat1.jpg"
                  style={{ filter: 'blur(12px)', transition: 'filter 0.5s' }}
                />
                <div className="cta-media-overlay">
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
              </div>
              <div className="cta-media-item-gallery">
                <img
                  alt=""
                  src="/images/screenshots/nudes1-chat2.jpg"
                  style={{ filter: 'blur(12px)', transition: 'filter 0.5s' }}
                />
                <div className="cta-media-overlay">
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
              </div>
              <div className="cta-media-item-gallery">
                <img
                  alt=""
                  src="/images/screenshots/pack1.1.chat2.png"
                  style={{ filter: 'blur(12px)', transition: 'filter 0.5s' }}
                />
                <div className="cta-media-overlay">
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
              </div>
              <div className="cta-media-item-gallery">
                <img
                  alt=""
                  src="/images/screenshots/chat2.nudes1.png"
                  style={{ filter: 'blur(12px)', transition: 'filter 0.5s' }}
                />
                <div className="cta-media-overlay">
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
              </div>
              <div className="cta-media-item-gallery">
                <img
                  alt=""
                  src="/images/screenshots/chat5.1a.png"
                  style={{ filter: 'blur(12px)', transition: 'filter 0.5s' }}
                />
                <div className="cta-media-overlay">
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Localização em tempo real */}
          <div className="cta-feature-item">
            <div className="cta-feature-header">
              <div className="cta-headline-cta">
                <svg className="cta-feature-icon" fill="none" stroke="#6B59D8" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <h3 className="cta-feature-title">Localização em tempo real</h3>
              </div>
              <p className="cta-feature-desc">
                Veja onde afael. está agora, e
                <br />
                os últimos locais por onde passou.
              </p>
            </div>
            <div className="cta-map-preview">
              <div className="cta-map-container">
                <div className="cta-map-image-wrapper">
                  <img alt="Mapa" src="/images/screenshots/fundomaps.png" />
                  <div className="cta-location-profile">
                    <img
                      alt="Profile"
                      className="cta-location-profile-img"
                      src="https://proxt-insta.projetinho-solo.workers.dev/?url=https%3A%2F%2Fscontent-bos5-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F548872041_18294124867265725_1365292984011686668_n.jpg%3Fstp%3Ddst-jpg_e0_s150x150_tt6%26cb%3D8438d1d6-5c681109%26efg%3DeyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby42NDAuYzIifQ%26_nc_ht%3Dscontent-bos5-1.cdninstagram.com%26_nc_cat%3D101%26_nc_oc%3DQ6cZ2QFFyvWfkL6rzC32OiGnxroG0hNR54dUNa0j6eUHYnz414S2yENpGibHSUDNyT6dmSs%26_nc_ohc%3DpexHq_MzkJMQ7kNvwEIZ8K8%26_nc_gid%3DHa-3i6xqCgh5DkrbeouG8A%26edm%3DAO4kU9EBAAAA%26ccb%3D7-5%26ig_cache_key%3DGGkftyC9pDDeaP5AAAyDWT68fvISbmNDAQAB1501500j-ccb7-5-cb8438d1d6-5c681109%26oh%3D00_AfvhW2d3l3wAeoRBxjJ6Fh4V6-BHiLQrZWXQ11-yswnkKQ%26oe%3D69A785A1%26_nc_sid%3D164c1d"
                    />
                  </div>
                </div>
                <div className="cta-location-info">
                  <div className="cta-location-name">Localização Atual</div>
                  <p className="cta-profile-card-name">@phlafael</p>
                  <button type="button" className="cta-message-system-btn">
                    Ver
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stories e posts ocultos */}
          <div className="cta-feature-item">
            <div className="cta-feature-header">
              <div className="cta-headline-cta">
                <svg className="cta-feature-icon" fill="none" stroke="#8B2C8B" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <h3 className="cta-feature-title">Stories e posts ocultos</h3>
              </div>
              <p className="cta-feature-desc">
                Veja stories de &quot;Melhores Amigos&quot; e
                <br />
                posts que afael. ocultou de você.
              </p>
            </div>
            <div className="cta-stories-grid">
              <div className="cta-story-item" data-image="cf1.png">
                <svg
                  className="cta-story-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <p className="cta-story-text">Conteúdo restrito</p>
              </div>
              <div className="cta-story-item" data-image="cf2.png">
                <svg
                  className="cta-story-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <p className="cta-story-text">Conteúdo restrito</p>
              </div>
            </div>
          </div>

          {/* Mensagens do Direct */}
          <div className="cta-feature-item" style={{ borderBottom: 'none' }}>
            <div className="cta-feature-header">
              <div className="cta-headline-cta">
                <svg className="cta-feature-icon" fill="none" stroke="#00A1E0" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <h3 className="cta-feature-title">Mensagens do Direct</h3>
              </div>
              <p className="cta-feature-desc">
                Veja literalmente todas as mensagens de
                <br />
                afel., incluindo mensagens temporárias
              </p>
            </div>
            <div className="cta-chat-preview">
              <div className="cta-chat-header">
                <div className="cta-chat-user-info">
                  <div className="cta-chat-avatar" />
                  <div>
                    <div className="cta-chat-name">afael.</div>
                    <div className="cta-chat-status">
                      <span className="cta-status-dot" />
                      online
                    </div>
                  </div>
                </div>
              </div>
              <div className="cta-chat-messages">
                <div className="cta-message">
                  <div className="cta-message-video">
                    <div style={{ color: 'white', fontSize: 'clamp(12px,3vw,14px)' }}>
                      E aí, bora ver tudo do instagram de afael.?
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cta-scroll-indicator cta-scroll-indicator-tool">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>

        {/* Bloco de preço + benefícios + CTA */}
        <div className="cta-tool-section" id="pricing-section">
          <div className="cta-tool-logo cta-tool-logo-big">
            <img
              alt="Stalkea.ai Logo"
              src="https://stalkea.ai/images/logos/logo-vert-transparente.png"
            />
          </div>
          <div className="cta-tool-title">
            Com o <span className="cta-gradient">Stalkea.ai</span> você vai ter
            <br />
            acesso completo ao instagram
            <br />
            de afael. por apenas:
          </div>

          <div className="cta-pricing-value-container">
            <p className="cta-pricing-old-price">De: R$ 279,90</p>
            <div className="cta-pricing-current-price">
              <p className="cta-pricing-amount">
                R$ 37<span className="cta-pricing-cents">,00</span>
              </p>
            </div>
          </div>

          <ul className="cta-pricing-benefits">
            <li className="cta-pricing-benefit-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Todas as mensagens do direct de afael.</span>
            </li>
            <li className="cta-pricing-benefit-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Todas as fotos sem censura (incluindo apagadas)</span>
            </li>
            <li className="cta-pricing-benefit-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Localização em tempo real e locais que esteve</span>
            </li>
            <li className="cta-pricing-benefit-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Alerta sempre que afael. interagir com alguém</span>
            </li>
            <li className="cta-pricing-benefit-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>2 bônus surpresa avaliados em R$120,00</span>
            </li>
          </ul>

          <a
            href="https://go.perfectpay.com.br/PPU38CQ4ST0?utm_source=direto&sck=1772205190086_17722052158764&src=direto&ref=phlafael"
            className="cta-pricing-cta-button"
          >
            <span className="cta-pricing-cta-main">Acessar tudo agora mesmo</span>
            <span className="cta-pricing-cta-sub">Acesso liberado em até 2 minutos</span>
          </a>
        </div>

        {/* Garantia / atenção / FAQs - versão compacta mas fiel no texto */}
        <div className="cta-attention-alert">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <span>
            As informações acessadas são <strong>extremamente sensíveis</strong>. Use com
            responsabilidade.
          </span>
        </div>

        <div className="cta-guarantee-box">
          <h3>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            Garantia de 30 Dias
          </h3>
          <p>
            Teste sem risco! Se não gostar ou por algum motivo não se adaptar, devolvemos 100% do seu
            dinheiro.
          </p>
        </div>
      </div>
    </div>
  )
}

export default VipPage

