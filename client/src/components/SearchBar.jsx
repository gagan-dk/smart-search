import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ query, setQuery, onSearch, isLoading }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto relative group z-20">
            <div className="relative flex items-center w-full h-16 rounded-full shadow-lg hover:shadow-xl dark:shadow-gray-900/50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-300 overflow-hidden focus-within:ring-4 focus-within:ring-blue-500/20 dark:focus-within:ring-blue-500/30">
                <div className="grid place-items-center h-full w-16 text-gray-400 dark:text-gray-500 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 transition-colors">
                    <Search size={22} />
                </div>
                <input
                    className="peer h-full w-full outline-none text-lg text-gray-800 dark:text-gray-100 pr-4 bg-transparent placeholder-gray-400 dark:placeholder-gray-500"
                    type="text"
                    id="search"
                    placeholder="Ask anything from Wikipedia or Web..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={isLoading}
                />
                <div className="h-full p-1.5 hidden sm:block">
                    <button
                        type="submit"
                        disabled={isLoading || !query.trim()}
                        className="h-full px-8 rounded-full bg-blue-600 text-white font-semibold tracking-wide hover:bg-blue-700 dark:hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed"
                    >
                        Search
                    </button>
                </div>
            </div>
        </form>
    );
}
