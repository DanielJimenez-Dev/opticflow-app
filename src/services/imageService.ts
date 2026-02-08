const ACCESS_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;

export const getImages = async (query?: string) => {
    // Si hay búsqueda usamos el endpoint 'search', si no, el de 'photos'
    const url = query
        ? `https://api.unsplash.com/search/photos?query=${query}&per_page=12&client_id=${ACCESS_KEY}`
        : `https://api.unsplash.com/photos?per_page=12&client_id=${ACCESS_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Error al conectar con la API de Unsplash');
    }

    const data = await response.json();
    // La API devuelve un objeto .results cuando es búsqueda, o un array directo si es lista
    return query ? data.results : data;
};