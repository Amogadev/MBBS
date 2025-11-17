'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { specializations, jobOpportunities } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Specializations() {
  return (
    <section id="specializations" className="w-full py-6 md:py-8 lg:py-10 bg-background">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Post-MBBS Pathways</h2>
            <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
                After completing your MBBS, a world of opportunities opens up. You can pursue further specialization or step into a variety of professional roles.
            </p>
        </div>

        <div className="mx-auto mt-6 max-w-4xl">
            <Tabs defaultValue="specializations" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-secondary text-secondary-foreground">
                    <TabsTrigger value="specializations">Specialization Options</TabsTrigger>
                    <TabsTrigger value="careers">Career Opportunities</TabsTrigger>
                </TabsList>
                <TabsContent value="specializations" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Postgraduate Specializations</CardTitle>
                            <CardDescription>
                                Focus on a specific area of medicine by pursuing postgraduate training.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                                {specializations.map((spec) => (
                                <div key={spec.name} className="flex flex-col items-center justify-center gap-2 rounded-lg border bg-card p-4 text-center shadow-sm transition-all hover:bg-accent/50 hover:shadow-md">
                                    <spec.icon className="h-8 w-8 text-primary" />
                                    <p className="font-semibold text-card-foreground">{spec.name}</p>
                                </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="careers" className="mt-6">
                   <div className="grid gap-6 md:grid-cols-2">
                        {jobOpportunities.map((job) => (
                            <Card key={job.title} className="flex flex-col">
                                <CardHeader>
                                    <div className="flex items-center gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full">
                                            <job.icon className="h-6 w-6 text-primary" />
                                        </div>
                                        <CardTitle className="font-headline text-xl">{job.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>{job.description}</CardDescription>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
      </div>
    </section>
  );
}
