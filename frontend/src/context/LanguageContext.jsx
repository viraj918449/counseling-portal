import { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    siteTitle: "Counseling Division",
    ministryName: "Ministry of Rural Development, Social Security and Community Empowerment",
    navHome: "Home", navAbout: "About Us", navServices: "Services",
    navPrograms: "Programs", navDownload: "Download", navNews: "News", navContact: "Contact",
    heroHeadline: "Compassionate & Confidential Counseling",
    latestNews: "Latest News"
  },
  si: {
    siteTitle: "උපදේශන අංශය",
    ministryName: "ග්‍රාමීය සංවර්ධන, සමාජ ආරක්ෂණ සහ ප්‍රජා සවිබලගැන්වීමේ අමාත්‍යාංශය",
    navHome: "මුල් පිටුව", navAbout: "අප ගැන", navServices: "සේවා",
    navPrograms: "වැඩසටහන්", navDownload: "බාගත කිරීම්", navNews: "පුවත්", navContact: "අමතන්න",
    heroHeadline: "රහස්‍යභාවය සුරකින මනෝවිද්‍යාත්මක උපදේශන සේවය",
    latestNews: "නවතම පුවත්"
  },
  ta: {
    siteTitle: "ஆலோசனைப் பிரிவு",
    ministryName: "கிராமிய அபிவிருத்தி, சமூகப் பாதுகாப்பு மற்றும் சமூக வலுவூட்டல் அமைச்சு",
    navHome: "முகப்பு", navAbout: "எங்களைப் பற்றி", navServices: "சேவைகள்",
    navPrograms: "நிகழ்ச்சிகள்", navDownload: "பதிவிறக்கம்", navNews: "செய்திகள்", navContact: "தொடர்புக்கு",
    heroHeadline: "நம்பகமான மற்றும் ரகசிய உளவியல் ஆலோசனை சேவை",
    latestNews: "சமீபத்திய செய்திகள்"
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);