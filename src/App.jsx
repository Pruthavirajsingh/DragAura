import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ScrollReveal from './components/ScrollReveal.jsx'
import Footer from './components/Footer.jsx'
import BriefPage from './pages/BriefPage.jsx'

function Home() {
  return (
    <>
      <Navbar />
      <ScrollReveal />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/brief" element={<BriefPage />} />
      </Routes>
    </BrowserRouter>
  )
}
