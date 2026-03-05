import React from 'react';

export default function AIRecommendation({ text, icon: Icon, highlight, actionText, onAction }) {
    const parts = highlight ? text.split(highlight) : [text];

    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-lg bg-white dark:bg-black border border-slate-200 dark:border-slate-800">
            <div className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-slate-500 mt-0.5" />
                <div>
                    <p className="text-sm text-slate-800 dark:text-slate-200">
                        {highlight && parts.length === 2 ? (
                            <>
                                {parts[0]}
                                <span className="font-semibold">{highlight}</span>
                                {parts[1]}
                            </>
                        ) : (
                            text
                        )}
                    </p>
                </div>
            </div>
            {actionText && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        if (onAction) onAction();
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                    {actionText}
                </button>
            )}
        </div>
    );
}
