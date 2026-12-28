import React from 'react';
import { BookOpen, Store, User, Settings, Origami, FileText} from 'lucide-react';
import type { NavTab } from '../types/education';
import condoretto from 'C:\\Users\\Crist\\_PortafolioProjects\\Condoretto\\condoretto-mvp-gemini\\src\\assets\\condoretto-imgs\\condoretto-icon.png';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ReactNode, route:string}[] = [
  { id: 'aprender', label: 'Aprender', icon: <BookOpen className="w-6 h-6" />, route: "/"},
  { id:'unidad', label: 'Unidades', icon: <FileText className='w-6 h-6'/>, route: "/units"},
  { id: 'tienda', label: 'Tienda', icon: <Store className="w-6 h-6" />, route: "/store" },
  { id: 'perfil', label: 'Perfil', icon: <User className="w-6 h-6" />, route: "/profile" },
  { id: 'ajustes', label: 'Ajustes', icon: <Settings className="w-6 h-6" />, route: "/settings" },
  
    
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onSelectTab }) => {
  return (
    <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 border-r border-slate-200 bg-white px-4 py-6">
      {/* Brand / Logo */}
      <div className="flex items-center gap-3 px-3 mb-10">
        <div className="rounded-xs">
          <img src={condoretto} className="w-11 h-11" />
        </div>
        <span className="text-2xl font-extrabold tracking-tight text-slate-800">
          Condor<span className="text-blue-700">etto</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2" aria-label="Navegación principal">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <NavLink
              to={item.route}
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-150 ${
                isActive
                  ? 'bg-sky-50 text-sky-600 border-2 border-sky-200'
                  : 'text-slate-600 border-2 border-transparent hover:bg-slate-100'
              }`}
            >
              <span className={isActive ? 'text-sky-500' : 'text-slate-500'}>
                {item.icon}
              </span>
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};