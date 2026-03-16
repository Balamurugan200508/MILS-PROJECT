import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, ActivitySquare, CalendarDays, Settings, Zap, Clock, User, Gamepad2, Home } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedGradientText from './ui/AnimatedGradientText';

export default function Layout() {
    const [time, setTime] = useState(new Date());
    const location = useLocation();

    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const navItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/virtual-home', icon: Home, label: 'Virtual Space' },
        { path: '/analytics', icon: ActivitySquare, label: 'Analytics' },
        { path: '/calendar', icon: CalendarDays, label: 'Calendar' },
        { path: '/settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="min-h-screen font-sans text-slate-800 dark:text-slate-100 transition-colors duration-300 flex flex-col md:flex-row relative">

            {/* Background elements for depth */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-slate-50/50 dark:bg-slate-950/50 transition-colors duration-500">
                <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-blue-400/20 dark:bg-blue-600/20 blur-[120px] animate-blob mix-blend-multiply dark:mix-blend-screen" />
                <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-purple-400/20 dark:bg-purple-600/20 blur-[120px] animate-blob animation-delay-2000 mix-blend-multiply dark:mix-blend-screen" />
                <div className="absolute bottom-[-10%] left-[20%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-emerald-400/20 dark:bg-emerald-600/20 blur-[120px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-screen" />
            </div>

            {/* Sidebar Navigation */}
            <motion.aside
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="fixed bottom-0 left-0 right-0 z-50 md:relative md:w-20 lg:w-64 md:h-screen glass border-t md:border-t-0 md:border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col rounded-t-3xl md:rounded-none shadow-2xl md:shadow-none"
            >
                <div className="hidden md:flex items-center gap-3 p-6 border-b border-slate-200/50 dark:border-slate-800/50 mb-4">
                    <div className="relative">
                        <div className="absolute inset-0 bg-blue-500 blur-md opacity-50 rounded-full" />
                        <Zap className="w-8 h-8 text-blue-600 dark:text-blue-400 relative z-10" />
                    </div>
                    <div className="hidden lg:block overflow-hidden">
                        <AnimatedGradientText className="text-2xl tracking-tight">MILS</AnimatedGradientText>
                    </div>
                </div>

                <nav className="flex-1 flex md:flex-col justify-around md:justify-start gap-2 p-3 md:px-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                                relative flex items-center gap-3 p-3 lg:px-4 lg:py-3.5 rounded-xl transition-all duration-300 group overflow-hidden
                                ${isActive
                                    ? 'text-blue-700 dark:text-blue-300 font-semibold shadow-sm'
                                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100/50 dark:hover:bg-slate-800/50'
                                }
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNavBackground"
                                            className="absolute inset-0 bg-white dark:bg-slate-800 rounded-xl border border-blue-100 dark:border-blue-900/50 z-0"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <div className="relative z-10 flex items-center gap-3 w-full">
                                        <item.icon className={`w-6 h-6 lg:w-5 lg:h-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                                        <span className="hidden lg:block text-sm">
                                            {item.label}
                                        </span>
                                    </div>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className="hidden md:flex flex-col gap-3 p-4 border-t border-slate-200/50 dark:border-slate-700/50 mt-auto">
                    <div className="flex items-center justify-center lg:justify-start gap-3 p-2 rounded-xl mt-2 hover:bg-white/50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-[2px] shrink-0">
                            <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center">
                                <User className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                            </div>
                        </div>
                        <div className="hidden lg:block overflow-hidden">
                            <p className="text-sm font-bold truncate">Bala User</p>
                            <p className="text-xs text-blue-500 font-medium truncate">Pro Plan</p>
                        </div>
                    </div>
                </div>
            </motion.aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-screen overflow-y-auto pb-20 md:pb-0 relative z-10 scroll-smooth">
                {/* Top Header */}
                <header className="sticky top-0 z-40 glass border-b border-slate-200/50 dark:border-slate-800/50 px-4 py-4 md:px-8 flex items-center justify-between shadow-sm">
                    <div className="md:hidden flex items-center gap-2">
                        <Zap className="w-6 h-6 text-blue-600" />
                        <AnimatedGradientText className="text-xl">MILS</AnimatedGradientText>
                    </div>

                    <div className="hidden md:block">
                        {/* Dynamic Page Titles could go here */}
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-md">
                            <Clock className="w-4 h-4 text-blue-500" />
                            <span className="text-sm font-semibold tracking-wide">
                                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    </div>
                </header>

                {/* Page Content with AnimatePresence */}
                <div className="p-4 md:p-8 max-w-7xl mx-auto w-full relative flex-1 flex flex-col">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            className="flex-1 w-full flex flex-col"
                            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                            transition={{ duration: 0.3 }}
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
}
