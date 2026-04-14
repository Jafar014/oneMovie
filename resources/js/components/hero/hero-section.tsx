import { cn } from '@/lib/utils';
import { HeroImage } from './hero-image';
import { HeroNavbar } from './hero-navbar';
import { HeroOverlay } from './hero-overlay';
import { HeroSearch } from './hero-search';

interface HeroSectionProps {
    className?: string;
    overlayOpacity?: number;
    fallbackImage?: string;
    onSearch?: (query: string) => void;
    title?: string;
    subtitle?: string;
}

export function HeroSection({
    className,
    overlayOpacity = 50,
    fallbackImage,
    onSearch,
    title = 'Welcome to OneMovie',
    subtitle = 'Discover and explore thousands of movies',
}: HeroSectionProps) {
    return (
        <section
            className={cn(
                'relative h-[75vh] max-h-[900px] min-h-[500px] w-full overflow-hidden',
                className,
            )}
        >
            <HeroNavbar />

            <HeroImage
                fallbackImage={fallbackImage}
                className="absolute inset-0"
            />

            <HeroOverlay opacity={overlayOpacity} />

            <div className="relative z-10 flex h-full animate-slide-in flex-col items-center justify-center px-4">
                <div className="mb-8 text-center">
                    <h1 className="mb-4 text-4xl font-bold text-white drop-shadow-lg md:text-5xl lg:text-6xl">
                        {title}
                    </h1>
                    <p className="animation-delay-400 mx-auto max-w-xl text-lg text-gray-200 drop-shadow-md md:text-xl">
                        {subtitle}
                    </p>
                </div>

                <HeroSearch
                    onSearch={onSearch}
                    placeholder="Search for movies..."
                />
            </div>
        </section>
    );
}
