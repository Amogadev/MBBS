import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronRight } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section className="w-full">
      <div className="container mx-auto">
        <div className="grid min-h-[70vh] grid-cols-1 items-center gap-12 py-12 md:grid-cols-2 md:py-24">
          <div className="relative h-full min-h-[400px] w-full overflow-hidden rounded-2xl shadow-2xl">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
          <div className="flex flex-col justify-center text-center md:text-left">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Your Dream of Becoming a Doctor Starts Here
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Discover affordable, high-quality medical education in Bulgaria. A
              globally recognized degree awaits you.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
              <Button size="lg" asChild>
                <Link href="#universities">
                  Explore Universities
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#eligibility">Check Eligibility</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
