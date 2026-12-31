import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingControls from './components/FloatingControls';
import Toast from './components/Toast';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProgramsPage from './pages/ProgramsPage';
import DownloadPage from './pages/DownloadPage';
import NewsPage from './pages/NewsPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3200);
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-gov-sand text-gov-text antialiased overflow-x-hidden">
          <Header />
          <FloatingControls />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage showToast={showToast} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/programs" element={<ProgramsPage showToast={showToast} />} />
              <Route path="/download" element={<DownloadPage showToast={showToast} />} />
              <Route path="/news" element={<NewsPage showToast={showToast} />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminPage showToast={showToast} />} />
            </Routes>
          </main>

          <Footer />
          <Toast message={toastMsg} />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}