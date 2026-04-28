import React from 'react';
import { Bell, Search, UserCircle, Menu } from 'lucide-react';

const Navbar = ({ toggleSidebar }) => {
  return (
    <header className="h-20 border-b border-white/5 bg-dark/50 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-6 md:px-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 hover:bg-white/5 rounded-lg transition-colors"
        >
          <Menu className="text-slate-400" />
        </button>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="Search batches, materials..." 
            className="bg-dark border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm w-80 focus:border-cyan/50 focus:outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative">
          <Bell className="text-slate-400 hover:text-white cursor-pointer transition-colors" size={22} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan rounded-full border-2 border-dark"></span>
        </div>
        
        <div className="flex items-center gap-3 pl-6 border-l border-white/10">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white">Teja Gaddam</p>
            <p className="text-[10px] text-cyan font-medium uppercase tracking-wider">Production Manager</p>
          </div>
          <UserCircle size={32} className="text-slate-400" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
