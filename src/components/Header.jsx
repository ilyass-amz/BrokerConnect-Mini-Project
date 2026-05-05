import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Bell, Search, Moon, Sun, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Header = ({ title }) => {
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem('bc_theme') === 'dark' || 
    (!localStorage.getItem('bc_theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  );

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('bc_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('bc_theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <header className="h-20 px-8 flex items-center justify-between bg-white/50 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-100/50">
      <div className="flex items-center gap-4 bg-slate-100/50 px-4 py-2 rounded-xl w-96 border border-slate-200/50">
        <Search size={18} className="text-slate-400" />
        <input 
          type="text" 
          placeholder={t('common.search')} 
          className="bg-transparent border-none outline-none text-sm text-slate-600 w-full placeholder:text-slate-400"
        />
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-100 text-slate-500 hover:bg-slate-50 transition-colors text-xs font-bold"
          title="Switch Language"
        >
          <Languages size={18} />
          <span className="uppercase">{i18n.language === 'fr' ? 'EN' : 'FR'}</span>
        </button>

        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
        <div className="text-right hidden md:block">
          <p className="text-sm font-semibold text-slate-900">{user?.company_name}</p>
          <p className="text-xs text-slate-400 font-medium">{t('common.regional_office')}</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
