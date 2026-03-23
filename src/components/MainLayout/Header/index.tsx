import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import BR from 'country-flag-icons/react/3x2/BR';
import US from 'country-flag-icons/react/3x2/US';

export default function Header() {
  const { t, i18n } = useTranslation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsDropdownOpen(false);
  };

  const currentLanguage = i18n.language === 'pt-BR' ? 'pt-BR' : 'en';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <nav className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 relative">
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-2xl font-bold text-main hover:text-main-hover transition-colors"
            >
              {t('header.title')}
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
            <Link
              to="/generate"
              className="text-main hover:text-main-hover hover:text-main-hover transition-colors font-medium whitespace-nowrap"
            >
              {t('header.nav.generate')}
            </Link>
            <Link
              to="/faq"
              className="text-gray-700 hover:text-main-hover transition-colors font-medium whitespace-nowrap"
            >
              {t('header.nav.faq')}
            </Link>
            <Link
              to="/api"
              className="text-gray-700 hover:text-main-hover transition-colors font-medium whitespace-nowrap"
            >
              {t('header.nav.api')}
            </Link>
          </div>

          <div className="flex items-center space-x-4 flex-shrink-0">
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Change language"
              >
                {currentLanguage === 'pt-BR' ? (
                  <BR className="w-6 h-4" />
                ) : (
                  <US className="w-6 h-4" />
                )}
                <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  <button
                    onClick={() => changeLanguage('pt-BR')}
                    className={`w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer ${
                      currentLanguage === 'pt-BR' ? 'bg-gray-50' : ''
                    }`}
                  >
                    <BR className="w-6 h-4" />
                    <span className="font-medium">Português</span>
                  </button>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={`w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer ${
                      currentLanguage === 'en' ? 'bg-gray-50' : ''
                    }`}
                  >
                    <US className="w-6 h-4" />
                    <span className="font-medium">English</span>
                  </button>
                </div>
              )}
            </div>

            <Link
              to="/login"
              className="text-sm text-gray-700 border rounded border-gray-300 py-2 px-4 hover:text-main-hover transition-colors font-medium whitespace-nowrap"
            >
              {t('header.auth.login')}
            </Link>

            <Link
              to="/register"
              className="text-sm bg-main text-white px-4 py-2 rounded-md hover:bg-main-hover transition-colors font-medium whitespace-nowrap"
            >
              {t('header.auth.register')}
            </Link>
          </div>
        </div>

        <div className="md:hidden py-3 space-y-2">
          <Link
            to="/generate"
            className="block text-gray-700 hover:text-main-hover transition-colors font-medium whitespace-nowrap"
          >
            {t('header.nav.generate')}
          </Link>
          <Link
            to="/faq"
            className="block text-gray-700 hover:text-main-hover transition-colors font-medium whitespace-nowrap"
          >
            {t('header.nav.faq')}
          </Link>
          <Link
            to="/api"
            className="block text-gray-700 hover:text-main-hover transition-colors font-medium whitespace-nowrap"
          >
            {t('header.nav.api')}
          </Link>
        </div>
      </nav>
    </header>
  );
}
