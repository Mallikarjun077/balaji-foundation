import { useState, useCallback, useEffect } from 'react';
import { PageLayout } from '@/components/PageLayout';
import { PageHero } from '@/components/PageHero';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Users, Target, Award, Shield, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';
import aboutImage from '@assets/download_1762698540874.png';
import { ScrollNavigation } from '@/components/ScrollNavigation';
import useEmblaCarousel from 'embla-carousel-react';
import image1 from '../../../attached_assets/Edu/Hero1.jpg';
import image2 from '../../../attached_assets/Edu/Hero2.jpg';
import image3 from '../../../attached_assets/Edu/Hero3.jpg';
import image4 from '../../../attached_assets/Edu/Hero4.jpg';
import image5 from '../../../attached_assets/Edu/Hero5.jpg';


export default function AboutUs() {
  const values = [
    { icon: Heart, title: 'Compassion', description: 'We lead with empathy and care for those we serve' },
    { icon: Shield, title: 'Integrity', description: 'Transparency and accountability in all our actions' },
    { icon: Users, title: 'Community', description: 'Building strong, sustainable communities together' },
    { icon: Target, title: 'Impact', description: 'Focused on creating measurable, lasting change' },
    { icon: Award, title: 'Excellence', description: 'Committed to the highest standards of service' },
    { icon: TrendingUp, title: 'Growth', description: 'Continuously evolving to serve better' },
  ];

  // -------- CAROUSEL IMAGES ----------
 const images = [image1, image2, image3, image4, image5];


  // -------- EMBLA CAROUSEL ----------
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

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  return (
    <PageLayout>
      <PageHero
        title="About Shree Balaji Foundation"
        subtitle="Making a Difference Since 2015"
        description="Committed to creating positive impact through education, healthcare, women empowerment, and community development programs across India."
        tagline="Our Story"
        primaryCta={{ label: 'View Our Programs', href: '/programs' }}
        secondaryCta={{ label: 'Contact Us', href: '/contact' }}
      />

      {/* --------- OUR JOURNEY --------- */}
      <AnimatedSection background="white">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Our Journey</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            Established in 2015, Shree Balaji Foundation has been at the forefront of social change,
            transforming lives through dedicated service and innovative programs.
          </p>
        </div>

        <Card className="overflow-hidden shadow-xl">
          <img
            src={aboutImage}
            alt="Shree Balaji Foundation Description"
            className="w-full h-auto"
          />
        </Card>

        {/* Who We Are */}
        <div className="mt-16">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Who We Are
          </h3>

          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-4xl mx-auto text-center mb-4">
            Shree Balaji Foundation is a registered non-profit organization committed to making a meaningful 
            impact in the areas of Health, Education, Skill Development, Women Empowerment, Community Development, 
            and Social Development.
          </p>

          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-4xl mx-auto text-center">
            Registered under 12A and 80G of the Income Tax Act, along with CSR-1 & Niti Aayog, ensuring 
            transparency and accountability through annual audits and ITR filings for the past 10 years.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection background="gray" delay={100}>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Our Values</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            The principles that guide our work and define our commitment to the communities we serve.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto mb-12">
          <div className="overflow-hidden rounded-2xl shadow-2xl" ref={emblaRef}>
            <div className="flex">
              {images.map((image, index) => (
                <div key={index} className="flex-[0_0_100%]">
                  <div className="relative" style={{ paddingBottom: '56.25%' }}>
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

          {/* NAV BUTTONS */}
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
                    ? 'bg-primary w-10'
                    : 'bg-gray-300 dark:bg-gray-600 w-2.5'
                }`}
              />
            ))}
          </div>
        </div>

        {/* VALUES GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card
                key={value.title}
                className={`p-6 border-2 animate-fade-in-up delay-${(index + 2) * 100}`}
              >
                <div className="w-14 h-14 mb-4 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
              </Card>
            );
          })}
        </div>
      </AnimatedSection>

      {/* --------- MISSION & VISION --------- */}
      <AnimatedSection background="white" delay={200}>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-white/90 text-lg leading-relaxed">
              To make a positive impact through Health, Education, Skill Development, Women Empowerment,
              and Community Development — creating opportunities for people to build better futures.
            </p>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-secondary to-secondary/80 text-gray-900 dark:text-white">
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-lg leading-relaxed">
              To build a society where everyone has access to quality healthcare, education, and opportunities
              that lead to sustainable growth and empowerment.
            </p>
          </Card>
        </div>

        <Card className="mt-8 p-8 bg-gray-50 dark:bg-gray-800">
          <h2 className="text-3xl font-bold mb-4">Support Our Work</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            Your CSR funds and donations directly contribute to transformative community projects.
            Together, we can uplift lives and create lasting social impact.
          </p>
        </Card>
      </AnimatedSection>

      <ScrollNavigation />
    </PageLayout>
  );
}
