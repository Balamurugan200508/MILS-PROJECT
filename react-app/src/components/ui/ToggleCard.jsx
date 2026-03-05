import React from 'react';

export default function ToggleCard({ title, description, icon: Icon, enabled, onChange }) {
    return (
        <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="flex items-start gap-4 pr-4">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-700 flex flex-shrink-0 items-center justify-center text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                    <Icon className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">{title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {description}
                    </p>
                </div>
            </div>

            <button
                onClick={() => onChange(!enabled)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${enabled ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                role="switch"
                aria-checked={enabled}
            >
                <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${enabled ? 'translate-x-5' : 'translate-x-0'}`}
                />
            </button>
        </div>
    );
}
