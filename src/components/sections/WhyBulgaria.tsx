import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { whyBulgariaReasons } from '@/lib/data';

export function WhyBulgaria() {
  return (
    <section id="why-bulgaria" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">Why Bulgaria?</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">An Unbeatable Destination for Medical Studies</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Bulgaria offers a unique combination of high-quality education, affordability, and a rich cultural experience, making it an ideal choice for aspiring doctors.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
          {whyBulgariaReasons.map((reason) => (
            <Card key={reason.title} className="flex flex-col items-center text-center transition-all hover:shadow-lg hover:-translate-y-1">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <reason.icon className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <CardTitle className="font-headline text-lg">{reason.title}</CardTitle>
                <CardDescription className="mt-2 text-sm">{reason.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
