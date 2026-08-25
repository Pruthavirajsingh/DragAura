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
import WeaponsHomePage from './pages/WeaponsHomePage.jsx'
import CountryWeaponsPage from './pages/CountryWeaponsPage.jsx'
import WeaponDetailPage from './pages/WeaponDetailPage.jsx'
import WeaponsComparePage from './pages/WeaponsComparePage.jsx'
import IndexPage from './pages/IndexPage.jsx'
import CompaniesPage from './pages/CompaniesPage.jsx'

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
      lead="The full brief is being written. The short version: DragAura is a sovereign, open-source defence-tech intelligence entity, operated under the Tiesverse Foundation. We study, from open and declassified sources, the capabilities that shape modern conflict and how the systems behind them are engineered, and we organise that scattered record into intelligence and knowledge that analysts and builders can act on. The complete version, setting out what we share, how, and the lines we will not cross, is coming soon."
    />
  )
}

function MissionPage() {
  return (
    <Page
      eyebrow="The Mission"
      title="Intelligence as a national asset"
      path="/mission"
      lead="A nation cannot build what it does not understand. The talent and the resources to build defence exist in many places. What is missing is organised intelligence: a clear, verified picture of how the systems that shape modern conflict are built, drawn from the vast but scattered open record. DragAura exists to build that picture and put it in the hands of those who must act on it, so a country no longer has to begin from zero. Intelligence as a national asset, for any nation serious about building its own."
    />
  )
}

function ResearchPage() {
  return (
    <Page
      eyebrow="Research"
      title="Read the Research"
      path="/research"
      lead="Our first open-source studies of the capabilities that shape modern conflict, and of how the systems behind them are engineered, are in the works. They will appear here as they are ready. Use Follow the work or join the team if you want to hear when they go live."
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
      <Route path="/weapons" element={<PageWrapper><WeaponsHomePage /></PageWrapper>} />
      <Route path="/weapons/compare" element={<PageWrapper><WeaponsComparePage /></PageWrapper>} />
      <Route path="/weapons/:countrySlug" element={<PageWrapper><CountryWeaponsPage /></PageWrapper>} />
      <Route path="/weapons/:countrySlug/:weaponSlug" element={<PageWrapper><WeaponDetailPage /></PageWrapper>} />
      <Route path="/index" element={<PageWrapper><IndexPage /></PageWrapper>} />
      <Route path="/companies" element={<PageWrapper><CompaniesPage /></PageWrapper>} />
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
