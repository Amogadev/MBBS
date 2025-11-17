'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { FileText, CheckCircle, AlertTriangle } from 'lucide-react';

export function FmgeInfo() {
  return (
    <section id="fmge" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              Practicing in India After MBBS in Bulgaria
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              For Indian students wishing to practice medicine in India,
              understanding the Foreign Medical Graduate Examination (FMGE) is
              crucial.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-4xl space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <FileText className="h-8 w-8 text-primary" />
                <span className="font-headline text-2xl">What is FMGE?</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base text-muted-foreground">
                First offered in 2002 by the National Board of Examination
                (NBE), the FMGE is a mandatory screening test for Indian
                citizens with medical degrees from foreign universities who wish
                to practice medicine in India. Passing this exam is a
                prerequisite for registering with any State Medical Council
                (SMC).
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-primary" />
                <span className="font-headline text-2xl">
                  Eligibility Criteria
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-base text-muted-foreground">
                To be eligible to take the FMGE and subsequently practice in
                India, candidates must:
              </p>
              <ul className="list-disc space-y-3 pl-5 text-muted-foreground">
                <li>
                  Register with a State Medical Council (SMC) after completing
                  their medical degree.
                </li>
                <li>
                  Pass the FMGE administered by the NBE to be eligible for SMC
                  registration.
                </li>
                <li>
                  Possess an Eligibility Certificate (EC) issued by the Medical
                  Council of India (MCI) before enrolling in a foreign medical
                  program.
                </li>
              </ul>
            </CardContent>
          </Card>
          <Card className="border-accent bg-accent/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-accent-foreground">
                <AlertTriangle className="h-8 w-8" />
                <span className="font-headline text-2xl">
                  Important Note on Eligibility Certificate (EC)
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base text-accent-foreground/90">
                The Eligibility Certificate (EC) is a critical document
                provided by the MCI. It is granted only if an applicant meets
                the criteria outlined in the Medical Council of India
                Regulation on Graduate Medical Education, 1997. Compliance with
                these regulations is mandatory. Failure to obtain this
                certificate{' '}
                <span className="font-bold">before</span> starting your
                foreign medical studies will render you ineligible for the FMGE.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
