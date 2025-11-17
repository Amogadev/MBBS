import { whyBulgariaReasons } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

export function WhyBulgaria() {
  return (
    <section id="why-bulgaria" className="w-full bg-secondary">
      <div className="container grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col items-start justify-center text-left">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
            Why Bulgaria?
          </div>
          <h2 className="mt-4 font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            An Unbeatable Destination for Medical Studies
          </h2>
          <p className="mt-4 max-w-[900px] text-muted-foreground md:text-xl/relaxed">
            Bulgaria offers a unique combination of high-quality education,
            affordability, and a rich cultural experience, making it an ideal
            choice for aspiring doctors.
          </p>
        </div>

        <Card className="max-h-[500px] overflow-hidden">
          <CardContent className="p-0">
            <ScrollArea className="h-full max-h-[500px]">
              <div className="space-y-4 p-6">
                {whyBulgariaReasons.map((reason) => (
                  <div
                    key={reason.title}
                    className="flex items-start gap-4 rounded-lg p-4 transition-all hover:bg-background"
                  >
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <reason.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-headline text-lg font-semibold">
                        {reason.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
