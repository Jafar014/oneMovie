import { Movie } from '@/lib/tmdb';
import { MovieCard } from './movie-card';

interface MovieListSectionProps {
    title: string;
    movies: Movie[];
    isLoading?: boolean;
    initialCount?: number;
    type?: 'trending' | 'top-rated' | 'popular';
}

export function MovieListSection({
    title,
    movies,
    isLoading,
    initialCount = 6,
    type = 'popular',
}: MovieListSectionProps) {
    if (isLoading) {
        return (
            <section className="py-12">
                <div className="mx-auto max-w-7xl px-6">
                    <h2 className="mb-8 text-2xl font-bold text-[#1b1b18] dark:text-[#EDEDEC]">
                        {title}
                    </h2>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {[...Array(6)].map((_, i) => (
                            <div
                                key={i}
                                className="aspect-[2/3] w-full animate-pulse rounded-lg bg-[#E5E5E0] dark:bg-[#2a2a25]"
                            />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (movies.length === 0) {
        return null;
    }

    const visibleMovies = movies.slice(0, initialCount);
    const hasMore = initialCount < movies.length;

    return (
        <section className="py-8">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-[#1b1b18] dark:text-[#EDEDEC]">
                        {title}
                    </h2>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                    {visibleMovies.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            className="w-full"
                        />
                    ))}
                </div>
                {hasMore && (
                    <div className="justify-left mt-3 flex">
                        <a
                            href={`/movies/${type}`}
                            className="group flex cursor-pointer items-center gap-2 bg-white/0 text-[#706f6c] transition-colors hover:text-[#1b1b18] dark:text-[#A1A09A] dark:hover:text-[#EDEDEC]"
                        >
                            <span className="text-md font-medium underline">
                                Show More . . .
                            </span>
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
}
