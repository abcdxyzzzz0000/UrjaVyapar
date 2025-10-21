import { Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageToggle from './LanguageToggle';

interface NavbarProps {
  scrolled: boolean;
}

export default function Navbar({ scrolled }: NavbarProps) {
  const { t } = useLanguage();
  
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-lg py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-[#0FA958] to-[#004AAD] rounded-lg flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className={`text-2xl font-bold transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
            UrjaVyapar
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className={`transition-colors hover:text-[#0FA958] ${scrolled ? 'text-gray-700' : 'text-white'}`}>
            {t('navbar.features')}
          </a>
          <a href="#pricing" className={`transition-colors hover:text-[#0FA958] ${scrolled ? 'text-gray-700' : 'text-white'}`}>
            {t('navbar.pricing')}
          </a>
          <a href="#compliance" className={`transition-colors hover:text-[#0FA958] ${scrolled ? 'text-gray-700' : 'text-white'}`}>
            {t('navbar.compliance')}
          </a>
          <a href="#about" className={`transition-colors hover:text-[#0FA958] ${scrolled ? 'text-gray-700' : 'text-white'}`}>
            {t('navbar.about')}
          </a>
        </div>

        <div className="flex items-center gap-4">
          <LanguageToggle />
          <button className={`px-4 py-2 rounded-lg transition-colors ${scrolled ? 'text-gray-700 hover:text-[#0FA958]' : 'text-white hover:text-[#0FA958]'}`}>
            {t('navbar.login')}
          </button>
          <button className="px-6 py-2 bg-gradient-to-r from-[#0FA958] to-[#0FA958]/90 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all">
            {t('navbar.requestDemo')}
          </button>
        </div>
      </div>
    </nav>
  );
}
