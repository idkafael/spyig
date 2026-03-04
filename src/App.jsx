import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import TrapPage from './pages/TrapPage.jsx'
import ConfirmePage from './pages/ConfirmePage.jsx'
import SenhaPage from './pages/SenhaPage.jsx'
import FeedPage from './pages/simulacao/FeedPage.jsx'
import DirectPage from './pages/simulacao/DirectPage.jsx'
import DirectChatPage from './pages/simulacao/DirectChatPage.jsx'
import NotificationsPage from './pages/simulacao/NotificationsPage.jsx'
import VipPage from './pages/VipPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/trap" element={<TrapPage />} />
      <Route path="/confirme" element={<ConfirmePage />} />
      <Route path="/senha" element={<SenhaPage />} />
      <Route path="/simulacao/feed" element={<FeedPage />} />
      <Route path="/simulacao/direct" element={<DirectPage />} />
      <Route path="/simulacao/direct-chat" element={<DirectChatPage />} />
      <Route path="/simulacao/notificacoes" element={<NotificationsPage />} />
      <Route path="/vip" element={<VipPage />} />
    </Routes>
  )
}

export default App
