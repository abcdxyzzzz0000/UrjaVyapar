import { Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'hi' : 'en';
    setLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-300 group"
      title={`Switch to ${language === 'en' ? 'Hindi' : 'English'}`}
    >
      <Globe className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
      <span className="text-sm font-medium">
        {language === 'en' ? (
          <>
            <span className="hidden sm:inline">🇬🇧 EN</span>
            <span className="sm:hidden">EN</span>
          </>
        ) : (
          <>
            <span className="hidden sm:inline">🇮🇳 हिं</span>
            <span className="sm:hidden">हिं</span>
          </>
        )}
      </span>
      <div className="w-px h-4 bg-white/30 mx-1" />
      <span className="text-xs opacity-70">
        {language === 'en' ? 'हिं' : 'EN'}
      </span>
    </button>
  );
}