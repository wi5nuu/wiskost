import { useState, useCallback } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { RoomList } from './components/RoomList';
import { RoomShowcase } from './sections/WineShowcase';
import { WineryCarousel } from './sections/WineryCarousel';
import { Museum } from './sections/Museum';
import { News } from './sections/News';
import { ContactForm } from './sections/ContactForm';
import { Footer } from './sections/Footer';
import { Preloader } from './components/Preloader';
import { ScrollToTop } from './components/ScrollToTop';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsConditions } from './pages/TermsConditions';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';


function Home({ isLoading }: { isLoading: boolean }) {
  return (
    <>
      <Hero isReady={!isLoading} />
      <RoomList />
      <RoomShowcase />
      <WineryCarousel />
      <Museum />
      <News />
      <ContactForm />
    </>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <AuthProvider>
      <>
        {isLoading && <Preloader onComplete={handlePreloaderComplete} />}

        <div className={`min-h-screen bg-[#141414] ${isLoading ? 'overflow-hidden max-h-screen' : ''}`}>
          <Routes>
            {/* Public pages */}
            <Route path="/" element={
              <>
                <Navigation />
                <main>
                  <Home isLoading={isLoading} />
                </main>
                <Footer />
                <FloatingWhatsApp />
                <ScrollToTop />
              </>
            } />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-conditions" element={<TermsConditions />} />

            {/* Admin pages */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </>
    </AuthProvider>
  );
}

export default App;
