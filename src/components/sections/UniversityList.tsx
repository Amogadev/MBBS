import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { universities } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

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
              <Card key={uni.id} className="group flex flex-col overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <CardHeader className="relative p-0">
                  {image && (
                    <div className="relative h-56 w-full overflow-hidden">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={image.imageHint}
                      />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    </div>
                  )}
                   <div className="absolute bottom-0 p-6">
                      <CardTitle className="font-headline text-2xl text-white">{uni.name}</CardTitle>
                   </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between p-6">
                  <CardDescription className="mb-4 text-base">{uni.description}</CardDescription>
                  <div className="mt-auto flex items-center justify-between border-t pt-4">
                    <p className="text-lg font-semibold text-primary">{uni.fee}</p>
                    <Button asChild variant="link">
                        <Link href="#">Learn More</Link>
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
