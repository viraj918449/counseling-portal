import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import Toast from './components/Toast';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import DirectoryPage from './pages/DirectoryPage';
import BulletinsPage from './pages/BulletinsPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const handleOpenBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setBookingOpen(true);
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased overflow-x-hidden">
          <TopBar />
          <Header onOpenBooking={handleOpenBooking} onShowToast={showToast} />
          <Navbar onOpenBooking={handleOpenBooking} />

          <main id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage onOpenBooking={handleOpenBooking} />} />
              <Route path="/directory" element={<DirectoryPage />} />
              <Route path="/bulletins" element={<BulletinsPage onShowToast={showToast} />} />
              <Route path="/contact" element={<ContactPage onOpenBooking={handleOpenBooking} />} />
            </Routes>
          </main>

          <Footer onShowToast={showToast} />

          <BookingModal
            isOpen={bookingOpen}
            onClose={() => setBookingOpen(false)}
            defaultService={selectedService}
          />
          <Toast message={toastMsg} />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}