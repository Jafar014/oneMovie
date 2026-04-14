import { HeroNavbar } from '@/components/hero';
import { FilterPanel } from '@/components/movie/filter-panel';

export default function MovieList() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <HeroNavbar />
            <main className="container mx-auto px-4 py-8">
                <h1 className="mb-6 text-2xl font-bold">Discover Movies</h1>
                <FilterPanel />
            </main>
        </div>
    );
}
