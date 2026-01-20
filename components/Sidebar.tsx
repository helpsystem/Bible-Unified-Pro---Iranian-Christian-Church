
import React from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { BIBLE_BOOKS } from '../constants';

const Sidebar: React.FC = () => {
  return (
    <aside id="sidebar-tour" className="w-72 hidden lg:flex flex-col bg-neutral-900 border-l border-white/10">
      <div className="p-4 border-b border-white/10">
        <div className="relative">
          <Search size={16} className="absolute right-3 top-2.5 text-gray-500" />
          <input 
            type="text" 
            placeholder="جستجوی کتاب..." 
            className="w-full bg-neutral-800 border border-white/10 rounded-lg pr-9 pl-4 py-2 text-sm focus:outline-none focus:border-cyan-500/50 transition-all text-gray-200" 
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
        {BIBLE_BOOKS.map((book, idx) => (
          <button 
            key={book.id}
            className={`w-full text-right px-4 py-3 rounded-lg flex items-center justify-between group transition-all mb-1 ${idx === 0 ? 'bg-cyan-600/20 text-cyan-400 border border-cyan-500/20 shadow-lg' : 'hover:bg-white/5 text-gray-400 hover:text-gray-200'}`}
          >
            <span className="font-medium">{book.name}</span>
            <ChevronRight size={14} className="opacity-0 group-hover:opacity-50 transition-all rotate-180" />
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
