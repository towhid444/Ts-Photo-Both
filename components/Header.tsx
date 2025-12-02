import React from 'react';
import { Sparkles, Coins, LogOut, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  credits: number;
  user: User | null;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ credits, user, onLogout }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-none">Ts Photo Both</h1>
            <p className="text-xs text-slate-500 font-medium">পেশাগত প্রোফাইল মেকার</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-amber-50 border border-amber-200 text-amber-900 px-3 py-1.5 rounded-full flex items-center gap-2 font-semibold shadow-sm">
            <Coins className="w-4 h-4 text-amber-600 fill-amber-600" />
            <span>{credits}</span>
          </div>

          {user && (
            <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-sm font-medium text-slate-700">{user.name}</span>
                <span className="text-xs text-slate-400">{user.email}</span>
              </div>
              
              <div className="relative group">
                {user.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="w-9 h-9 rounded-full border border-slate-200"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <UserIcon className="w-5 h-5" />
                  </div>
                )}
              </div>

              <button 
                onClick={onLogout}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};