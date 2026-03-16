import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Home, BarChart2, Calendar, Settings, 
    BrainCircuit, Activity, ChevronLeft, ChevronRight 
} from 'lucide-react';

const menuItems = [
    { icon: Home, label: 'Virtual Space', id: 'virtual-home', path: '/virtual-home' },
    { icon: BrainCircuit, label: 'AI Insights', id: 'insights', path: '/analytics' },
    { icon: Activity, label: 'Activity Monitor', id: 'activity', path: '/' },
    { icon: Calendar, label: 'Calendar', id: 'calendar', path: '/calendar' },
];

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [activeItem, setActiveItem] = useState('insights');

    return (
        <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ 
                x: 0, 
                opacity: 1,
                width: isCollapsed ? '80px' : '280px'
            }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="h-full flex flex-col bg-slate-900/40 backdrop-blur-xl border-r border-slate-800/50 relative z-20"
        >
            {/* Header / Logo */}
            <div className={`p-6 flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'} overflow-hidden h-[88px]`}>
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="flex-shrink-0"
                >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                        <BrainCircuit className="text-white w-6 h-6" />
                    </div>
                </motion.div>
                <AnimatePresence>
                    {!isCollapsed && (
                        <motion.span 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            className="ml-4 font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 whitespace-nowrap"
                        >
                            MILS
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>

            {/* Collapse Button */}
            <button 
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3.5 top-8 w-7 h-7 bg-slate-800 border border-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors z-50 shadow-lg"
            >
                {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            {/* Navigation Menu */}
            <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto overflow-x-hidden relative scrollbar-none">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path || (item.path === '/' && location.pathname === '') || (location.pathname.startsWith(item.path) && item.path !== '/');
                    const Icon = item.icon;
                    return (
                        <motion.button
                            key={item.id}
                            onClick={() => window.location.href = item.path}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`w-full flex items-center p-3 rounded-xl transition-all duration-300 relative group ${
                                isActive 
                                ? 'text-white' 
                                : 'text-slate-400 hover:text-white'
                            }`}
                            title={isCollapsed ? item.label : ''}
                        >
                            {/* Active background highlight */}
                            {isActive && (
                                <motion.div 
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/10 rounded-xl border border-indigo-500/30"
                                    initial={false}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            
                            {/* Current icon */}
                            <div className={`relative z-10 flex items-center justify-center flex-shrink-0 ${isCollapsed ? 'mx-auto' : ''}`}>
                                <Icon className={`w-6 h-6 transition-transform duration-300 ${isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] text-indigo-400' : 'group-hover:text-indigo-300'}`} />
                            </div>

                            {/* Label */}
                            <AnimatePresence>
                                {!isCollapsed && (
                                    <motion.span 
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: 'auto' }}
                                        exit={{ opacity: 0, width: 0 }}
                                        className="ml-4 font-medium whitespace-nowrap overflow-hidden z-10"
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </AnimatePresence>

                            {/* Hover Neon Effect (only active on non-active items) */}
                            {!isActive && (
                                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-800/50" />
                            )}
                        </motion.button>
                    );
                })}
            </nav>

            {/* Settings at Bottom */}
            <div className="p-4 border-t border-slate-800/50">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full flex items-center p-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all duration-300 ${isCollapsed ? 'justify-center' : 'justify-start'}`}
                    title={isCollapsed ? 'Settings' : ''}
                >
                    <Settings className="w-6 h-6 flex-shrink-0 group-hover:rotate-90 transition-transform duration-500" />
                    <AnimatePresence>
                        {!isCollapsed && (
                            <motion.span 
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: 'auto' }}
                                exit={{ opacity: 0, width: 0 }}
                                className="ml-4 font-medium whitespace-nowrap overflow-hidden"
                            >
                                Settings
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>
        </motion.div>
    );
}
