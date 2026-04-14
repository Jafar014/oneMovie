import { useAppearance } from '@/hooks/use-appearance';
import { ChevronDown, Save, User, Sun, Moon } from 'lucide-react';
import { useEffect, useState,  } from 'react';

interface Genre {
    id: number;
    name: string;
}

export function HeroNavbar() {
    const [genres, setGenres] = useState<Genre[]>([]);
    const [selectedGenre, setSelectedGenre] = useState<string>('All');
    const [mediaType, setMediaType] = useState<'movie' | 'tv'>('movie');
    const { appearance, updateAppearance } = useAppearance();

    const [year, setYear] = useState<string>('All');
    const API_key = import.meta.env.VITE_TMDB_API_KEY;

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

    const [activeDropdown, setActiveDropdown] = useState<
        'genre' | 'year' | null
    >(null);

    useEffect(() => {
        async function fetchGenres() {
            try {
                const res = await fetch(
                    `https://api.themoviedb.org/3/genre/${mediaType}/list?api_key=${API_key}&language=en-US`,
                );
                const data = await res.json();
                setGenres(data.genres);
            } catch (err) {
                console.error('Error fetching genres:', err);
            }
        }
        fetchGenres();
    }, [mediaType]);

    return (
        <div className="absolute top-0 right-0 z-20">
            <div className="flex items-center justify-between px-4 py-4 md:px-8">
                {/* LIST MENU */}
                <div className="flex items-center gap-3 md:gap-6">
                    {/* Genre List */}
                    <div className="relative">
                        <button
                            onClick={() =>
                                setActiveDropdown(
                                    activeDropdown === 'genre' ? null : 'genre',
                                )
                            }
                            className="flex cursor-pointer items-center gap-1 rounded-full bg-white/0 px-3 py-1 text-sm text-white transition hover:bg-white/20"
                        >
                            Genres
                            <ChevronDown
                                className={`h-4 w-4 transition-transform duration-200 ${
                                    activeDropdown === 'genre'
                                        ? 'rotate-180'
                                        : ''
                                }`}
                            />
                        </button>
                        {activeDropdown === 'genre' && (
                            <div className="absolute left-1/2 mt-2 ml-6 w-72 -translate-x-1/2 rounded-xl bg-black/50 p-3 shadow-lg backdrop-blur-md md:w-96">
                                <div className="center-0 grid max-h-60 grid-cols-3 gap-3 overflow-y-auto md:grid-cols-3">
                                    {/* ALL GENRES */}
                                    <div
                                        onClick={() => {
                                            setSelectedGenre('All Genres');
                                            setActiveDropdown(null);
                                        }}
                                        className="cursor-pointer rounded px-2 py-1 text-sm text-white transition hover:bg-white/20"
                                    >
                                        All Genres
                                    </div>

                                    {genres.map((g) => (
                                        <div
                                            key={g.id}
                                            onClick={() => {
                                                setSelectedGenre(g.name);
                                                setActiveDropdown(null);
                                            }}
                                            className="cursor-pointer rounded px-2 py-1 text-sm text-white transition hover:bg-white/20"
                                        >
                                            {g.name}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Year List */}
                    <div className="relative">
                        <button
                            onClick={() =>
                                setActiveDropdown(
                                    activeDropdown === 'year' ? null : 'year',
                                )
                            }
                            className="flex cursor-pointer items-center gap-1 rounded-full bg-white/0 px-3 py-1 text-sm text-white transition hover:bg-white/20"
                        >
                            Year
                            <ChevronDown
                                className={`h-4 w-4 transition-transform duration-200 ${
                                    activeDropdown === 'year'
                                        ? 'rotate-180'
                                        : ''
                                }`}
                            />
                        </button>
                        {activeDropdown === 'year' && (
                            <div className="absolute left-1/2 mt-2 ml-6 w-72 -translate-x-1/2 rounded-xl bg-black/50 p-3 shadow-lg backdrop-blur-md md:w-96">
                                <div className="grid max-h-60 grid-cols-3 gap-2 overflow-y-auto md:grid-cols-4">
                                    {/* ALL YEARS */}
                                    <div
                                        onClick={() => {
                                            setYear('All Years');
                                            setActiveDropdown(null);
                                        }}
                                        className="cursor-pointer rounded px-2 py-1 text-sm text-white transition hover:bg-white/20"
                                    >
                                        All Years
                                    </div>

                                    {years.map((y) => (
                                        <div
                                            key={y}
                                            onClick={() => {
                                                setYear(year);
                                                setActiveDropdown(null);
                                            }}
                                            className="cursor-pointer rounded px-2 py-1 text-sm text-white transition hover:bg-white/20"
                                        >
                                            {y}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Theme Toggle */}
                    <button
                        onClick={() =>
                            updateAppearance(
                                appearance === 'dark' ? 'light' : 'dark',
                            )
                        }
                        className="flex cursor-pointer items-center gap-1 rounded-full bg-white/0 px-3 py-1 text-sm text-white transition hover:bg-white/20"
                    >
                        {appearance === 'dark' ? (
                            <>
                                <Sun className="h-4 w-4" />
                            </>
                        ) : (
                            <>
                                <Moon className="h-4 w-4" />
                            </>
                        )}
                    </button>

                    {/* Save Button */}
                    <button className="flex cursor-pointer items-center gap-1 rounded-full bg-white/0 px-3 py-1 text-sm text-white transition hover:bg-white/20">
                        <Save className="h-4 w-4" />
                    </button>

                    {/* Profile Button */}
                    <button className="flex cursor-pointer items-center gap-1 rounded-full bg-white/0 px-3 py-1 text-sm text-white transition hover:bg-white/20">
                        <User className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
