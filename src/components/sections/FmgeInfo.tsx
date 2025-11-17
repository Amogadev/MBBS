import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FileText, CheckCircle, AlertTriangle } from 'lucide-react';

export function FmgeInfo() {
  return (
    <section id="fmge" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Practicing in India After MBBS in Bulgaria</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              For Indian students wishing to practice medicine in India, understanding the Foreign Medical Graduate Examination (FMGE) is crucial.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-4xl items-start gap-8 py-12 md:grid-cols-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline"><FileText className="text-primary"/> What is FMGE?</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                First offered in 2002 by the National Board of Examination (NBE), the FMGE is a mandatory screening test for Indian citizens with medical degrees from foreign universities who wish to practice medicine in India. Passing this exam is a prerequisite for registering with any State Medical Council (SMC).
              </p>
            </CardContent>
          </Card>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline"><CheckCircle className="text-primary"/> Eligibility Criteria</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p>To be eligible to take the FMGE and subsequently practice in India, candidates must:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Register with a State Medical Council (SMC) after completing their medical degree.</li>
                <li>Pass the FMGE administered by the NBE to be eligible for SMC registration.</li>
                <li>Possess an Eligibility Certificate (EC) issued by the Medical Council of India (MCI) before enrolling in a foreign medical program.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
        <div className="mx-auto max-w-4xl">
            <Card className="bg-blue-50 dark:bg-primary/10 border-primary/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary font-headline"><AlertTriangle/> Important Note on Eligibility Certificate (EC)</CardTitle>
                </CardHeader>
                <CardContent className="text-primary/90 dark:text-foreground">
                <p>
                    The Eligibility Certificate (EC) is a critical document provided by the MCI. It is granted only if an applicant meets the criteria outlined in the Medical Council of India Regulation on Graduate Medical Education, 1997. Compliance with these regulations is mandatory. Failure to obtain this certificate <span className="font-bold">before</span> starting your foreign medical studies will render you ineligible for the FMGE.
                </p>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
