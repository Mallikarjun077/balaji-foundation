// @ts-nocheck
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card } from "@/components/ui/card";
import { CircleDot, ArrowDown, CheckCircle } from "lucide-react";
import { ScrollNavigation } from "@/components/ScrollNavigation";

export default function FlowchartPage() {
  const steps = [
    {
      number: 1,
      title: "Donor Decides to Allocate Funds",
      description:
        "Company/Donor expresses interest in supporting Shree Balaji Foundation for community development.",
    },
    {
      number: 2,
      title: "Information Collection",
      description:
        "Foundation collects detailed information about patients, students, and the local community.",
    },
    {
      number: 3,
      title: "Needs Assessment",
      description:
        "Foundation evaluates collected data to identify the most critical needs.",
    },
    {
      number: 4,
      title: "Allocation Decision",
      description:
        "Foundation determines how funds will be allocated to various activities.",
    },
    {
      number: 5,
      title: "Funding Transfer",
      description:
        "Company/Donor transfers funds to Shree Balaji Foundation’s official bank account.",
    },
    {
      number: 6,
      title: "Project Execution",
      description:
        "Foundation executes healthcare, education, and community support activities.",
    },
    {
      number: 7,
      title: "Documentation",
      description:
        "Bills, receipts, attendance lists, photographs, and all proof documents are recorded.",
    },
    {
      number: 8,
      title: "Reporting",
      description:
        "Foundation prepares a detailed fund utilization & outcome report.",
    },
    {
      number: 9,
      title: "Submission to Donor",
      description:
        "Complete report with all documents is submitted to the funding company.",
    },
    {
      number: 10,
      title: "Evaluation",
      description:
        "Company/Donor reviews the reports and ensures transparency.",
    },
    {
      number: 11,
      title: "Feedback Loop",
      description:
        "Foundation & Donor discuss improvements and impact for future collaborations.",
    },
    {
      number: 12,
      title: "End – Future Collaboration",
      description:
        "Process concludes with stronger partnership for upcoming initiatives.",
    },
  ];

  return (
    <PageLayout>
      <PageHero
        title="Fund Utilization Flowchart"
        subtitle="Transparent Process, Real Impact"
        tagline="How It Works"
        description="A step-by-step flow illustrating how Shree Balaji Foundation manages and utilizes donor funds with integrity, accountability, and complete transparency."
      />

      <AnimatedSection background="white">
        <div className="max-w-4xl mx-auto">

          {/* START Badge */}
          <div className="flex justify-center mb-10">
            <div className="bg-primary text-white px-6 py-3 rounded-full shadow-lg text-lg font-semibold">
              START
            </div>
          </div>

          {/* Steps List */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={step.number}>
                {/* Arrow except first */}
                {index !== 0 && (
                  <div className="flex justify-center mb-6">
                    <ArrowDown className="w-8 h-8 text-primary animate-bounce" />
                  </div>
                )}

                {/* Step Card */}
                <Card className="p-6 border-2 hover-elevate">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-primary rounded-xl">
                      <CircleDot className="text-white w-6 h-6" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold mb-1">
                        Step {step.number} — {step.title}
                      </h3>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}

            {/* END Badge */}
            <div className="flex justify-center mt-10">
              <div className="bg-green-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 text-lg font-semibold">
                <CheckCircle className="w-6 h-6" />
                END
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <ScrollNavigation />
    </PageLayout>
  );
}
