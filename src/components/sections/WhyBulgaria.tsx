import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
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
        <div className="mx-auto grid max-w-5xl items-stretch gap-6 py-12 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {whyBulgariaReasons.map((reason) => (
            <div key={reason.title} className="group relative flex flex-col justify-start rounded-xl p-6 transition-all duration-300 hover:bg-secondary/50">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <reason.icon className="h-6 w-6" />
                </div>
                <h3 className="font-headline text-xl font-bold">{reason.title}</h3>
                <p className="mt-2 text-muted-foreground">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
