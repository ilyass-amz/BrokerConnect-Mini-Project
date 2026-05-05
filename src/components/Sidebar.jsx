import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  MessageSquare, 
  Settings, 
  LogOut,
  ChevronRight,
  Pin
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { clsx } from 'clsx';
import { useTranslation } from 'react-i18next';

const Sidebar = () => {
  const { logout, user, isAdmin } = useAuth();
  const [isFixed, setIsFixed] = useState(false);
  const { t } = useTranslation();

  const menuItems = [
    { name: t('common.dashboard'), path: '/dashboard', icon: LayoutDashboard },
    { name: t('common.cases'), path: '/cases', icon: Briefcase },
    ...(isAdmin ? [{ name: t('common.users'), path: '/admin/users', icon: Users }] : []),
    { name: t('common.messages'), path: '/messages', icon: MessageSquare },
    { name: t('common.settings'), path: '/settings', icon: Settings },
  ];

  return (
    <aside className={clsx(
      "h-screen sticky top-0 flex flex-col bg-white border-r border-slate-100 py-8 transition-all duration-300 ease-in-out group overflow-hidden z-50",
      isFixed ? "w-72 px-6" : "w-20 hover:w-72 px-4 hover:px-6"
    )}>
      <div className="flex items-center justify-between mb-10 px-2 min-w-max">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20 flex-shrink-0">
             <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-primary-500 font-bold text-xl">B</div>
          </div>
          <div className={clsx(
            "transition-all duration-300 delay-100 flex items-baseline gap-2",
            !isFixed && "opacity-0 group-hover:opacity-100"
          )}>
            <h1 className="font-bold text-slate-900 leading-tight whitespace-nowrap">BrokerConnect</h1>
            <span className="text-[10px] font-bold tracking-widest text-primary-500 uppercase bg-primary-50 px-1.5 py-0.5 rounded border border-primary-100">Mini</span>
          </div>
        </div>
        <button 
          onClick={() => setIsFixed(!isFixed)}
          className={clsx(
            "p-2 rounded-lg hover:bg-slate-50 transition-all duration-300",
            !isFixed && "opacity-0 group-hover:opacity-100",
            isFixed ? "text-primary-500 bg-primary-50 rotate-0" : "text-slate-300 -rotate-45"
          )}
        >
          <Pin size={16} />
        </button>
      </div>

      <nav className="flex-1 flex flex-col gap-2 min-w-max">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              clsx(
                "sidebar-item flex justify-between items-center h-12",
                isActive && "sidebar-item-active"
              )
            }
          >
            <div className="flex items-center gap-4">
              <div className="w-6 flex justify-center">
                <item.icon size={20} />
              </div>
              <span className={clsx(
                "transition-opacity duration-300 delay-100 whitespace-nowrap",
                !isFixed && "opacity-0 group-hover:opacity-100"
              )}>{item.name}</span>
            </div>
            <ChevronRight size={14} className={clsx(
              "transition-opacity duration-300",
              !isFixed && "opacity-0 group-hover:opacity-40",
              isFixed && "opacity-40"
            )} />
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-8 border-t border-slate-50 min-w-max">
        <div className="flex items-center gap-4 px-2 mb-6">
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 overflow-hidden border border-slate-200 flex-shrink-0">
            <img 
              src={`https://ui-avatars.com/api/?name=${user?.name}&background=random`} 
              alt={user?.name} 
            />
          </div>
          <div className={clsx(
            "flex-1 min-w-0 transition-opacity duration-300 delay-100",
            !isFixed && "opacity-0 group-hover:opacity-100"
          )}>
            <p className="text-sm font-semibold text-slate-900 truncate">{user?.name}</p>
            <p className="text-xs text-slate-400 truncate capitalize">{t(`users.roles.${user?.role}`)}</p>
          </div>
        </div>
        


        <button 
          onClick={logout}
          className="flex items-center gap-4 px-4 py-3 w-full rounded-xl text-red-500 hover:bg-red-50 transition-all duration-200 font-medium overflow-hidden"
        >
          <div className="w-6 flex justify-center flex-shrink-0">
            <LogOut size={20} />
          </div>
          <span className={clsx(
            "transition-opacity duration-300 delay-100 whitespace-nowrap",
            !isFixed && "opacity-0 group-hover:opacity-100"
          )}>{t('common.logout')}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
