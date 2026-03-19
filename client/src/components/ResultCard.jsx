import React, { useState } from 'react';
import { ExternalLink, Globe, Book, ChevronDown, ChevronUp } from 'lucide-react';

export default function ResultCard({ result }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const { title, snippet, fullExtract, source, url } = result;

    const isWiki = source.toLowerCase().includes('wikipedia');

    // Dynamic badge and glowing border effects based on source
    const badgeClasses = isWiki
        ? 'bg-blue-100/80 text-blue-700 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800'
        : 'bg-emerald-100/80 text-emerald-700 border-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-300 dark:border-emerald-800';

    const GlowBorder = isWiki
        ? (isExpanded ? 'border-blue-400 dark:border-blue-500 shadow-md' : 'group-hover:border-blue-300 dark:group-hover:border-blue-600/50')
        : 'group-hover:border-emerald-300 dark:group-hover:border-emerald-600/50';

    const SourceIcon = isWiki ? Book : Globe;

    const handleCardClick = (e) => {
        if (isWiki) {
            e.preventDefault();
            setIsExpanded(!isExpanded);
        } else {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <div
            className={`bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 flex flex-col group transition-all duration-300 cursor-pointer ${GlowBorder} ${isExpanded ? 'col-span-1 md:col-span-2 lg:col-span-3 min-h-[250px]' : 'h-full hover:-translate-y-1 hover:shadow-xl'}`}
            onClick={handleCardClick}
        >
            <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-3">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 leading-tight">
                    <a href={url} target="_blank" rel="noopener noreferrer" className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" onClick={(e) => {
                        if (isWiki) e.preventDefault(); // Stop link click from opening new tab directly if it's wiki
                    }}>
                        {title}
                    </a>
                </h3>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border shadow-sm ${badgeClasses} ${isWiki ? 'animate-pulse duration-1000' : ''}`}>
                    <SourceIcon size={14} strokeWidth={2.5} />
                    {source}
                </span>
            </div>

            <div className={`text-gray-600 dark:text-gray-300/90 text-sm mb-6 flex-grow leading-relaxed font-medium transition-all duration-500 overflow-hidden ${isExpanded ? 'line-clamp-none text-base' : 'line-clamp-4'}`}>
                {isWiki && isExpanded && fullExtract ? fullExtract : snippet}
            </div>

            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between">
                <span className="text-xs font-medium text-gray-400 dark:text-gray-500 truncate max-w-[75%] px-2 py-1 bg-gray-50 dark:bg-gray-900 rounded-md">
                    {isWiki ? "Read directly in Search Engine" : new URL(url).hostname}
                </span>

                {isWiki ? (
                    <span className="inline-flex items-center text-blue-600 dark:text-blue-400 text-sm font-bold gap-1 mt-1 transition-transform group-hover:scale-105">
                        {isExpanded ? (
                            <><ChevronUp size={16} /> Hide Info</>
                        ) : (
                            <><ChevronDown size={16} /> Get Info</>
                        )}
                    </span>
                ) : (
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center p-2 rounded-full bg-gray-50 text-gray-400 dark:bg-gray-700/50 dark:text-gray-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 dark:group-hover:bg-emerald-500/20 dark:group-hover:text-emerald-400 transition-all scale-95 group-hover:scale-100"
                        onClick={(e) => e.stopPropagation()}
                        title="Open in web browser"
                    >
                        <ExternalLink size={16} strokeWidth={2.5} />
                    </a>
                )}
            </div>
        </div>
    );
}
