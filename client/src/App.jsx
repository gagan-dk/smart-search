import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Loader2 } from 'lucide-react';
import SearchBar from './components/SearchBar';
import ResultsList from './components/ResultsList';
import ThemeToggle from './components/ThemeToggle';

function App() {
    const [query, setQuery] = useState('');
    const [hasSearched, setHasSearched] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const [data, setData] = useState({ summary: '', results: [] });

    // Theme Management
    const [theme, setTheme] = useState(() => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem('theme');
            if (stored) return stored;
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
        }
        return 'light';
    });

    useEffect(() => {
        localStorage.setItem('theme', theme);
    }, [theme]);

    const handleSearch = async (searchQuery) => {
        if (!searchQuery.trim()) return;

        setIsLoading(true);
        setError(null);
        setHasSearched(true);

        try {
            const response = await axios.get(`http://localhost:3001/search?q=${encodeURIComponent(searchQuery)}`);
            setData({
                summary: response.data.summary,
                results: response.data.results || []
            });
        } catch (err) {
            console.error(err);
            setError('An error occurred while fetching the results. Please make sure the backend server is running on port 3001.');
            setData({ summary: '', results: [] });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative selection:bg-blue-200 dark:selection:bg-blue-900 bg-[#FAFAFA] dark:bg-gray-950 text-gray-900 dark:text-gray-100 overflow-hidden font-sans transition-colors duration-500">
            <ThemeToggle theme={theme} setTheme={setTheme} />

            {/* Decorative background blurs adapted for dark mode */}
            <div className="fixed top-0 -left-64 w-[500px] h-[500px] bg-blue-300/40 dark:bg-blue-900/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[128px] opacity-40 dark:opacity-30 animate-blob pointer-events-none"></div>
            <div className="fixed top-0 -right-64 w-[500px] h-[500px] bg-emerald-300/40 dark:bg-emerald-900/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[128px] opacity-40 dark:opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>
            <div className="fixed -bottom-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-300/40 dark:bg-indigo-900/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[128px] opacity-40 dark:opacity-30 animate-blob animation-delay-4000 pointer-events-none"></div>

            <main className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 flex flex-col items-center min-h-screen">

                {/* Header Section */}
                <div className={`w-full transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col items-center ${hasSearched ? 'mb-10 transform-none scale-100' : 'translate-y-[25vh] scale-105'
                    }`}>
                    <div className="flex items-center gap-4 mb-6 cursor-default">
                        <div className="p-3.5 bg-gradient-to-br from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 rounded-[1.2rem] shadow-xl shadow-blue-500/20 dark:shadow-indigo-500/20 text-white transform -rotate-6 hover:rotate-0 transition-all duration-300">
                            <Search size={38} strokeWidth={2.5} />
                        </div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white drop-shadow-sm">
                            Clear<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Search</span>
                        </h1>
                    </div>

                    <p className="text-gray-500 dark:text-gray-400 mb-10 text-center max-w-xl text-lg md:text-xl font-medium leading-relaxed">
                        Search with <span className="text-gray-900 dark:text-gray-200 font-semibold border-b-2 border-indigo-400 dark:border-indigo-600 pb-0.5">transparency</span>. We clearly label where every piece of information comes from.
                    </p>

                    <SearchBar
                        query={query}
                        setQuery={setQuery}
                        onSearch={handleSearch}
                        isLoading={isLoading}
                    />
                </div>

                {/* Status Indicators */}
                {isLoading && (
                    <div className="flex flex-col items-center justify-center py-20 animate-fade-in z-20">
                        <div className="p-5 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-black/20 border border-gray-100/50 dark:border-gray-700/50 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-500/10 to-transparent animate-[shimmer_2s_infinite]"></div>
                            <Loader2 size={44} className="text-blue-600 dark:text-blue-400 animate-spin relative z-10" />
                        </div>
                        <p className="text-blue-600/80 dark:text-blue-400/80 font-semibold mt-8 animate-pulse text-lg tracking-wide">Synthesizing multiple sources...</p>
                    </div>
                )}

                {error && !isLoading && (
                    <div className="w-full max-w-lg mx-auto mt-8 bg-red-50/80 dark:bg-red-900/20 backdrop-blur-md border border-red-200 dark:border-red-800/30 rounded-2xl p-6 text-center animate-fade-in-up shadow-sm">
                        <p className="text-red-700 dark:text-red-400 font-medium">{error}</p>
                    </div>
                )}

                {/* Results */}
                {!isLoading && !error && hasSearched && (
                    <ResultsList
                        results={data.results}
                        summary={data.summary}
                    />
                )}
            </main>
        </div>
    );
}

export default App;
