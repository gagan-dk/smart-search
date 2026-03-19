import React from 'react';
import ResultCard from './ResultCard';
import { Sparkles } from 'lucide-react';

export default function ResultsList({ results, summary }) {
    if (results.length === 0) {
        return null;
    }

    return (
        <div className="w-full max-w-5xl mx-auto mt-10 space-y-12 animate-fade-in-up">
            {summary && (
                <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/40 dark:to-blue-900/20 border border-indigo-100/80 dark:border-indigo-500/30 rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden group hover:shadow-lg transition-shadow">
                    {/* Decorative glow inside summary box */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-3xl group-hover:bg-indigo-400/30 transition-colors duration-500"></div>

                    <div className="relative flex flex-col md:flex-row items-start gap-5">
                        <div className="p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-50 dark:border-indigo-800 shrink-0">
                            <Sparkles size={26} strokeWidth={2.5} className="animate-pulse" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-indigo-950 dark:text-indigo-200 mb-2">AI Summary</h2>
                            <p className="text-indigo-900/80 dark:text-indigo-100/80 leading-relaxed text-base md:text-lg font-medium">
                                {summary}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">
                            Top Search Results
                        </h2>
                        <div className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-sm font-bold text-gray-600 dark:text-gray-300">
                            {results.length}
                        </div>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Click Wikipedia to read inline. Web results open externally.</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start auto-rows-min">
                    {results.map((result, idx) => (
                        <div key={idx} style={{ animationDelay: `${idx * 0.08}s` }} className="animate-fade-in-up fill-mode-both h-full">
                            <ResultCard result={result} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
