'use client';

import { useState } from 'react';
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
import { Check, X, Award, Medal } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  schoolCompleted: z.boolean().refine(val => val === true, { message: 'Must be completed.' }),
  subjects: z.object({
    biology: z.boolean(),
    chemistry: z.boolean(),
  }).refine(val => val.biology && val.chemistry, { message: 'Biology and Chemistry are required.' }),
  averageScore: z.coerce.number().min(62, { message: 'Score must be at least 62%.' }).max(100),
  englishProficiency: z.enum(['native', 'certificate', 'test']),
});

type EligibilityResult = {
  eligible: boolean;
  reasons: string[];
};

export function Eligibility() {
  const [result, setResult] = useState<EligibilityResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      schoolCompleted: false,
      subjects: { biology: false, chemistry: false },
      averageScore: 62,
      englishProficiency: 'certificate',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const reasons: string[] = [];
    
    if (values.schoolCompleted !== true) {
      reasons.push('Secondary/high school education must be completed.');
    }
    if (!values.subjects.biology || !values.subjects.chemistry) {
      reasons.push('Must have studied Biology and Chemistry.');
    }
    if (values.averageScore < 62) {
      reasons.push('Average score in Biology & Chemistry must be at least 62%.');
    }

    const eligible = reasons.length === 0;

    setResult({ eligible, reasons });
  }

  return (
    <section id="eligibility" className="w-full py-2 md:py-2 lg:py-2 bg-background">
      <div className="container grid gap-6 px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Check Your Eligibility</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Use our interactive tool to see if you meet the criteria for Bulgarian medical universities. Fill out the form to get an instant assessment.
            </p>
          </div>
          <div className="w-full max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Eligibility Checker</CardTitle>
                <CardDescription>All fields are required for an accurate check.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField control={form.control} name="schoolCompleted" render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>I have completed my high/secondary school education (12 years).</FormLabel>
                        </div>
                      </FormItem>
                    )} />

                    <FormItem>
                      <FormLabel>I have studied and passed:</FormLabel>
                      <div className="flex items-center justify-center gap-8 pt-2">
                        <FormField control={form.control} name="subjects.biology" render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                            <FormLabel>Biology</FormLabel>
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="subjects.chemistry" render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                            <FormLabel>Chemistry</FormLabel>
                          </FormItem>
                        )} />
                      </div>
                      <FormMessage>{form.formState.errors.subjects && "Both Biology and Chemistry are required."}</FormMessage>
                    </FormItem>

                    <FormField control={form.control} name="averageScore" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Average score in Biology & Chemistry (%)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 75" {...field} className="text-center" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    
                    <FormField control={form.control} name="englishProficiency" render={({ field }) => (
                      <FormItem>
                        <FormLabel>English Proficiency</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your proficiency" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="native">I am a native English speaker</SelectItem>
                            <SelectItem value="certificate">I have an English proficiency certificate</SelectItem>
                            <SelectItem value="test">I will take a diagnostic test at the university</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <Button type="submit" size="lg" className="w-full">Check Now</Button>
                  </form>
                </Form>

                {result !== null && (
                  <div className={`mt-6 rounded-lg p-4 text-left ${result.eligible ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
                    <div className="flex items-center">
                      {result.eligible ? <Check className="h-6 w-6 text-green-700" /> : <X className="h-6 w-6 text-red-700" />}
                      <h3 className={`ml-2 font-headline text-lg ${result.eligible ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}`}>
                        {result.eligible ? 'Congratulations! You are likely eligible.' : 'You may not be eligible.'}
                      </h3>
                    </div>
                    {result.reasons.length > 0 && (
                      <ul className="mt-2 list-disc pl-5 text-red-700 dark:text-red-400">
                        {result.reasons.map((reason, i) => <li key={i}>{reason}</li>)}
                      </ul>
                    )}
                    {!result.eligible && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">This is a preliminary check. Final eligibility is determined by the university.</p>}
                     {result.eligible && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">This is a preliminary check. Final eligibility is determined by the university.</p>}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
           <Card className="bg-secondary">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">General Eligibility Criteria</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 list-disc list-inside text-muted-foreground">
                <li>Completed 12 years of high/secondary school education.</li>
                <li>Achieved an average score of at least 62% in Biology and Chemistry.</li>
                <li>For UK background: Studied Biology and Chemistry, with at least one at A2 level.</li>
                <li>Demonstrate English proficiency (at least B1 level) if not a native speaker.</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Scholarship Opportunities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold flex items-center"><Award className="mr-2 h-5 w-5 text-primary"/> Plovdiv Medical University Rector's Award</h4>
                <ul className="mt-2 space-y-1 list-disc list-inside text-muted-foreground">
                  <li>Completed all exams required by the curriculum.</li>
                  <li>Average score from the prior academic year must be at least 5.50 (out of 6.00).</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold flex items-center"><Medal className="mr-2 h-5 w-5 text-primary"/> Medical University of Varna Special Achievement</h4>
                 <ul className="mt-2 space-y-1 list-disc list-inside text-muted-foreground">
                  <li>Cumulative GPA of at least "Good 4" (out of 6) from the preceding semester.</li>
                  <li>Must submit a GPA certificate from the Faculty Office.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
