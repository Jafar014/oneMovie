import { Movie, getTmdbImageUrl } from '@/lib/tmdb';
import { cn } from '@/lib/utils';

interface MovieCardProps {
    movie: Movie;
    className?: string;
}

export function MovieCard({ movie, className }: MovieCardProps) {
    const posterUrl = getTmdbImageUrl(movie.poster_path, 'poster');
    const year = movie.release_date
        ? new Date(movie.release_date).getFullYear()
        : 'N/A';

    return (
        <div
            className={cn(
                'group relative cursor-pointer overflow-hidden rounded-lg bg-[#1b1b18] transition-all duration-300 hover:scale-105 hover:shadow-xl dark:bg-[#FAFAFA] hover:border-4 hover:border-white dark:hover:border-[#FFFFFF]',
                className,
            )}
        >
            <div className="aspect-[2/3] w-full overflow-hidden">
                {posterUrl ? (
                    <img
                        src={posterUrl}
                        alt={movie.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110 "
                        loading="lazy"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#2a2a25] dark:bg-[#E5E5E5]">
                        <span className="text-sm font-medium text-[#A1A09A] dark:text-[#706f6c]">
                            No Image
                        </span>
                    </div>
                )}
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="absolute right-0 bottom-0 left-0 translate-y-full bg-black/75 p-4 transition-transform duration-300 group-hover:translate-y-0 ">
                <h3 className="line-clamp-1 text-sm font-semibold text-white">
                    {movie.title}
                </h3>
                <div className="mt-1 flex items-center gap-2">
                    <span className="flex items-center gap-1 text-xs text-yellow-400">
                        <svg
                            className="h-3 w-3 fill-current"
                            viewBox="0 0 24 24"
                        >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        {movie.vote_average.toFixed(1)}
                    </span>
                </div>
            </div>

            <div className="absolute top-2 right-2 rounded bg-black/70 px-2 py-1 text-xs text-white">
                {year}
            </div>
        </div>
    );
}
