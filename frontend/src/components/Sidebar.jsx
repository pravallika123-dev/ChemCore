import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Factory, 
  ClipboardCheck, 
  ShieldAlert,
  LogOut,
  ChevronLeft,
  ChevronRight,
  FlaskConical
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Inventory', icon: <Package size={20} />, path: '/inventory' },
    { name: 'Production', icon: <Factory size={20} />, path: '/production' },
    { name: 'Quality Control', icon: <ClipboardCheck size={20} />, path: '/quality' },
    { name: 'Compliance', icon: <ShieldAlert size={20} />, path: '/compliance' },
  ];

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isOpen ? '260px' : '80px' }}
      className="h-screen sticky top-0 bg-dark-lighter border-r border-white/5 flex flex-col z-50 transition-all duration-300"
    >
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-cyan flex items-center justify-center rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.4)]">
          <FlaskConical className="text-dark" size={24} />
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.h1 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-xl font-bold tracking-tight text-white"
            >
              Chem<span className="text-cyan">Core</span>
            </motion.h1>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 px-3 mt-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-300
              ${isActive 
                ? 'bg-cyan/10 text-cyan border border-cyan/20 shadow-[inset_0_0_10px_rgba(34,211,238,0.05)]' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'}
            `}
          >
            <div className={`${isOpen ? '' : 'mx-auto'}`}>{item.icon}</div>
            <AnimatePresence>
              {isOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="font-medium whitespace-nowrap"
                >
                  {item.name}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button className="flex items-center gap-4 px-3 py-3 rounded-xl w-full text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300">
          <div className={`${isOpen ? '' : 'mx-auto'}`}><LogOut size={20} /></div>
          {isOpen && <span className="font-medium">Logout</span>}
        </button>
      </div>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-3 top-20 bg-cyan text-dark rounded-full p-1 shadow-lg border-2 border-dark"
      >
        {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>
    </motion.aside>
  );
};

export default Sidebar;
