import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Genre {
    id: number;
    name: string;
}

interface FilterPanelProps {
    className?: string;
}

export function FilterPanel({ className }: FilterPanelProps) {
    const [search, setSearch] = useState('');
    const [year, setYear] = useState('all');
    const [genre, setGenre] = useState('all');
    const [sortBy, setSortBy] = useState('popularity.desc');
    const [genres, setGenres] = useState<Genre[]>([]);
    const [showFilters, setShowFilters] = useState(false);

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

    useEffect(() => {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        if (apiKey && apiKey !== 'your_tmdb_api_key_here') {
            fetch(
                `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}&language=en-US`,
            )
                .then((res) => res.json())
                .then((data) => setGenres(data.genres || []))
                .catch(() => setGenres(FALLBACK_GENRES));
        } else {
            setGenres(FALLBACK_GENRES);
        }
    }, []);

    const hasFilters =
        search ||
        year !== 'all' ||
        genre !== 'all' ||
        sortBy !== 'popularity.desc';

    const clearFilters = () => {
        setSearch('');
        setYear('all');
        setGenre('all');
        setSortBy('popularity.desc');
    };

    return (
        <section className={className}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm">
                    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                        <div className="relative flex-1">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search movies..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-10 w-full rounded-md border border-input bg-background pr-3 pl-10 text-sm outline-none focus:ring-2 focus:ring-ring"
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setShowFilters(!showFilters)}
                                className="flex h-10 items-center gap-2 rounded-md border border-border bg-transparent px-4 text-sm transition-colors hover:bg-accent"
                            >
                                <SlidersHorizontal className="h-4 w-4" />
                                <span className="hidden sm:inline">
                                    Filters
                                </span>
                                <ChevronDown
                                    className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`}
                                />
                            </button>

                            {hasFilters && (
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="flex h-10 items-center gap-1 rounded-md border border-border bg-transparent px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                                >
                                    <X className="h-4 w-4" />
                                    <span>Clear</span>
                                </button>
                            )}
                        </div>
                    </div>

                    {showFilters && (
                        <div className="flex flex-col gap-4 border-t border-border p-4 sm:flex-row">
                            <div className="flex-1">
                                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                                    Year
                                </label>
                                <select
                                    value={year}
                                    onChange={(e) => setYear(e.target.value)}
                                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="all">All Years</option>
                                    {years.map((y) => (
                                        <option key={y} value={y}>
                                            {y}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex-1">
                                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                                    Genre
                                </label>
                                <select
                                    value={genre}
                                    onChange={(e) => setGenre(e.target.value)}
                                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="all">All Genres</option>
                                    {genres.map((g) => (
                                        <option key={g.id} value={g.id}>
                                            {g.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex-1">
                                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                                    Sort By
                                </label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="popularity.desc">
                                        Popularity (High to Low)
                                    </option>
                                    <option value="popularity.asc">
                                        Popularity (Low to High)
                                    </option>
                                    <option value="vote_average.desc">
                                        Rating (High to Low)
                                    </option>
                                    <option value="vote_average.asc">
                                        Rating (Low to High)
                                    </option>
                                    <option value="release_date.desc">
                                        Release Date (Newest)
                                    </option>
                                    <option value="release_date.asc">
                                        Release Date (Oldest)
                                    </option>
                                    <option value="title.asc">
                                        Title (A-Z)
                                    </option>
                                    <option value="title.desc">
                                        Title (Z-A)
                                    </option>
                                </select>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

const FALLBACK_GENRES: Genre[] = [
    { id: 28, name: 'Action' },
    { id: 12, name: 'Adventure' },
    { id: 16, name: 'Animation' },
    { id: 35, name: 'Comedy' },
    { id: 80, name: 'Crime' },
    { id: 18, name: 'Drama' },
    { id: 14, name: 'Fantasy' },
    { id: 27, name: 'Horror' },
    { id: 878, name: 'Science Fiction' },
    { id: 53, name: 'Thriller' },
];
