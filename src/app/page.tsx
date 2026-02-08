import { Suspense } from 'react';
import SearchBar from '@/components/search/SearchBar';
import GalleryWrapper from '@/components/gallery/GalleryWrapper'; // Vamos a crear este

export default function HomePage() {
    return (
        <main className="min-h-screen bg-[#050505] p-6 md:p-12">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-cyber/20 pb-10 gap-8">
                    <div>
                        <h1 className="text-6xl font-black italic tracking-tighter text-white cyber-glow uppercase">
                            Optic<span className="text-cyber">Flow 2026</span>
                        </h1>
                        <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.3em] mt-3">
                            By <span className="text-zinc-300"> Daniel Alberto Jimenez Valderrama </span>
                        </p>
                    </div>
                    <div className="w-full md:w-80">
                        <SearchBar />
                    </div>
                </header>

                <Suspense fallback={<div className="text-cyber animate-pulse font-mono">LOADING_SYSTEM_ASSETS...</div>}>
                    <GalleryWrapper />
                </Suspense>
            </div>
        </main>
    );
}
