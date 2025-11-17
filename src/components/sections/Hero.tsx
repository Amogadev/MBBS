import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section className="relative h-[60vh] min-h-[500px] w-full text-white md:h-[80vh]">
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
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
        <div className="container px-4 md:px-6">
          <h1 className="mb-4 font-headline text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Your Dream of Becoming a Doctor Starts Here
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-gray-200 md:text-xl">
            Discover affordable, high-quality medical education in Bulgaria. A globally recognized degree awaits you.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" asChild>
              <Link href="#universities">Explore Universities</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-primary" asChild>
              <Link href="#eligibility">Check Eligibility</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
