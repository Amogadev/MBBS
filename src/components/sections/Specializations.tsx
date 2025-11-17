import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { specializations, jobOpportunities } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

export function Specializations() {
  return (
    <section id="specializations" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="space-y-2">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Post-MBBS Pathways</h2>
              <p className="text-muted-foreground md:text-xl/relaxed">
                After completing your MBBS, a world of opportunities opens up. You can pursue further specialization or step into a variety of professional roles.
              </p>
            </div>
            <div className="mt-8">
              <h3 className="font-headline text-2xl font-semibold">Specialization Options</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {specializations.map((spec) => (
                  <Badge key={spec.name} variant="secondary" className="text-base px-4 py-2">
                    {spec.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="font-headline text-2xl font-semibold">Career Opportunities</h3>
            <div className="grid gap-4">
              {jobOpportunities.map((job) => (
                <Card key={job.title} className="group transition-all hover:bg-secondary hover:shadow-md">
                  <CardHeader className="flex flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <job.icon className="h-8 w-8 text-primary" />
                      <div>
                        <CardTitle className="font-headline text-xl">{job.title}</CardTitle>
                        <CardDescription>{job.description}</CardDescription>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
