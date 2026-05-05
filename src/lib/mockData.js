const USERS = [
  { id: '1', email: 'admin@demo.local', password_hash: 'Password123!', role: 'admin', name: 'Admin User', company_name: 'BrokerConnect', is_active: true, created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '2', email: 'broker@demo.local', password_hash: 'Password123!', role: 'broker', name: 'John Broker', company_name: 'Prime Brokerage', is_active: true, created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '3', email: 'insurer@demo.local', password_hash: 'Password123!', role: 'insurer', name: 'Sarah Insurer', company_name: 'Safe Guard Insurance', is_active: true, created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
];

const PRODUCTS = ['Home Insurance', 'Auto Insurance', 'Life Insurance', 'Health Insurance', 'Business Liability'];

const STATUSES = ['Draft', 'Sent', 'In Review', 'More Info Needed', 'Approved', 'Rejected'];

const INITIAL_CASES = [
  {
    id: 'CASE-001',
    customerName: 'Robert Smith',
    customerEmail: 'robert@example.com',
    productType: 'Home Insurance',
    status: 'In Review',
    brokerId: '2',
    assignedCompany: 'Safe Guard Insurance',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Renewal of property insurance for central London apartment.',
    data: {
      address: '123 Baker St, London',
      value: 500000,
      coverage: 'Comprehensive',
      deductible: 500
    }
  },
  {
    id: 'CASE-002',
    customerName: 'Emma Watson',
    customerEmail: 'emma@example.com',
    productType: 'Auto Insurance',
    status: 'Approved',
    brokerId: '2',
    assignedCompany: 'Safe Guard Insurance',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    data: {
      vehicle: 'Tesla Model 3',
      year: 2023,
      mileage: 5000
    }
  },
  {
    id: 'CASE-003',
    customerName: 'Michael Jordan',
    customerEmail: 'mj@example.com',
    productType: 'Business Liability',
    status: 'More Info Needed',
    brokerId: '2',
    assignedCompany: 'Global Risk',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    data: {
      industry: 'Sports Management',
      employees: 50,
      revenue: 10000000
    }
  },
  {
    id: 'CASE-004',
    customerName: 'Alice Johnson',
    customerEmail: 'alice@example.com',
    productType: 'Life Insurance',
    status: 'Sent',
    brokerId: '2',
    assignedCompany: 'Safe Guard Insurance',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    data: {
      age: 35,
      smoker: false,
      benefit: 1000000
    }
  },
  {
    id: 'CASE-005',
    customerName: 'David Brown',
    customerEmail: 'david@example.com',
    productType: 'Health Insurance',
    status: 'Draft',
    brokerId: '2',
    assignedCompany: 'HealthFirst',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    data: {
      familySize: 4,
      preExisting: 'None'
    }
  }
];

const INITIAL_MESSAGES = [
  { id: 'm1', caseId: 'CASE-001', senderId: '3', text: 'Please upload the latest property valuation report.', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'm2', caseId: 'CASE-001', senderId: '2', text: 'I will get that to you by tomorrow morning.', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'm3', caseId: 'CASE-003', senderId: '3', text: 'We need more details regarding the revenue breakdown.', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
];

export const initStorage = () => {
  let existingUsers = JSON.parse(localStorage.getItem('bc_users') || '[]');
  
  // Migration: If any user has 'password' instead of 'password_hash', update it
  existingUsers = existingUsers.map(u => {
    if (u.password && !u.password_hash) {
      const { password, ...rest } = u;
      return { ...rest, password_hash: password };
    }
    return u;
  });

  // Ensure default demo users exist
  USERS.forEach(defaultUser => {
    const existingIndex = existingUsers.findIndex(u => u.email === defaultUser.email);
    if (existingIndex === -1) {
      existingUsers.push(defaultUser);
    } else {
      // Keep existing user but ensure they have modern fields, AND force the password to be correct for demo accounts
      existingUsers[existingIndex] = { 
        ...defaultUser, 
        ...existingUsers[existingIndex],
        password_hash: defaultUser.password_hash // Force reset password for demo accounts to avoid being locked out
      };
    }
  });
  localStorage.setItem('bc_users', JSON.stringify(existingUsers));
  if (!localStorage.getItem('bc_cases')) {
    localStorage.setItem('bc_cases', JSON.stringify(INITIAL_CASES));
  }
  if (!localStorage.getItem('bc_messages')) {
    localStorage.setItem('bc_messages', JSON.stringify(INITIAL_MESSAGES));
  }
};

export const getCases = () => JSON.parse(localStorage.getItem('bc_cases') || '[]');
export const getUsers = () => JSON.parse(localStorage.getItem('bc_users') || '[]');
export const getMessages = (caseId) => {
  const all = JSON.parse(localStorage.getItem('bc_messages') || '[]');
  return all.filter(m => m.caseId === caseId);
};

export const getAllMessages = () => JSON.parse(localStorage.getItem('bc_messages') || '[]');

export const addMessage = (message) => {
  const all = JSON.parse(localStorage.getItem('bc_messages') || '[]');
  const newMessage = { ...message, id: Date.now().toString(), timestamp: new Date().toISOString() };
  localStorage.setItem('bc_messages', JSON.stringify([...all, newMessage]));
  return newMessage;
};

export const updateCaseStatus = (caseId, status) => {
  const cases = getCases();
  const updated = cases.map(c => c.id === caseId ? { ...c, status, updatedAt: new Date().toISOString() } : c);
  localStorage.setItem('bc_cases', JSON.stringify(updated));
};

export const saveCase = (caseData) => {
  const cases = getCases();
  const index = cases.findIndex(c => c.id === caseData.id);
  if (index >= 0) {
    cases[index] = { ...caseData, updatedAt: new Date().toISOString() };
  } else {
    cases.push({ ...caseData, id: `CASE-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }
  localStorage.setItem('bc_cases', JSON.stringify(cases));
};

export const deleteUser = (id) => {
  const users = getUsers().filter(u => u.id !== id);
  localStorage.setItem('bc_users', JSON.stringify(users));
};

export const saveUser = (userData) => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === userData.id);
  if (index >= 0) {
    // Preserve existing properties like is_active if not explicitly provided
    users[index] = { ...users[index], ...userData };
  } else {
    users.push({ ...userData, id: Date.now().toString(), is_active: true, created_at: new Date().toISOString() });
  }
  localStorage.setItem('bc_users', JSON.stringify(users));
};

export const toggleUserStatus = (id) => {
  const users = getUsers();
  const updated = users.map(u => {
    if (u.id === id) {
      return { ...u, is_active: u.is_active === false ? true : false };
    }
    return u;
  });
  localStorage.setItem('bc_users', JSON.stringify(updated));
};
