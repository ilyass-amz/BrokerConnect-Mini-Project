import React, { useState, useEffect } from 'react';
import { getUsers, saveUser, deleteUser, toggleUserStatus } from '../lib/mockData';
import { 
  UserPlus, 
  Shield, 
  Briefcase, 
  Building2,
  Trash2,
  Edit2,
  Power,
  Search,
  Filter
} from 'lucide-react';
import { clsx } from 'clsx';
import { useTranslation } from 'react-i18next';

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const { t } = useTranslation();

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = {
      id: currentUser?.id,
      name: formData.get('name'),
      email: formData.get('email'),
      role: formData.get('role'),
      company_name: formData.get('company'),
      password_hash: formData.get('password') || currentUser?.password_hash || 'Password123!', // Default if not provided
    };
    saveUser(userData);
    setUsers(getUsers());
    setShowModal(false);
    setCurrentUser(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUser(id);
      setUsers(getUsers());
    }
  };

  const handleToggleStatus = (id) => {
    toggleUserStatus(id);
    setUsers(getUsers());
  };

  const openModal = (user = null) => {
    setCurrentUser(user);
    setShowModal(true);
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <Shield size={14} className="text-rose-500" />;
      case 'broker': return <Briefcase size={14} className="text-sky-500" />;
      case 'insurer': return <Building2 size={14} className="text-amber-500" />;
      default: return null;
    }
  };

  const filteredUsers = users.filter(u => {
    const searchString = searchTerm.toLowerCase();
    const matchesSearch = 
      u.name?.toLowerCase().includes(searchString) || 
      u.email?.toLowerCase().includes(searchString) ||
      u.company_name?.toLowerCase().includes(searchString);
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{t('users.title')}</h1>
          <p className="text-slate-400 mt-1">{t('users.subtitle')}</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary-500/20"
        >
          <UserPlus size={20} />
          <span>{t('users.add_user')}</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl p-4 shadow-soft border border-slate-100 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder={t('users.search_placeholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-xl py-3 pl-12 pr-4 outline-none transition-all text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-slate-400" />
          <select 
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-xl py-3 px-4 outline-none transition-all text-sm font-medium text-slate-600"
          >
            <option value="All">{t('users.all_roles')}</option>
            <option value="admin">{t('users.roles.admin')}</option>
            <option value="broker">{t('users.roles.broker')}</option>
            <option value="insurer">{t('users.roles.insurer')}</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-soft border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">{t('users.table.name')}</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">{t('users.table.role')}</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">{t('users.table.company')}</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">{t('users.table.status')}</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">{t('users.table.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredUsers.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden border border-slate-200/50">
                      <img src={`https://ui-avatars.com/api/?name=${u.name}&background=random`} alt={u.name} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{u.name}</p>
                      <p className="text-xs text-slate-400">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className={clsx(
                    "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                    u.role === 'admin' ? "bg-rose-50 text-rose-600 border-rose-100" :
                    u.role === 'broker' ? "bg-sky-50 text-sky-600 border-sky-100" :
                    "bg-amber-50 text-amber-600 border-amber-100"
                  )}>
                    {getRoleIcon(u.role)}
                    {t(`users.roles.${u.role}`)}
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="text-sm text-slate-600 font-medium">{u.company_name}</span>
                </td>
                <td className="px-8 py-5">
                  <div className={clsx(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    u.is_active !== false ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"
                  )}>
                    <div className={clsx(
                      "w-1.5 h-1.5 rounded-full",
                      u.is_active !== false ? "bg-emerald-500" : "bg-slate-400"
                    )} />
                    {u.is_active !== false ? t('users.status.active') : t('users.status.inactive')}
                  </div>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => handleToggleStatus(u.id)}
                      title={u.is_active !== false ? 'Deactivate User' : 'Activate User'}
                      className={clsx(
                        "w-9 h-9 rounded-xl transition-all flex items-center justify-center",
                        u.is_active !== false 
                          ? "bg-slate-50 text-slate-400 hover:bg-amber-500 hover:text-white" 
                          : "bg-slate-50 text-slate-400 hover:bg-emerald-500 hover:text-white"
                      )}
                    >
                      <Power size={16} />
                    </button>
                    <button 
                      onClick={() => openModal(u)}
                      className="w-9 h-9 rounded-xl bg-slate-50 text-slate-400 hover:bg-sky-500 hover:text-white transition-all flex items-center justify-center"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(u.id)}
                      className="w-9 h-9 rounded-xl bg-slate-50 text-slate-400 hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div 
            className="bg-white rounded-[2.5rem] p-10 w-full max-w-md shadow-2xl animate-[fadeInScale_0.2s_ease-out]"
          >
            <h2 className="text-2xl font-black text-slate-900 mb-6">
              {currentUser ? t('users.modal.edit') : t('users.modal.add')}
            </h2>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase ml-1">{t('users.modal.full_name')}</label>
                <input 
                  name="name"
                  defaultValue={currentUser?.name}
                  className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-medium"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase ml-1">{t('users.modal.email')}</label>
                <input 
                  name="email"
                  type="email"
                  defaultValue={currentUser?.email}
                  className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-medium"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase ml-1">{t('users.modal.role')}</label>
                  <select 
                    name="role"
                    defaultValue={currentUser?.role || 'broker'}
                    className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 px-4 outline-none transition-all text-sm font-medium"
                  >
                    <option value="broker">{t('users.roles.broker')}</option>
                    <option value="insurer">{t('users.roles.insurer')}</option>
                    <option value="admin">{t('users.roles.admin')}</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase ml-1">{t('users.modal.company')}</label>
                  <input 
                    name="company"
                    defaultValue={currentUser?.company_name}
                    className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-medium"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase ml-1">
                  {currentUser ? t('users.modal.password_help') : t('users.modal.password')}
                </label>
                <input 
                  name="password"
                  type="password"
                  placeholder={currentUser ? '••••••••' : t('users.modal.password_placeholder')}
                  className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-medium"
                  required={!currentUser}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-slate-100 text-slate-600 font-bold py-4 rounded-2xl hover:bg-slate-200 transition-all"
                >
                  {t('users.modal.cancel')}
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-primary-500 text-white font-bold py-4 rounded-2xl hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20"
                >
                  {t('users.modal.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagementPage;
