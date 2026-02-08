'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function SearchBar() {
    const [query, setQuery] = useState('');
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/?search=${query}`);
        }
    };

    return (
        <form onSubmit={handleSearch} className="w-full max-w-md">
            <div className="relative group">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Busca inspiración..."
                    className="w-full bg-zinc-900 border border-white/10 text-white rounded-full py-3 px-6 pl-12 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all placeholder:text-zinc-500"
                />
                <span className="absolute left-4 top-3.5 text-zinc-500">🔍</span>
            </div>
        </form>
    );
}