import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, ActivitySquare, CalendarDays, Settings, Zap, Moon, Sun, Clock, User } from 'lucide-react';
import AnimatedGradientText from './ui/AnimatedGradientText';

export default function Layout() {
    const [darkMode, setDarkMode] = useState(false);
    const [time, setTime] = useState(new Date());
    const location = useLocation();

    useEffect(() => {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setDarkMode(true);
        }
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const navItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/analytics', icon: ActivitySquare, label: 'Analytics' },
        { path: '/calendar', icon: CalendarDays, label: 'Calendar' },
        { path: '/settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="min-h-screen font-sans text-slate-800 dark:text-slate-100 transition-colors duration-300 bg-white dark:bg-black flex flex-col md:flex-row">

            {/* Sidebar Navigation (Desktop) / Bottom Nav (Mobile) */}
            <aside className="fixed bottom-0 left-0 right-0 z-50 md:relative md:w-20 lg:w-64 md:h-screen bg-white dark:bg-black border-t md:border-t-0 md:border-r border-slate-200 dark:border-slate-800 flex flex-col">

                {/* Logo Area (Hidden on mobile) */}
                <div className="hidden md:flex items-center gap-3 p-5 border-b border-slate-200 dark:border-slate-800 mb-4">
                    <Zap className="w-6 h-6 text-slate-800 dark:text-white" />
                    <div className="hidden lg:block overflow-hidden">
                        <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">MILS</h1>
                    </div>
                </div>
                {/* Nav Links */}
                <nav className="flex-1 flex md:flex-col justify-around md:justify-start gap-1 p-3 md:px-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                flex items-center gap-3 p-3 lg:px-4 lg:py-3 rounded-lg transition-colors
                ${isActive
                                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-medium'
                                    : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900'}
              `}
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon className="w-6 h-6 lg:w-5 lg:h-5 text-current" />
                                    <span className="hidden lg:block text-sm">
                                        {item.label}
                                    </span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>
                {/* User / Settings / Theme Profile (hidden on mobile, moved to header) */}
                <div className="hidden md:flex flex-col gap-3 p-4 border-t border-slate-200 dark:border-slate-700 mt-auto">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="flex items-center justify-center lg:justify-start gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors w-full text-left"
                    >
                        {darkMode ? <Sun className="w-5 h-5 text-slate-500" /> : <Moon className="w-5 h-5 text-slate-500" />}
                        <span className="hidden lg:block text-sm font-medium text-slate-600 dark:text-slate-300">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                    </button>

                    <div className="flex items-center justify-center lg:justify-start gap-3 p-2 rounded-xl mt-2">
                        <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center shrink-0">
                            <User className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                        </div>
                        <div className="hidden lg:block overflow-hidden">
                            <p className="text-sm font-bold truncate">Bala User</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Pro Plan</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-screen overflow-y-auto pb-20 md:pb-0 relative z-10 scroll-smooth bg-white dark:bg-black">

                {/* Top Header (Visible on mobile/desktop) */}
                <header className="sticky top-0 z-40 bg-white dark:bg-black border-b border-slate-200 dark:border-slate-800 px-4 py-4 md:px-8 flex items-center justify-between">

                    <div className="md:hidden flex items-center gap-2">
                        <Zap className="w-6 h-6 text-slate-800 dark:text-white" />
                        <h1 className="text-xl font-bold text-slate-800 dark:text-white">MILS</h1>
                    </div>

                    <div className="hidden md:block">
                        {/* Dynamic Page Titles could go here, for now it's empty as pages handle their own titles */}
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm font-medium">
                                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>

                        {/* Mobile dark mode toggle */}
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="md:hidden p-2 text-slate-500"
                        >
                            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-4 md:p-8 max-w-7xl mx-auto w-full">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
