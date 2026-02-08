export default function Skeleton() {
    return (
        <div className="animate-pulse break-inside-avoid mb-6 bg-zinc-900 rounded-2xl p-4">
            {/* Espacio para la imagen */}
            <div className="bg-zinc-800 rounded-xl w-full h-72 mb-4"></div>
            {/* Líneas de texto simuladas */}
            <div className="bg-zinc-800 rounded-md w-3/4 h-4 mb-2"></div>
            <div className="bg-zinc-800 rounded-md w-1/2 h-3"></div>
        </div>
    );
}