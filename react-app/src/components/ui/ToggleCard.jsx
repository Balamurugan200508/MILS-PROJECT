import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

export default function ToggleCard({ title, description, icon: Icon, enabled, onChange }) {
    return (
        <motion.div
            whileHover={{ scale: 1.01 }}
            className="flex items-center justify-between p-5 rounded-2xl glass transition-all"
        >
            <div className="flex items-start gap-4 pr-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-100 to-white dark:from-slate-800 dark:to-slate-900 flex flex-shrink-0 items-center justify-center text-slate-700 dark:text-slate-300 shadow-inner border border-slate-200 dark:border-slate-700">
                    <Icon className="w-6 h-6" />
                </div>
                <div className="flex flex-col justify-center h-12">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">{title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                        {description}
                    </p>
                </div>
            </div>

            <button
                onClick={() => onChange(!enabled)}
                className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 shadow-sm ${enabled ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                role="switch"
                aria-checked={enabled}
            >
                <span
                    className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-300 ease-in-out ${enabled ? 'translate-x-5' : 'translate-x-0'}`}
                />
            </button>
        </motion.div>
    );
}
