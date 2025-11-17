import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { whyBulgariaReasons } from '@/lib/data';

export function WhyBulgaria() {
  return (
    <section id="why-bulgaria" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Why Bulgaria?</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">An Unbeatable Destination for Medical Studies</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Bulgaria offers a unique combination of high-quality education, affordability, and a rich cultural experience, making it an ideal choice for aspiring doctors.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4">
          {whyBulgariaReasons.map((reason) => (
            <Card key={reason.title} className="h-full transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardHeader className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                  <reason.icon className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-xl">{reason.title}</CardTitle>
                <CardDescription>{reason.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
