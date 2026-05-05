import React from 'react';
import { clsx } from 'clsx';
import { useTranslation } from 'react-i18next';

const StatCard = ({ title, value, subtitle, icon: Icon, colorClass, iconColor = "text-slate-300", linkLabel, onClick }) => {
  const { t } = useTranslation();
  const label = linkLabel || t('common.open');

  return (
    <div className={clsx(
      "bg-white rounded-2xl p-6 shadow-soft border-l-4 transition-all duration-300 hover:shadow-premium hover:-translate-y-1",
      colorClass
    )}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">{title}</h3>
        {Icon && <Icon className={iconColor} size={24} />}
      </div>
      <div className="mb-6">
        <div className="text-3xl font-bold text-slate-900 mb-1">{value}</div>
        <div className="text-sm text-slate-400">{subtitle}</div>
      </div>
      <button 
        onClick={onClick}
        className="text-xs font-bold text-primary-500 flex items-center gap-1 hover:gap-2 transition-all group"
      >
        <span>{label}</span>
        <span className="text-lg">›</span>
      </button>
    </div>
  );
};

export default StatCard;
