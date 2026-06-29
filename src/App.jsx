import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import PageWrapper from './components/PageWrapper.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Footer from './components/Footer.jsx'
import Page from './components/Page.jsx'
import PublishPage from './pages/PublishPage.jsx'
import JoinPage from './pages/JoinPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import EthicsPage from './pages/EthicsPage.jsx'
import TermsPage from './pages/TermsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Footer />
    </>
  )
}

function BriefPage() {
  return (
    <Page
      eyebrow="The Brief"
      title="The Brief"
      path="/brief"
      lead="The full brief is being written. The short version: we study how the world's defence technology is engineered, drawn only from open and declassified sources, and we put that knowledge in the hands of India's builders, responsibly and with intent. The complete version, setting out what we share, how, and the lines we will not cross, is coming soon."
    />
  )
}

function MissionPage() {
  return (
    <Page
      eyebrow="The Mission"
      title="Knowledge as a national asset"
      path="/mission"
      lead="India has chosen to build its own defence. The budget is here, the talent is here. What is missing is organised knowledge of how proven systems are actually engineered, so the same ground gets covered again and again. DragAura exists to close that gap, and to turn open knowledge into a national asset so the country never has to start from zero again. We are starting where it matters most: India itself, and the capabilities of Pakistan and China that it must understand, all studied from the open record."
    />
  )
}

function ResearchPage() {
  return (
    <Page
      eyebrow="Research"
      title="Read the Research"
      path="/research"
      lead="Our first studies of how the world's defence technology is engineered are in the works. They will appear here, in the open, built only from open and declassified sources. Leave your email on the home page and you will be the first to read them."
    />
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
      <Route path="/brief" element={<PageWrapper><BriefPage /></PageWrapper>} />
      <Route path="/mission" element={<PageWrapper><MissionPage /></PageWrapper>} />
      <Route path="/research" element={<PageWrapper><ResearchPage /></PageWrapper>} />
      <Route path="/publish" element={<PageWrapper><PublishPage /></PageWrapper>} />
      <Route path="/join" element={<PageWrapper><JoinPage /></PageWrapper>} />
      <Route path="/privacy" element={<PageWrapper><PrivacyPage /></PageWrapper>} />
      <Route path="/ethics" element={<PageWrapper><EthicsPage /></PageWrapper>} />
      <Route path="/terms" element={<PageWrapper><TermsPage /></PageWrapper>} />
      <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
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
