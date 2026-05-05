import React, { useState, useEffect, useMemo } from 'react';
import { getAllMessages, getCases, getUsers } from '../lib/mockData';
import { useAuth } from '../contexts/AuthContext';
import { MessageSquare, FileText, ChevronRight, Search, File, Download, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { useTranslation } from 'react-i18next';

const MessagesPage = () => {
  const { user, isBroker, isInsurer } = useAuth();
  const [activeTab, setActiveTab] = useState('Messages');
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useTranslation();

  const { cases, messages, users } = useMemo(() => {
    let allCases = getCases();
    if (isBroker) {
      allCases = allCases.filter(c => c.brokerId === user.id);
    }
    if (isInsurer) {
      allCases = allCases.filter(c => c.assignedCompany === user.company_name);
    }
    
    const validCaseIds = allCases.map(c => c.id);
    const allMessages = getAllMessages().filter(m => validCaseIds.includes(m.caseId));
    const allUsers = getUsers();

    return { cases: allCases, messages: allMessages, users: allUsers };
  }, [user, isBroker, isInsurer]);

  // Enrich messages with case and sender info
  const enrichedMessages = useMemo(() => {
    return messages.map(m => {
      const caseInfo = cases.find(c => c.id === m.caseId);
      const senderInfo = users.find(u => u.id === m.senderId);
      return {
        ...m,
        caseInfo,
        senderInfo
      };
    }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [messages, cases, users]);

  // Documents placeholder (In a real app, this would be fetched from a documents table)
  const documents = useMemo(() => {
    return cases.map(c => ({
      id: `doc-${c.id}`,
      name: `${c.productType.replace(/\s+/g, '_')}_Application.pdf`,
      caseId: c.id,
      customerName: c.customerName,
      date: c.createdAt,
      size: '2.4 MB'
    })).sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [cases]);

  const filteredMessages = enrichedMessages.filter(m => 
    m.text.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.senderInfo?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDocuments = documents.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tabs = [
    { key: 'Messages', name: t('messages.tabs.messages'), icon: MessageSquare, count: filteredMessages.length },
    { key: 'Documents', name: t('messages.tabs.documents'), icon: FileText, count: filteredDocuments.length },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{t('messages.title')}</h1>
          <p className="text-slate-400 mt-1">{t('messages.subtitle')}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 shadow-soft border border-slate-100 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder={t('messages.search_placeholder', { type: activeTab.toLowerCase() })}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-xl py-3 pl-12 pr-4 outline-none transition-all text-sm"
          />
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-soft border border-slate-100 overflow-hidden">
        <div className="flex border-b border-slate-100">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={clsx(
                "flex-1 flex items-center justify-center gap-2 py-5 text-xs font-bold uppercase tracking-widest transition-all relative",
                activeTab === tab.key ? "text-primary-500 bg-primary-50/50" : "text-slate-400 hover:text-slate-600 hover:bg-slate-50/50"
              )}
            >
              <tab.icon size={16} />
              <span>{tab.name}</span>
              <span className={clsx(
                "px-2 py-0.5 rounded-full text-[10px]",
                activeTab === tab.key ? "bg-primary-100 text-primary-600" : "bg-slate-100 text-slate-500"
              )}>
                {tab.count}
              </span>
              {activeTab === tab.key && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        <div className="p-0">
          {activeTab === 'Messages' && (
            <div className="divide-y divide-slate-50">
              {filteredMessages.length > 0 ? filteredMessages.map(msg => (
                <div key={msg.id} className="p-6 hover:bg-slate-50/50 transition-colors flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <img src={`https://ui-avatars.com/api/?name=${msg.senderInfo?.name || 'Unknown'}&background=random`} alt="Avatar" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{msg.senderInfo?.name || 'Unknown User'}</h4>
                        <p className="text-xs text-slate-400 font-medium">
                          {msg.senderInfo?.company_name || msg.senderInfo?.role || 'Unknown Company'}
                        </p>
                      </div>
                      <div className="text-right">
                        <Link to={`/cases/${msg.caseId}`} className="text-xs font-bold text-primary-500 hover:underline flex items-center justify-end gap-1 mb-1">
                          {msg.caseId} <ExternalLink size={12} />
                        </Link>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                          {format(new Date(msg.timestamp), 'MMM dd, p')}
                        </p>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mt-3 inline-block">
                      <p className="text-sm text-slate-700">{msg.text}</p>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="p-20 text-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200 mx-auto mb-4">
                    <MessageSquare size={40} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{t('messages.no_messages')}</h3>
                  <p className="text-slate-400">{t('messages.search_help')}</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'Documents' && (
            <div className="divide-y divide-slate-50">
              {filteredDocuments.length > 0 ? filteredDocuments.map(doc => (
                <div key={doc.id} className="p-6 hover:bg-slate-50/50 transition-colors flex items-center justify-between gap-6 group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-500 flex items-center justify-center flex-shrink-0 border border-sky-100">
                      <File size={24} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{doc.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-400 font-medium">{doc.size}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                        <span className="text-xs text-slate-400 font-medium">{doc.customerName}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Link to={`/cases/${doc.caseId}`} className="text-xs font-bold text-primary-500 hover:underline flex items-center gap-1">
                      {doc.caseId}
                    </Link>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest hidden md:block">
                      {format(new Date(doc.date), 'MMM dd, yyyy')}
                    </span>
                    <button className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 hover:bg-primary-500 hover:text-white transition-all flex items-center justify-center shadow-sm">
                      <Download size={18} />
                    </button>
                  </div>
                </div>
              )) : (
                <div className="p-20 text-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200 mx-auto mb-4">
                    <FileText size={40} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{t('messages.no_documents')}</h3>
                  <p className="text-slate-400">{t('messages.search_help')}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
