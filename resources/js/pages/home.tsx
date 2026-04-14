import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/hero';
import { MovieListSection } from '@/components/movie';
import {
    fetchPopularMovies,
    fetchTopRatedMovies,
    fetchTrendingMovies,
    Movie,
} from '@/lib/tmdb';
import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Home() {
    const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
    const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([]);
    const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadMovies() {
            setIsLoading(true);
            try {
                const [trending, topRated, popular] = await Promise.all([
                    fetchTrendingMovies(),
                    fetchTopRatedMovies(),
                    fetchPopularMovies(),
                ]);
                setTrendingMovies(trending);
                setTopRatedMovies(topRated);
                setPopularMovies(popular);
            } finally {
                setIsLoading(false);
            }
        }
        loadMovies();
    }, []);

    const handleSearch = (query: string) => {
        if (query.trim()) {
            router.visit(`/search?q=${encodeURIComponent(query)}`);
        }
    };

    return (
        <>
            <Head title="OneMovie - Discover Movies" />
            <div className="min-h-screen bg-[#FDFDFC] dark:bg-[#0a0a0a]">
                <HeroSection
                    title="Welcome to OneMovie"
                    subtitle="Discover and explore thousands of movies"
                    overlayOpacity={50}
                    onSearch={handleSearch}
                />
                <main>
                    <MovieListSection
                        title="Trending Movies"
                        movies={trendingMovies}
                        isLoading={isLoading}
                        type="trending"
                    />
                    <MovieListSection
                        title="Most Viewed"
                        movies={topRatedMovies}
                        isLoading={isLoading}
                        type="top-rated"
                    />
                    <MovieListSection
                        title="Popular Movies"
                        movies={popularMovies}
                        isLoading={isLoading}
                        type="popular"
                    />
                </main>
                <Footer />
            </div>
        </>
    );
}
