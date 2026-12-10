/**
 * Vaswani Group Luxury Real Estate Editorial Journal
 * Multi-page architecture with React Router and smooth luxury transitions.
 */

import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { CursorProvider } from './context/CursorContext';
import { NavigationProvider } from './context/NavigationContext';
import { ThemeProvider } from './context/ThemeContext';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { CustomCursor } from './components/cursor/CustomCursor';
import { Header } from './components/navigation/Header';
import { MegaMenu } from './components/navigation/MegaMenu';
import { EnquiryDrawer } from './components/navigation/EnquiryDrawer';
import { ScrollToTop } from './components/navigation/ScrollToTop';
import { FloatingActions } from './components/navigation/FloatingActions';
import { Footer } from './components/layout/Footer';
import { AmbientParticles } from './components/ui/AmbientParticles';
import { RouteCurtain } from './components/layout/RouteCurtain';
import { ScrollProgress } from './components/layout/ScrollProgress';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { PartnerPage } from './pages/PartnerPage';
import { RedevelopmentPage } from './pages/RedevelopmentPage';
import { ContactPage } from './pages/ContactPage';

const AppLayout: React.FC = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#135A5C] selection:bg-[#135A5C] selection:text-[#FAF8F5] relative overflow-x-hidden font-sans flex flex-col justify-between">
      {/* ───────────────────────────────────────────────────────────── */}
      {/* GLOBAL ARCHITECTURAL CANVAS BACKGROUND (WHOLE WEBSITE)         */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-[#F8F6F2] bg-[radial-gradient(1100px_600px_at_50%_-10%,#FFFFFF_0%,transparent_65%)]" />
      {/* Soft linen grain over the ivory canvas (visible only in the open, light areas) */}
      <div className="linen-grain fixed inset-0 w-full h-full pointer-events-none z-0" />

      {/* Scroll restoration to top on route changes */}
      <ScrollToTop />

      <RouteCurtain />
      <ScrollProgress />

      {/* Custom Interactive Cursor */}
      <CustomCursor />

      {/* Ambient Atmospheric Particles */}
      <AmbientParticles count={20} />

      {/* Floating Luxury Header (Consistent across all pages) */}
      <Header />

      {/* Fullscreen Architectural Directory Mega Menu */}
      <MegaMenu />

      {/* Global Private Consultation Drawer */}
      <EnquiryDrawer />

      {/* Main Routed Page Content */}
      <main className="flex-1 w-full relative z-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            className="w-full"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/projects" element={<ProductsPage />} />
              <Route path="/projects/:id" element={<ProjectDetailPage />} />
              <Route path="/project/:id" element={<ProjectDetailPage />} />
              <Route path="/insights" element={<HomePage />} />
              <Route path="/redevelopment" element={<RedevelopmentPage />} />
              <Route path="/partner" element={<PartnerPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* Fallback */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Minimal Floating Actions: WhatsApp & Scroll To Top */}
      <FloatingActions />

      {/* Footer (Consistent across all pages) */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <CursorProvider>
          <NavigationProvider>
            <BrowserRouter>
              <AppLayout />
            </BrowserRouter>
          </NavigationProvider>
        </CursorProvider>
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
