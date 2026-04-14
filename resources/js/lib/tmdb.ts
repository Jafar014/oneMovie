const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export interface Movie {
    id: number;
    title: string;
    original_title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    release_date: string;
    vote_average: number;
    vote_count: number;
    popularity: number;
}

export interface TmdbMovieListResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

export interface TmdbTrendingResponse {
    results: Movie[];
}

function getApiKey(): string | null {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    if (!apiKey || apiKey === 'your_tmdb_api_key_here') {
        return null;
    }
    return apiKey;
}

export async function fetchTrendingMovies(): Promise<Movie[]> {
    const apiKey = getApiKey();
    if (!apiKey) return getFallbackMovies('trending');

    try {
        const response = await fetch(
            `${TMDB_BASE_URL}/trending/movie/day?api_key=${apiKey}&language=en-US`,
        );
        if (!response.ok) throw new Error(`TMDB API error: ${response.status}`);
        const data: TmdbTrendingResponse = await response.json();
        return data.results?.slice(0, 10) || [];
    } catch (error) {
        console.error('Failed to fetch trending movies:', error);
        return getFallbackMovies('trending');
    }
}

export async function fetchPopularMovies(): Promise<Movie[]> {
    const apiKey = getApiKey();
    if (!apiKey) return getFallbackMovies('popular');

    try {
        const response = await fetch(
            `${TMDB_BASE_URL}/movie/popular?api_key=${apiKey}&language=en-US&page=1`,
        );
        if (!response.ok) throw new Error(`TMDB API error: ${response.status}`);
        const data: TmdbMovieListResponse = await response.json();
        return data.results?.slice(0, 10) || [];
    } catch (error) {
        console.error('Failed to fetch popular movies:', error);
        return getFallbackMovies('popular');
    }
}

export async function fetchTopRatedMovies(): Promise<Movie[]> {
    const apiKey = getApiKey();
    if (!apiKey) return getFallbackMovies('top_rated');

    try {
        const response = await fetch(
            `${TMDB_BASE_URL}/movie/top_rated?api_key=${apiKey}&language=en-US&page=1`,
        );
        if (!response.ok) throw new Error(`TMDB API error: ${response.status}`);
        const data: TmdbMovieListResponse = await response.json();
        return data.results?.slice(0, 10) || [];
    } catch (error) {
        console.error('Failed to fetch top rated movies:', error);
        return getFallbackMovies('top_rated');
    }
}

export function getTmdbImageUrl(
    path: string | null,
    size: 'poster' | 'backdrop' | 'original' = 'poster',
): string | null {
    if (!path) return null;
    const sizeMap = {
        poster: 'w342',
        backdrop: 'w780',
        original: 'original',
    };
    return `${TMDB_IMAGE_BASE_URL}/${sizeMap[size]}${path}`;
}

export const TMDB_IMAGE_BASE = TMDB_IMAGE_BASE_URL;

