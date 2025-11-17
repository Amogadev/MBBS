import { whyBulgariaReasons } from '@/lib/data';

export function WhyBulgaria() {
  return (
    <section id="why-bulgaria" className="w-full bg-secondary py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              Why Bulgaria?
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              An Unbeatable Destination for Medical Studies
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Bulgaria offers a unique combination of high-quality education,
              affordability, and a rich cultural experience, making it an ideal
              choice for aspiring doctors.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-10">
          {whyBulgariaReasons.map((reason) => (
            <div key={reason.title} className="flex items-start gap-6">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <reason.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-headline text-xl font-semibold">{reason.title}</h3>
                <p className="mt-1 text-muted-foreground">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
