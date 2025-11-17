import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { universities } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function UniversityList() {
  return (
    <section id="universities" className="w-full bg-secondary py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Top Medical Universities in Bulgaria</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore globally recognized universities offering world-class MBBS programs.
            </p>
          </div>
        </div>
        <div className="mx-auto grid gap-8 py-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {universities.map((uni) => {
            const image = PlaceHolderImages.find((img) => img.id === uni.id);
            return (
              <Card key={uni.id} className="overflow-hidden rounded-xl shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="relative h-56 w-full">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 w-full p-4">
                    <h3 className="font-headline text-xl font-bold text-white">{uni.name}</h3>
                  </div>
                </div>
                <CardContent className="space-y-4 p-6">
                  <p className="text-muted-foreground">{uni.description}</p>
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <p className="text-sm text-muted-foreground">Annual Fee</p>
                      <p className="text-lg font-semibold text-primary">{uni.fee}</p>
                    </div>
                    <Button asChild>
                      <Link href="#">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
