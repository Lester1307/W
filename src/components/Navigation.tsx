import { Home, User, Shield, TrendingUp, Trophy, LogOut, Award, UserCheck } from 'lucide-react';

interface NavigationProps {
  currentTab: 'landing' | 'player' | 'coach' | 'manager';
  onTabChange: (tab: 'landing' | 'player' | 'coach' | 'manager') => void;
  currentUser: any;
  onSignOut: () => void;
}

export default function Navigation({ currentTab, onTabChange, currentUser, onSignOut }: NavigationProps) {
  // Helpers to determine which tabs are visible to the logged-in user
  const canSeePlayerTab = !currentUser || currentUser.role === 'Player' || currentUser.role === 'Manager';
  const canSeeCoachTab = !currentUser || currentUser.role === 'Coach' || currentUser.role === 'Manager';
  const canSeeManagerTab = !currentUser || currentUser.role === 'Manager';

  return (
    <nav className="bg-slate-900 text-white shadow-xl sticky top-0 z-40 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Brand Accent */}
          <button 
            onClick={() => onTabChange('landing')} 
            className="flex items-center gap-2.5 group hover:opacity-90 transition-opacity text-left bg-transparent border-none cursor-pointer"
          >
            <div className="p-2 bg-emerald-600 rounded-xl group-hover:rotate-6 transition-all duration-300">
              <Trophy size={18} className="text-white" />
            </div>
            <div>
              <span className="font-extrabold text-sm tracking-wide text-white block">ClubManager <span className="text-emerald-400">Pro</span></span>
              <span className="text-[9px] text-slate-400 font-mono tracking-widest block uppercase">Athlete Operations Hub</span>
            </div>
          </button>

          {/* Desktop Navigation Link buttons */}
          <div className="hidden md:flex items-center gap-1.5">
            <button
              onClick={() => onTabChange('landing')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border-none cursor-pointer ${
                currentTab === 'landing' 
                  ? 'bg-slate-800 text-emerald-400 font-extrabold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Home size={14} /> Club Overview
            </button>

            {canSeePlayerTab && (
              <button
                onClick={() => onTabChange('player')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border-none cursor-pointer ${
                  currentTab === 'player' 
                    ? 'bg-slate-800 text-emerald-400 font-extrabold' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <User size={14} /> Athlete Portal
              </button>
            )}

            {canSeeCoachTab && (
              <button
                onClick={() => onTabChange('coach')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border-none cursor-pointer ${
                  currentTab === 'coach' 
                    ? 'bg-slate-800 text-emerald-400 font-extrabold' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Shield size={14} /> Coach Portal
              </button>
            )}

            {canSeeManagerTab && (
              <button
                onClick={() => onTabChange('manager')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border-none cursor-pointer ${
                  currentTab === 'manager' 
                    ? 'bg-slate-800 text-emerald-400 font-extrabold' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <TrendingUp size={14} /> Manager Portal
              </button>
            )}
          </div>

          {/* User Account Details or Status */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-2.5 bg-slate-800/90 py-1.5 pl-3 pr-2 rounded-xl border border-slate-700/60 max-w-xs">
                <div className="text-right hidden sm:block">
                  <span className="block text-xs font-bold text-white truncate max-w-[120px]">{currentUser.name}</span>
                  <span className={`inline-block text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase ${
                    currentUser.role === 'Manager' ? 'bg-purple-500/20 text-purple-300' :
                    currentUser.role === 'Coach' ? 'bg-blue-500/20 text-blue-300' :
                    'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {currentUser.role}
                  </span>
                </div>
                <div className={`p-1.5 rounded-lg text-white ${
                  currentUser.role === 'Manager' ? 'bg-purple-600' :
                  currentUser.role === 'Coach' ? 'bg-blue-600' :
                  'bg-emerald-600'
                }`}>
                  {currentUser.role === 'Manager' && <Shield size={14} />}
                  {currentUser.role === 'Coach' && <Award size={14} />}
                  {currentUser.role === 'Player' && <UserCheck size={14} />}
                </div>
                <button
                  onClick={onSignOut}
                  className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-all border-none cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-[10px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                GUEST MODE
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Sticky Bar Navigation for easy tapping */}
      <div className="md:hidden flex border-t border-slate-800/60 justify-around p-1.5 bg-slate-900 text-[10px] font-bold text-slate-400">
        <button
          onClick={() => onTabChange('landing')}
          className={`flex flex-col items-center gap-0.5 p-1.5 flex-1 rounded ${
            currentTab === 'landing' ? 'text-emerald-400 bg-slate-800/60' : ''
          }`}
        >
          <Home size={15} />
          <span>Overview</span>
        </button>

        {canSeePlayerTab && (
          <button
            onClick={() => onTabChange('player')}
            className={`flex flex-col items-center gap-0.5 p-1.5 flex-1 rounded ${
              currentTab === 'player' ? 'text-emerald-400 bg-slate-800/60' : ''
            }`}
          >
            <User size={15} />
            <span>Athlete</span>
          </button>
        )}

        {canSeeCoachTab && (
          <button
            onClick={() => onTabChange('coach')}
            className={`flex flex-col items-center gap-0.5 p-1.5 flex-1 rounded ${
              currentTab === 'coach' ? 'text-emerald-400 bg-slate-800/60' : ''
            }`}
          >
            <Shield size={15} />
            <span>Coach</span>
          </button>
        )}

        {canSeeManagerTab && (
          <button
            onClick={() => onTabChange('manager')}
            className={`flex flex-col items-center gap-0.5 p-1.5 flex-1 rounded ${
              currentTab === 'manager' ? 'text-emerald-400 bg-slate-800/60' : ''
            }`}
          >
            <TrendingUp size={15} />
            <span>Manage</span>
          </button>
        )}
      </div>
    </nav>
  );
}
