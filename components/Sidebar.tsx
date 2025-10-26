import React from 'react';

type View = 'home' | 'categories' | 'myList' | 'admin' | 'channels';

interface SidebarProps {
  currentView: View;
  onSetView: (view: View) => void;
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
}

const NavButton: React.FC<{
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
    <div className="relative w-full flex justify-center">
        {isActive && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-indigo-500 rounded-r-lg" />
        )}
        <button
            onClick={onClick}
            aria-label={label}
            className="relative flex items-center justify-center w-12 h-12 rounded-lg transition-colors duration-200 group text-gray-400 hover:bg-gray-500/20 hover:text-white"
        >
            {icon}
            <span className="absolute left-full ml-4 px-2 py-1 text-xs font-bold text-white bg-gray-900/80 backdrop-blur-sm rounded-md shadow-lg scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200 origin-left whitespace-nowrap z-50">
                {label}
            </span>
        </button>
    </div>
);


const Sidebar: React.FC<SidebarProps> = ({ currentView, onSetView, searchTerm, onSearchTermChange }) => {
  return (
    <aside className="fixed top-0 left-0 h-screen w-20 bg-black flex flex-col items-center justify-between py-8 z-40 hidden lg:flex">
        {/* Top + Main Nav */}
        <div className="flex flex-col items-center space-y-6 w-full">
            {/* Top Button */}
            <button
                aria-label="Dashboard"
                className="flex items-center justify-center w-14 h-14 bg-indigo-950/70 rounded-2xl text-indigo-400 transition-transform hover:scale-105"
            >
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="6" width="4" height="4" rx="1"></rect>
                    <rect x="14" y="6" width="4" height="4" rx="1"></rect>
                    <rect x="6" y="14" width="4" height="4" rx="1"></rect>
                    <rect x="14" y="14" width="4" height="4" rx="1"></rect>
                </svg>
            </button>
            
            {/* Search Bar */}
            <div className="px-3 w-full">
                <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </span>
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => onSearchTermChange(e.target.value)}
                        placeholder="Buscar"
                        className="w-full py-2 pl-9 pr-3 text-sm text-white bg-gray-900/70 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                    />
                </div>
            </div>

            {/* Main Nav */}
            <nav className="flex flex-col items-center space-y-2 w-full">
               <NavButton 
                label="Início"
                isActive={currentView === 'home'}
                onClick={() => onSetView('home')}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" /></svg>}
               />
               <NavButton 
                label="Canais"
                isActive={currentView === 'channels'}
                onClick={() => onSetView('channels')}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3.75v3.75m-3.75-3.75v3.75m-3.75-3.75v3.75h15v-3.75M5.25 4.5h13.5a2.25 2.25 0 012.25 2.25v6a2.25 2.25 0 01-2.25 2.25H5.25a2.25 2.25 0 01-2.25-2.25v-6a2.25 2.25 0 012.25-2.25z" /></svg>}
               />
               <NavButton 
                label="Favoritos"
                isActive={currentView === 'myList'}
                onClick={() => onSetView('myList')}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" /></svg>}
               />
                <NavButton 
                label="Biblioteca"
                isActive={currentView === 'categories'}
                onClick={() => onSetView('categories')}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>}
               />
               <NavButton 
                label="Admin"
                isActive={currentView === 'admin'}
                onClick={() => onSetView('admin')}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" /></svg>}
               />
            </nav>
        </div>

        {/* Bottom Nav */}
        <div className="flex flex-col items-center space-y-2">
             <NavButton 
                label="Perfil"
                isActive={false}
                onClick={() => {}}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>}
            />
             <NavButton 
                label="Configurações"
                isActive={false}
                onClick={() => {}}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-.111l.281.281c.098.098.245.163.406.195l.487.07c.538.077.965.617.965 1.181v.61c0 .269.105.52.293.708l.281.281c.3.3.217.816-.149 1.01l-.434.249a1.125 1.125 0 00-.575 1.258l.281.932c.217.721-.329 1.408-1.07 1.258l-.433-.082a1.125 1.125 0 00-1.028.618l-.281.932c-.22.721-.994 1.036-1.664.66l-.433-.248a1.125 1.125 0 00-1.258.575l-.932.281c-.721.217-1.408-.329-1.258-1.07l.082-.433a1.125 1.125 0 00-.618-1.028l-.932-.281c-.721-.22-1.036-.994-.66-1.664l.248-.433a1.125 1.125 0 00-.575-1.258l-.249-.434c-.201-.35-.053-.81.249-1.01l.281-.281c.188-.188.293-.438.293-.708v-.61c0-.564.427-1.104 1.181-.965l.487.07a1.125 1.125 0 00.406-.195l.281-.281c.111-.111.562-.6.994-.111zM12 15a3 3 0 100-6 3 3 0 000 6z" /></svg>}
            />
        </div>
    </aside>
  );
};

export default Sidebar;