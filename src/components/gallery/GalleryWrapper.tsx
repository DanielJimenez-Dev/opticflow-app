'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getImages } from '../../services/imageService';
import ImageCard from './ImageCard';

export default function GalleryWrapper() {
    const searchParams = useSearchParams();
    const search = searchParams.get('search') || '';
    const [images, setImages] = useState([]);

    useEffect(() => {
        const fetchImages = async () => {
            const data = await getImages(search);
            setImages(data.slice(0, 12));
        };
        fetchImages();
    }, [search]);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {images.map((img: any) => (
                <ImageCard key={img.id} img={img} />
            ))}
        </div>
    );
}