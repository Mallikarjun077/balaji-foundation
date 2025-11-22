import { useState, useCallback, useEffect } from "react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card } from "@/components/ui/card";
import {
  Users,
  Heart,
  GraduationCap,
  Sprout,
  Building2,
  Award,
  TrendingUp,
  Target,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { ScrollNavigation } from "@/components/ScrollNavigation";
import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";

// ⭐ Add your images here
import img1 from "../../../attached_assets/WhatsApp Image 2025-11-12 at 8.26.32 PM_1763017196322.jpeg";
import img2 from "../../../attached_assets/WhatsApp Image 2025-11-12 at 8.26.34 PM_1763017196321.jpeg";
import img3 from "../../../attached_assets/WhatsApp Image 2025-11-12 at 8.26.38 PM_1763017196330.jpeg";

export default function Impact() {
  const impactStats = [
    {
      icon: Users,
      title: "Lives Impacted",
      value: "50,000+",
      description: "People directly benefited from our programs",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: GraduationCap,
      title: "Students Educated",
      value: "15,000+",
      description: "Children and youth provided with quality education",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Heart,
      title: "Healthcare Services",
      value: "25,000+",
      description: "Free medical checkups and treatments provided",
      color: "from-red-500 to-red-600",
    },
    {
      icon: Award,
      title: "Skill Training",
      value: "8,000+",
      description: "Women and youth trained in vocational skills",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Building2,
      title: "Communities Served",
      value: "100+",
      description: "Villages and urban areas reached",
      color: "from-secondary/80 to-secondary",
    },
    {
      icon: Sprout,
      title: "Environmental Projects",
      value: "50+",
      description: "Tree plantation and conservation initiatives",
      color: "from-primary/70 to-primary",
    },
  ];

  const milestones = [
    {
      year: "2015",
      title: "Foundation Established",
      description:
        "Shree Balaji Foundation was founded with a vision to create positive social impact",
    },
    {
      year: "2015",
      title: "First Major Initiative",
      description:
        "Launched comprehensive healthcare program serving 1,000+ families",
    },
    {
      year: "2018",
      title: "Education Expansion",
      description:
        "Expanded to 50+ schools with education and skill development programs",
    },
    {
      year: "2023",
      title: "Milestone Achievement",
      description:
        "Reached 50,000+ beneficiaries across 100+ communities",
    },
  ];

  // ⭐ Carousel images
  const images = [img1, img2, img3];

  // ⭐ Embla carousel setup
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  return (
    <PageLayout>
      <PageHero
        title="Our Impact"
        subtitle="10 Years of Transformation"
        description="Since 2015, we've been transforming lives and building stronger communities through dedicated service and innovative programs."
        tagline="Making a Difference"
        showStats={true}
      />

      {/* ---------------- IMPACT STATS ---------------- */}
      <AnimatedSection background="white">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Impact By The Numbers
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            Our work speaks through the lives we've touched and the communities we've empowered.
            Here's a snapshot of our journey so far.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {impactStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className={`p-8 text-center hover-elevate opacity-0 animate-fade-in-up delay-${
                  (index + 2) * 100
                }`}
              >
                <div
                  className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}
                >
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <h3 className="text-lg font-semibold mb-2">{stat.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{stat.description}</p>
              </Card>
            );
          })}
        </div>
      </AnimatedSection>

      {/* ---------------- JOURNEY + CAROUSEL ---------------- */}
      <AnimatedSection background="gray" delay={100}>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Journey</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            From humble beginnings to significant impact, here are the milestones that define our story.
          </p>
        </div>

        {/* ---------------- IMAGE CAROUSEL ---------------- */}
        <div className="relative max-w-4xl mx-auto mb-12">
          <div className="overflow-hidden rounded-2xl shadow-2xl" ref={emblaRef}>
            <div className="flex">
              {images.map((image, index) => (
                <div key={index} className="flex-[0_0_100%]">
                  <div className="relative" style={{ paddingBottom: "56.25%" }}>
                    <img
                      src={image}
                      alt={`Slide ${index + 1}`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NAVIGATION BUTTONS */}
          <Button
              size="icon"
              variant="outline"
                data-testid="button-carousel-prev"
        aria-label="Previous slide"

              onClick={scrollPrev}
                      className="absolute h-12 w-12 ml-12 left-16 top-1/2 -translate-y-1/2 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md shadow-xl border-2 border-white/50 z-10"

            >
              <ChevronLeft className="w-6 h-6 " />
            </Button>

            {/* Next Button */}
            <Button
              size="icon"
              variant="outline"
              onClick={scrollNext}
                      className="absolute mr-18 h-12 w-12 right-9 top-1/2 -translate-y-1/2 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md shadow-xl border-2 border-white/50 z-10"

            >
              <ChevronRight className="w-6 h-6" />
            </Button>

          {/* DOTS */}
          <div className="flex justify-center gap-2 mt-4">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === selectedIndex
                    ? "bg-primary w-10"
                    : "bg-gray-300 dark:bg-gray-600 w-2.5"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ---------------- MILESTONE CARDS ---------------- */}
        <div className="grid md:grid-cols-2 gap-8">
          {milestones.map((milestone, index) => (
            <Card
              key={index}
              className={`p-8 hover-elevate opacity-0 animate-fade-in-up delay-${
                (index + 3) * 100
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary/80 to-secondary rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{milestone.year}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">{milestone.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-lg">
                    {milestone.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </AnimatedSection>

      {/* ---------------- FINAL SECTION ---------------- */}
      <AnimatedSection background="white" delay={200}>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 bg-gradient-to-br from-primary/70 to-primary text-white">
            <h3 className="text-3xl font-bold mb-4">Our Commitment</h3>
            <p className="text-white/90">
              As a registered organization under 12A, 80G, CSR-1 & Niti Aayog, we maintain the highest
              transparency and accountability.
            </p>
            <p className="mt-4 text-white/80">
              We have filed ITRs for the past 10 years with annual audit reports ensuring trust.
            </p>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-secondary/80 to-secondary text-white">
            <h3 className="text-3xl font-bold mb-4">Looking Ahead</h3>
            <p className="text-white/90">
              Our focus continues on Health, Education, Skill Development, Women Empowerment,
              Community & Social Development.
            </p>
            <p className="mt-4 text-white/80">
              CSR funds and donations help us continue impactful projects across India.
            </p>
          </Card>
        </div>
      </AnimatedSection>

      <ScrollNavigation />
    </PageLayout>
  );
}
