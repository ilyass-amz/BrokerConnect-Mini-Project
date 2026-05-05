import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { saveUser, getUsers } from '../lib/mockData';
import { User, Mail, Building2, Lock, Shield, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';
import { useTranslation } from 'react-i18next';

const SettingsPage = () => {
  const { user, updateProfile, isAdmin } = useAuth();
  const [success, setSuccess] = useState(false);
  const { t } = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newPassword = formData.get('password');
    
    // Get full user object from mockData to preserve other fields
    const allUsers = getUsers();
    const fullUser = allUsers.find(u => u.id === user.id);

    const updatedData = {
      name: formData.get('name'),
      email: formData.get('email'),
      company_name: formData.get('company_name'),
    };

    if (newPassword) {
      updatedData.password_hash = newPassword;
    }

    const mergedUser = { ...fullUser, ...updatedData };
    
    // Save to global mockData
    saveUser(mergedUser);
    
    // Update local context (don't save password_hash in context for security)
    const { password_hash, ...safeData } = updatedData;
    updateProfile(safeData);

    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
    e.target.reset();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t('settings.title')}</h1>
        <p className="text-slate-500 font-medium mt-1">{t('settings.subtitle')}</p>
      </div>

      <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-soft border border-slate-100 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        
        <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
          
          <div className="flex items-center gap-6 pb-8 border-b border-slate-50">
            <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden border-4 border-white shadow-lg">
              <img src={`https://ui-avatars.com/api/?name=${user?.name}&background=random&size=128`} alt={user?.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{user?.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className={clsx(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                  user?.role === 'admin' ? "bg-rose-50 text-rose-600 border-rose-100" :
                  user?.role === 'broker' ? "bg-sky-50 text-sky-600 border-sky-100" :
                  "bg-amber-50 text-amber-600 border-amber-100"
                )}>
                  {t(`users.roles.${user?.role}`)}
                </span>
                <span className="text-sm font-medium text-slate-500">{user?.email}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-slate-400 uppercase ml-1 flex items-center gap-2">
                <User size={14} /> {t('settings.full_name')}
              </label>
              <input 
                name="name"
                defaultValue={user?.name}
                className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-semibold text-slate-700"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-slate-400 uppercase ml-1 flex items-center gap-2">
                <Mail size={14} /> {t('settings.email')}
              </label>
              <input 
                name="email"
                type="email"
                defaultValue={user?.email}
                className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-semibold text-slate-700"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-slate-400 uppercase ml-1 flex items-center gap-2">
                <Building2 size={14} /> {t('settings.company')}
              </label>
              <input 
                name="company_name"
                defaultValue={user?.company_name}
                readOnly={!isAdmin}
                className={clsx(
                  "w-full border border-transparent rounded-2xl py-4 px-6 outline-none transition-all text-sm font-semibold text-slate-700",
                  isAdmin ? "bg-slate-50 focus:border-primary-500/20 focus:bg-white" : "bg-slate-100/50 cursor-not-allowed text-slate-500"
                )}
                required
              />
              {!isAdmin && <p className="text-[10px] text-slate-400 ml-2 mt-1">{t('settings.company_notice')}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-slate-400 uppercase ml-1 flex items-center gap-2">
                <Lock size={14} /> {t('settings.password')}
              </label>
              <input 
                name="password"
                type="password"
                placeholder={t('settings.password_placeholder')}
                className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-semibold text-slate-700 placeholder:font-medium"
              />
            </div>
          </div>

          <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm transition-opacity duration-300" style={{ opacity: success ? 1 : 0 }}>
              <CheckCircle2 size={18} />
              {t('settings.save_success')}
            </div>
            <button 
              type="submit"
              className="bg-primary-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20"
            >
              <Shield size={18} />
              {t('settings.save_btn')}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default SettingsPage;