function getFallbackMovies(
    type: 'trending' | 'popular' | 'top_rated',
): Movie[] {
    const fallbackMovies: Record<string, Movie[]> = {
        trending: [
            {
                id: 1,
                title: 'Dune: Part Two',
                original_title: 'Dune: Part Two',
                overview:
                    'Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2024-02-27',
                vote_average: 8.5,
                vote_count: 2500,
                popularity: 950,
            },
            {
                id: 2,
                title: 'The Batman',
                original_title: 'The Batman',
                overview:
                    'When a sadistic serial killer begins murdering key political figures.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2022-03-01',
                vote_average: 7.8,
                vote_count: 4200,
                popularity: 880,
            },
            {
                id: 3,
                title: 'Oppenheimer',
                original_title: 'Oppenheimer',
                overview:
                    'The story of American scientist J. Robert Oppenheimer.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2023-07-19',
                vote_average: 8.9,
                vote_count: 5800,
                popularity: 920,
            },
            {
                id: 4,
                title: 'Spider-Man: Across the Spider-Verse',
                original_title: 'Spider-Man: Across the Spider-Verse',
                overview: 'Miles Morales catapults across the Multiverse.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2023-06-01',
                vote_average: 8.7,
                vote_count: 3800,
                popularity: 870,
            },
            {
                id: 5,
                title: 'John Wick: Chapter 4',
                original_title: 'John Wick: Chapter 4',
                overview:
                    'John Wick uncovers a path to defeating The High Table.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2023-03-22',
                vote_average: 7.9,
                vote_count: 3200,
                popularity: 850,
            },
        ],
        popular: [
            {
                id: 6,
                title: 'Avatar: The Way of Water',
                original_title: 'Avatar: The Way of Water',
                overview: 'Jake Sully lives with his newfound family.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2022-12-15',
                vote_average: 7.6,
                vote_count: 8500,
                popularity: 980,
            },
            {
                id: 7,
                title: 'Top Gun: Maverick',
                original_title: 'Top Gun: Maverick',
                overview:
                    'After thirty years, Maverick is still pushing the envelope.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2022-05-24',
                vote_average: 8.3,
                vote_count: 7200,
                popularity: 960,
            },
            {
                id: 8,
                title: 'Barbie',
                original_title: 'Barbie',
                overview: 'Barbie and Ken are having the time of their lives.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2023-07-19',
                vote_average: 7.2,
                vote_count: 5500,
                popularity: 940,
            },
            {
                id: 9,
                title: 'Guardians of the Galaxy Vol. 3',
                original_title: 'Guardians of the Galaxy Vol. 3',
                overview: 'Still reeling from the loss of Gamora.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2023-05-03',
                vote_average: 8.1,
                vote_count: 4800,
                popularity: 890,
            },
            {
                id: 10,
                title: 'The Super Mario Bros. Movie',
                original_title: 'The Super Mario Bros. Movie',
                overview:
                    'Mario and Luigi are two brothers living in Brooklyn.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2023-04-05',
                vote_average: 7.4,
                vote_count: 6100,
                popularity: 910,
            },
        ],
        top_rated: [
            {
                id: 11,
                title: 'The Shawshank Redemption',
                original_title: 'The Shawshank Redemption',
                overview: 'Two imprisoned men bond over a number of years.',
                poster_path: null,
                backdrop_path: null,
                release_date: '1994-09-23',
                vote_average: 8.7,
                vote_count: 24000,
                popularity: 100,
            },
            {
                id: 12,
                title: 'The Godfather',
                original_title: 'The Godfather',
                overview: 'The aging patriarch of an organized crime dynasty.',
                poster_path: null,
                backdrop_path: null,
                release_date: '1972-03-14',
                vote_average: 8.7,
                vote_count: 18500,
                popularity: 95,
            },
            {
                id: 13,
                title: 'The Dark Knight',
                original_title: 'The Dark Knight',
                overview: 'Batman raises the stakes in his war on crime.',
                poster_path: null,
                backdrop_path: null,
                release_date: '2008-07-16',
                vote_average: 8.5,
                vote_count: 30000,
                popularity: 98,
            },
            {
                id: 14,
                title: 'Pulp Fiction',
                original_title: 'Pulp Fiction',
                overview:
                    'The lives of two mob hitmen, a boxer, and a pair of bandits.',
                poster_path: null,
                backdrop_path: null,
                release_date: '1994-10-14',
                vote_average: 8.5,
                vote_count: 26000,
                popularity: 97,
            },
            {
                id: 15,
                title: "Schindler's List",
                original_title: "Schindler's List",
                overview:
                    'The true story of how businessman Oskar Schindler saved over a thousand lives.',
                poster_path: null,
                backdrop_path: null,
                release_date: '1993-12-15',
                vote_average: 8.6,
                vote_count: 14500,
                popularity: 94,
            },
        ],
    };
    return fallbackMovies[type] || fallbackMovies.trending;
}
