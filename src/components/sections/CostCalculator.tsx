'use client';

import { useState, useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { getCostEstimation } from '@/app/actions';
import type { CostEstimationOutput } from '@/ai/flows/cost-estimation-tool';
import { Loader2, Wand2 } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

const formSchema = z.object({
  tuitionFees: z.coerce.number().min(3000).max(10000),
  accommodationCosts: z.coerce.number().min(1000).max(5000),
  livingCosts: z.coerce.number().min(2000).max(8000),
  duration: z.coerce.number().min(1).max(10).default(6),
});

export function CostCalculator() {
  const [result, setResult] = useState<CostEstimationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tuitionFees: 7500,
      accommodationCosts: 2500,
      livingCosts: 4000,
      duration: 6,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      setResult(null);
      setError(null);
      try {
        const estimation = await getCostEstimation(values);
        setResult(estimation);
      } catch (e) {
        setError('Failed to generate estimation. Please try again.');
        console.error(e);
      }
    });
  }

  return (
    <section id="cost-calculator" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">
                <Wand2 className="inline-block w-4 h-4 mr-1" />
                AI Powered
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl mt-2">Cost of Living Calculator</h2>
            <p className="mt-4 text-muted-foreground md:text-xl">
            Estimate your total expenses for studying MBBS in Bulgaria. Adjust the sliders to match your budget and lifestyle for a personalized cost breakdown.
            </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-8 lg:grid-cols-2 lg:gap-12">
            <Card>
                <CardHeader>
                    <CardTitle>Estimate Your Expenses</CardTitle>
                    <CardDescription>All amounts are in EUR per year.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField control={form.control} name="tuitionFees" render={({ field }) => (
                            <FormItem>
                                <div className="flex justify-between">
                                    <FormLabel>Annual Tuition Fees</FormLabel>
                                    <span className="font-semibold">€{field.value.toLocaleString()}</span>
                                </div>
                                <FormControl>
                                    <Slider min={3000} max={10000} step={100} value={[field.value]} onValueChange={(vals) => field.onChange(vals[0])} />
                                </FormControl>
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="accommodationCosts" render={({ field }) => (
                            <FormItem>
                                <div className="flex justify-between">
                                    <FormLabel>Annual Accommodation Costs</FormLabel>
                                    <span className="font-semibold">€{field.value.toLocaleString()}</span>
                                </div>
                                <FormControl>
                                    <Slider min={1000} max={5000} step={50} value={[field.value]} onValueChange={(vals) => field.onChange(vals[0])} />
                                </FormControl>
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="livingCosts" render={({ field }) => (
                            <FormItem>
                                <div className="flex justify-between">
                                    <FormLabel>Annual Living Costs</FormLabel>
                                    <span className="font-semibold">€{field.value.toLocaleString()}</span>
                                </div>
                                <FormControl>
                                    <Slider min={2000} max={8000} step={100} value={[field.value]} onValueChange={(vals) => field.onChange(vals[0])} />
                                </FormControl>
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="duration" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Program Duration (Years)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <Button type="submit" className="w-full" disabled={isPending}>
                            {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Calculating...</> : 'Calculate Total Cost'}
                        </Button>
                    </form>
                    </Form>
                </CardContent>
            </Card>
            <div className="flex items-center justify-center">
            {isPending && (
                <Card className="w-full">
                    <CardHeader>
                        <CardTitle>Generating Your Estimate...</CardTitle>
                        <CardDescription>Our AI is crunching the numbers.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <Skeleton className="h-10 w-3/4" />
                       <Skeleton className="h-24 w-full" />
                    </CardContent>
                </Card>
            )}
            {error && !isPending && <div className="text-destructive p-4 bg-destructive/10 rounded-md">{error}</div>}
            {result && !isPending && (
                <Card className="w-full bg-primary text-primary-foreground animate-in fade-in-50">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Estimated Total Cost</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold mb-4">€{result.totalCost.toLocaleString()}</p>
                        <CardDescription className="text-primary-foreground/80">{result.details}</CardDescription>
                    </CardContent>
                </Card>
            )}
            </div>
        </div>
      </div>
    </section>
  );
}
