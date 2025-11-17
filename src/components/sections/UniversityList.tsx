import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { universities } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function UniversityList() {
  return (
    <section id="universities" className="w-full bg-secondary py-2 md:py-2 lg:py-2">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center pt-6 md:pt-8 lg:pt-10">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Top Medical Universities in Bulgaria</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore globally recognized universities offering world-class MBBS programs.
            </p>
          </div>
        </div>
        <div className="mx-auto grid gap-8 py-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {universities.map((uni) => {
            const image = PlaceHolderImages.find((img) => img.id === uni.id);
            let imageUrl = image?.imageUrl;
            if (uni.id === 'plovdiv-medical-university') {
              imageUrl = '/mbbs%20p.png';
            } else if (uni.id === 'sofia-medical-university') {
              imageUrl = '/mbss%202.png';
            } else if (uni.id === 'varna-medical-university') {
              imageUrl = '/mbss%203.png';
            } else if (uni.id === 'pleven-medical-university') {
              imageUrl = '/mbss%204.png';
            } else if (uni.id === 'trakia-university') {
              imageUrl = '/mbbs%205.png';
            }
            
            return (
              <Card key={uni.id} className="group flex flex-col overflow-hidden rounded-2xl shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="relative h-56 w-full">
                  {imageUrl && (
                    <Image
                      src={imageUrl}
                      alt={image?.description || uni.name}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={image?.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 p-6">
                      <h3 className="font-headline text-2xl font-bold text-white">{uni.name}</h3>
                  </div>
                </div>
                <CardContent className="flex flex-1 flex-col justify-between p-6">
                  <p className="text-muted-foreground">{uni.description}</p>
                  <div className="flex items-end justify-between pt-6">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Annual Fee</p>
                      <p className="text-2xl font-bold text-primary">{uni.fee}</p>
                    </div>
                    <Button variant="outline" asChild>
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
