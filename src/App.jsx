import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import PageWrapper from './components/PageWrapper.jsx'
import Navbar from './components/Navbar.jsx'
import ScrollReveal from './components/ScrollReveal.jsx'
import Footer from './components/Footer.jsx'
import FAQ from './components/FAQ.jsx'
import BriefPage from './pages/BriefPage.jsx'
import InsightsPage from './pages/InsightsPage.jsx'
import ArticlePage from './pages/ArticlePage.jsx'
import InvestPage from './pages/InvestPage.jsx'

function Home() {
  return (
    <>
      <Navbar />
      <ScrollReveal />
      <FAQ />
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
      <Route path="/insights" element={<PageWrapper><InsightsPage /></PageWrapper>} />
      <Route path="/insights/:slug" element={<PageWrapper><ArticlePage /></PageWrapper>} />
      <Route path="/invest" element={<PageWrapper><InvestPage /></PageWrapper>} />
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
