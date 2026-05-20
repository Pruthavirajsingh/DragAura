import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import PageWrapper from './components/PageWrapper.jsx'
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

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
      <Route path="/brief" element={<PageWrapper><BriefPage /></PageWrapper>} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
