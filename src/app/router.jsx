import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from '../components/layout/Layout.jsx'
import HomePage from '../features/home/HomePage.jsx'
import ServicesPage from '../features/services/ServicesPage.jsx'
import ServiceDetailPage from '../features/services/ServiceDetailPage.jsx'
import CasesPage from '../features/cases/CasesPage.jsx'
import PortfolioPage from '../features/portfolio/PortfolioPage.jsx'
import ProjectPage from '../features/portfolio/ProjectPage.jsx'
import AboutPage from '../features/about/AboutPage.jsx'
import ContactsPage from '../features/contacts/ContactsPage.jsx'
import { blockRoutes } from './blocks.jsx'

// One <Route> per page, added inside the <Layout> route — Layout draws the
// header and footer, so a page renders only its own content.
// blockRoutes stays outside it: a block brings its own chrome.
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:slug" element={<ProjectPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          {/* Unknown URL: go home instead of rendering an empty tree. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
        {blockRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
      </Routes>
    </BrowserRouter>
  )
}
