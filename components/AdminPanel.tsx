import React, { useState, useEffect } from 'react';
import { AppConfig, Profession, User } from '../types';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  Save, 
  Plus, 
  Trash2, 
  Edit3,
  X,
  Coins,
  Menu
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AdminPanelProps {
  config: AppConfig;
  onUpdateConfig: (newConfig: AppConfig) => void;
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ config, onUpdateConfig, onClose }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'settings' | 'professions'>('dashboard');
  const [users, setUsers] = useState<User[]>([]);
  const [localConfig, setLocalConfig] = useState<AppConfig>(config);
  const [editingProfession, setEditingProfession] = useState<Profession | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Load users from localStorage (simulating database)
    const allKeys = Object.keys(localStorage);
    const userKeys = allKeys.filter(k => k.startsWith('credits_'));
    
    const loadedUsers: User[] = userKeys.map(key => {
      const email = key.replace('credits_', '');
      const credits = parseInt(localStorage.getItem(key) || '0');
      // Try to find user profile metadata if stored separately, otherwise mock
      return {
        name: email.split('@')[0],
        email: email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        role: email === 'admin@gmail.com' ? 'admin' : 'user',
        credits: credits // Add credits to display
      } as any; 
    });
    setUsers(loadedUsers);
  }, []);

  const handleSaveConfig = () => {
    onUpdateConfig(localConfig);
    alert('Settings saved successfully!');
  };

  const handleDeleteProfession = (id: string) => {
    if (confirm('Are you sure you want to delete this profession?')) {
      setLocalConfig({
        ...localConfig,
        professions: localConfig.professions.filter(p => p.id !== id)
      });
    }
  };

  const handleAddProfession = () => {
    const newProf: Profession = {
      id: `custom_${Date.now()}`,
      title: 'New Profession',
      icon: '✨',
      promptShort: 'Enter short prompt here...',
      promptDetailed: 'Enter detailed prompt here...'
    };
    setEditingProfession(newProf);
  };

  const saveProfession = () => {
    if (!editingProfession) return;
    
    const exists = localConfig.professions.find(p => p.id === editingProfession.id);
    let newProfessions;
    
    if (exists) {
      newProfessions = localConfig.professions.map(p => 
        p.id === editingProfession.id ? editingProfession : p
      );
    } else {
      newProfessions = [...localConfig.professions, editingProfession];
    }

    setLocalConfig({ ...localConfig, professions: newProfessions });
    setEditingProfession(null);
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // Simple stats for dashboard
  const stats = [
    { name: 'Total Users', value: users.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Total Professions', value: localConfig.professions.length, icon: LayoutDashboard, color: 'text-purple-600', bg: 'bg-purple-100' },
    { name: 'Credit Cost', value: localConfig.creditCost, icon: Coins, color: 'text-amber-600', bg: 'bg-amber-100' },
  ];

  const NavButton = ({ tab, icon: Icon, label }: { tab: typeof activeTab, icon: any, label: string }) => (
    <button 
      onClick={() => { setActiveTab(tab); closeMobileMenu(); }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === tab ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800 text-slate-300'}`}
    >
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 bg-slate-100 z-[100] flex flex-col md:flex-row">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center shadow-md z-50">
        <h2 className="text-lg font-bold">Admin Panel</h2>
        <button onClick={() => setIsMobileMenuOpen(true)} className="p-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none
        md:translate-x-0 md:static md:inset-auto md:h-full
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white">Admin Panel</h2>
            <p className="text-xs text-slate-500">System Management</p>
          </div>
          <button onClick={closeMobileMenu} className="md:hidden text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <NavButton tab="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavButton tab="users" icon={Users} label="Users" />
          <NavButton tab="professions" icon={Edit3} label="Professions" />
          <NavButton tab="settings" icon={Settings} label="Settings" />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-white transition-colors py-2"
          >
            <X className="w-4 h-4" />
            Exit Admin
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto w-full">
        <div className="p-4 md:p-8 max-w-7xl mx-auto pb-20 md:pb-8">
          
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-slate-900">System Overview</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
                    <div className={`p-4 rounded-full ${stat.bg}`}>
                      <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">{stat.name}</p>
                      <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">User Activity (Credits)</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={users}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="credits" fill="#4f46e5" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left min-w-[600px]">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">User</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Role</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Credits</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {users.map((user, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img src={user.avatar} alt="" className="w-8 h-8 rounded-full bg-slate-200" />
                              <div>
                                <p className="font-medium text-slate-900">{user.name}</p>
                                <p className="text-xs text-slate-500">{user.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'}`}>
                              {user.role || 'user'}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-mono text-slate-700">
                            {/* Accessing credits property we hacked in above */}
                            {(user as any).credits}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Professions Tab */}
          {activeTab === 'professions' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-slate-900">Profession Editor</h1>
                <button 
                  onClick={handleAddProfession}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors w-full sm:w-auto justify-center"
                >
                  <Plus className="w-4 h-4" /> Add New
                </button>
              </div>

              {editingProfession && (
                <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-indigo-100 mb-8 space-y-4">
                  <h3 className="font-bold text-lg">Edit Profession</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Title</label>
                      <input 
                        className="w-full border rounded p-2" 
                        value={editingProfession.title} 
                        onChange={e => setEditingProfession({...editingProfession, title: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Icon (Emoji)</label>
                      <input 
                        className="w-full border rounded p-2" 
                        value={editingProfession.icon} 
                        onChange={e => setEditingProfession({...editingProfession, icon: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Short Prompt</label>
                    <textarea 
                      className="w-full border rounded p-2 h-20" 
                      value={editingProfession.promptShort}
                      onChange={e => setEditingProfession({...editingProfession, promptShort: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Detailed Prompt</label>
                    <textarea 
                      className="w-full border rounded p-2 h-32" 
                      value={editingProfession.promptDetailed}
                      onChange={e => setEditingProfession({...editingProfession, promptDetailed: e.target.value})}
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <button onClick={() => setEditingProfession(null)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded">Cancel</button>
                    <button onClick={saveProfession} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Save Changes</button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {localConfig.professions.map(p => (
                  <div key={p.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 group relative">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-3xl">{p.icon}</span>
                      <div className="flex gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                        <button onClick={() => { setEditingProfession(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="p-1.5 bg-slate-100 hover:bg-blue-50 text-blue-600 rounded"><Edit3 className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteProfession(p.id)} className="p-1.5 bg-slate-100 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-2">{p.promptShort}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-slate-900">App Configuration</h1>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 max-w-lg space-y-6 w-full">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Credit Cost (Per Generation)</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="number" 
                        value={localConfig.creditCost}
                        onChange={e => setLocalConfig({...localConfig, creditCost: parseInt(e.target.value)})}
                        className="border border-slate-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                      <span className="text-slate-500 whitespace-nowrap">Credits</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Initial Bonus (New User)</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="number" 
                        value={localConfig.initialCredits}
                        onChange={e => setLocalConfig({...localConfig, initialCredits: parseInt(e.target.value)})}
                        className="border border-slate-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                      <span className="text-slate-500 whitespace-nowrap">Credits</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <button 
                      onClick={handleSaveConfig}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                    >
                      <Save className="w-4 h-4" /> Save Configuration
                    </button>
                  </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};