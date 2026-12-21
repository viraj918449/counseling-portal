import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  en: {
    skip: "Skip to main content",
    hotline: "Hotline: 1920 / +94 11 286 2441",
    officeHours: "Mon – Fri: 8.30 A.M. – 4.15 P.M.",
    govLabel: "Government of Sri Lanka",
    siteTitle: "Counseling Division",
    ministryName: "Ministry of Rural Development, Social Security and Community Empowerment",
    bookBtnHeader: "Book Session",
    navHome: "Home",
    navAbout: "About Us",
    navServices: "Counseling Services",
    navPrograms: "Programs",
    navDirectory: "District Directory",
    navDownloads: "Downloads",
    navNews: "News & Media",
    navContact: "Contact Us",
    hero1Title: "Compassionate, Confidential Psychological Support",
  },
  si: {
    skip: "ප්‍රධාන අන්තර්ගතයට යන්න",
    hotline: "ක්ෂණික ඇමතුම්: 1920 / +94 11 286 2441",
    officeHours: "සඳුදා – සිකුරාදා: පෙ.ව. 8.30 – ප.ව. 4.15",
    govLabel: "ශ්‍රී ලංකා රජය",
    siteTitle: "උපදේශන අංශය",
    ministryName: "ග්‍රාමීය සංවර්ධන, සමාජ ආරක්ෂණ සහ ප්‍රජා සවිබලගැන්වීමේ අමාත්‍යාංශය",
    bookBtnHeader: "වෙන්කරගන්න",
    navHome: "මුල් පිටුව",
    navAbout: "අප ගැන",
    navServices: "උපදේශන සේවා",
    navPrograms: "වැඩසටහන්",
    navDirectory: "දිස්ත්‍රික් නාමාවලිය",
    navDownloads: "බාගත කිරීම්",
    navNews: "පුවත් සහ මාධ්‍ය",
    navContact: "අමතන්න",
    hero1Title: "රහස්‍යභාවය සුරකින ගුණාත්මක මනෝවිද්‍යාත්මක උපදේශන සේවය",
  },
  ta: {
    skip: "முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்",
    hotline: "அவசர எண்: 1920 / +94 11 286 2441",
    officeHours: "திங்கள் – வெள்ளி: காலை 8.30 – மாலை 4.15",
    govLabel: "இலங்கை அரசாங்கம்",
    siteTitle: "ஆலோசனைப் பிரிவு",
    ministryName: "கிராமிய அபிவிருத்தி, சமூகப் பாதுகாப்பு மற்றும் சமூக வலுவூட்டல் அமைச்சு",
    bookBtnHeader: "முன்பதிவு",
    navHome: "முகப்பு",
    navAbout: "எங்களைப் பற்றி",
    navServices: "சேவைகள்",
    navPrograms: "நிகழ்ச்சிகள்",
    navDirectory: "மாவட்ட விபரம்",
    navDownloads: "பதிவிறக்கங்கள்",
    navNews: "செய்திகள்",
    navContact: "தொடர்புக்கு",
    hero1Title: "நம்பகமான மற்றும் ரகசிய உளவியல் ஆலோசனை சேவை",
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  const [fontSize, setFontSize] = useState(16);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  const t = (key) => translations[lang]?.[key] || translations.en[key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, fontSize, setFontSize, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);