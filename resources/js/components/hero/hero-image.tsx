import { fetchTrendingMovies, getTmdbImageUrl } from '@/lib/tmdb';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface HeroImageProps {
    className?: string;
    fallbackImage?: string;
}

interface MovieData {
    backdrop_path: string | null;
    id: number;
    title: string;
}

export function HeroImage({ className, fallbackImage }: HeroImageProps) {
    const [movie, setMovie] = useState<MovieData | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        async function loadMovie() {
            const data = await fetchTrendingMovies();

            if (data && data.length > 0) {
                const randomMovie =
                    data[Math.floor(Math.random() * data.length)];
                setMovie(randomMovie);
            }
        }
        loadMovie();
    }, []);

    const imageUrl = movie?.backdrop_path
        ? getTmdbImageUrl(movie.backdrop_path, 'original')
        : fallbackImage;

    if (!imageUrl) {
        return (
            <div className={cn('h-full w-full bg-gray-800', className)}>
                <div className="flex h-full w-full items-center justify-center">
                    <span className="text-gray-400">No Image Available</span>
                </div>
            </div>
        );
    }

    return (
        <div
            className={cn('relative h-full w-full overflow-hidden', className)}
        >
            <img
                src={imageUrl}
                alt={movie?.title || 'Movie backdrop'}
                className={cn(
                    'h-full w-full object-cover transition-opacity duration-500',
                    isLoaded ? 'opacity-100' : 'opacity-0',
                )}
                onLoad={() => setIsLoaded(true)}
            />
            {!isLoaded && (
                <div className="absolute inset-0 animate-pulse bg-gray-800" />
            )}
        </div>
    );
}
