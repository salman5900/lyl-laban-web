import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import { SiteHeader } from '@/components/Header/SiteHeader';
import { SiteFooter } from '@/components/Footer/SiteFooter';
import { ScrollToTop } from '@/components/Layout/ScrollToTop';
import { WelcomeCurtain } from '@/components/Layout/WelcomeCurtain';
import { CustomCursor } from '@/components/Layout/CustomCursor';
import { ErrorBoundary } from '@/components/Layout/ErrorBoundary';
import { HomePage } from '@/pages/HomePage';
import { DessertsPage } from '@/pages/DessertsPage';
import { JuicesPage } from '@/pages/JuicesPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <ErrorBoundary>
      <WelcomeCurtain />
      <CustomCursor />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F7F8E9] text-[#351C14]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[#351C14] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#F7F8E9]"
          >
            Skip to main content
          </a>
          <SiteHeader />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/desserts" element={<DessertsPage />} />
              <Route path="/juices" element={<JuicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
          <SiteFooter />
        </div>
      </BrowserRouter>
    </ErrorBoundary>
    </LazyMotion>
  );
}

export default App;
