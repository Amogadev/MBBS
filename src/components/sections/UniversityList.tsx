import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { universities } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
              <Card key={uni.id} className="overflow-hidden shadow-lg transition-shadow duration-300 hover:shadow-2xl">
                <CardHeader className="p-0">
                  {image && (
                    <div className="relative h-56 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="mb-2 font-headline text-2xl">{uni.name}</CardTitle>
                  <CardDescription className="mb-4 text-base">{uni.description}</CardDescription>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-primary">Annual Fee:</span>
                    <span className="text-lg font-bold text-accent">{uni.fee}</span>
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
