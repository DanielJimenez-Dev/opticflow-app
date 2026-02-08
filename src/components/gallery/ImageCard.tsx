'use client';

export default function ImageCard({ img }: { img: any }) {

    // Función para gestionar la descarga
    const handleDownload = async () => {
        try {
            // 1. Obtenemos la imagen en alta calidad (full) en lugar de la pequeña (small)
            const response = await fetch(img.urls.full);
            const blob = await response.blob();

            // 2. Creamos un enlace temporal en la memoria del navegador
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');

            link.href = url;
            // 3. Le damos un nombre al archivo (ID de la imagen + extensión)
            link.download = `opticflow-asset-${img.id}.jpg`;

            // 4. Simulamos el click y limpiamos
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error en la descarga:", error);
            alert("No se pudo iniciar la descarga del asset.");
        }
    };

    return (
        <div className="relative group aspect-[3/4] overflow-hidden bg-zinc-900 border border-white/5 transition-all duration-500 hover:scale-105 hover:z-10 hover:border-cyber/50 shadow-2xl">
            <img
                src={img.urls.small}
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-700 grayscale-[30%] group-hover:grayscale-0"
                alt="Visual Asset"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 p-5 flex flex-col justify-between">
                <span className="text-[9px] font-mono text-cyber self-end bg-black/80 px-2 py-1 border border-cyber/20">
                    ID_{img.id.substring(0, 6).toUpperCase()}
                </span>

                <div className="space-y-4">
                    <div className="border-l-2 border-cyber pl-3">
                        <p className="text-[8px] text-zinc-500 uppercase tracking-[0.4em] font-bold">Author_Identity</p>
                        <p className="text-sm font-black text-white italic truncate uppercase tracking-tight">
                            {img.user.name}
                        </p>
                    </div>

                    {/* BOTÓN CON FUNCIÓN ONCLICK */}
                    <button
                        onClick={handleDownload}
                        className="relative w-full py-2.5 overflow-hidden border border-cyber/50 bg-cyber/10 text-cyber text-[10px] font-black uppercase tracking-[0.4em] hover:bg-cyber hover:text-black transition-all duration-300 group/btn active:scale-95"
                    >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Download Asset
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3 h-3 group-hover/btn:translate-y-1 transition-transform">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M7.5 12l4.5 4.5m0 0l4.5-4.5M12 3v13.5" />
                            </svg>
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}