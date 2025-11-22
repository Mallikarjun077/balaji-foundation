import { useRoute } from "wouter";
import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";

import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import {
  GraduationCap,
  Heart,
  Palette,
  Building2,
  Sprout,
  Briefcase,
  Users,
  HandHeart,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { ScrollNavigation } from "@/components/ScrollNavigation";

// IMAGES
import eduImage from "../../../attached_assets/Edu/Edu1.jpg";
import eduImage1 from "../../../attached_assets/Edu/Edu2.jpg";
// import eduImage2 from "../../../attached_assets/Edu/Edu.3.jpg";


import healthImage from "../../../attached_assets/Edu/Health.jpg";
import healthImage1 from "../../../attached_assets/Edu/Health1.jpg";
import healthImage2 from "../../../attached_assets/Edu/Health2.jpg";
import healthImage3 from "../../../attached_assets/Edu/Health3.jpg";
import healthImage4 from "../../../attached_assets/Edu/Health4.jpg";
import healthImage5 from "../../../attached_assets/Edu/Health5.jpg";
import healthImage6 from "../../../attached_assets/Edu/Health6.jpg";

import womenImage from "../../../attached_assets/Edu/Women1.jpg";
import womenImage1 from "../../../attached_assets/Edu/Women2.jpg";
import womenImage2 from "../../../attached_assets/Edu/Women3.jpg";
import womenImage3 from "../../../attached_assets/Edu/Women4.jpg";
import womenImage4 from "../../../attached_assets/Edu/Women5.jpg";
import womenImage5 from "../../../attached_assets/Edu/Women6.jpg";
import womenImage6 from "../../../attached_assets/Edu/Women7.jpg";
import womenImage7 from "../../../attached_assets/Edu/Women8.jpg";
import womenImage8 from "../../../attached_assets/Edu/Women9.jpg";




import communityImage from "../../../attached_assets/Edu/Comu2.jpg";
import communityImage1 from "../../../attached_assets/Edu/Comu3.jpg";
import communityImage2 from "../../../attached_assets/Edu/Comu4.jpg";
import communityImage3 from "../../../attached_assets/Edu/Comu5.jpg";
import communityImage4 from "../../../attached_assets/Edu/Comu6.jpg";


import artImage from "../../../attached_assets/Edu/art1.jpg";
import artImage1 from "../../../attached_assets/Edu/art2.jpg";
import artImage2 from "../../../attached_assets/Edu/art3.jpg";
import artImage3 from "../../../attached_assets/Edu/art4.jpg";
import artImage4 from "../../../attached_assets/Edu/art5.jpg";


import skillImage1 from "../../../attached_assets/Edu/Skill.jpg";

import socialImage1 from "../../../attached_assets/Edu/Social1.jpg";
import socialImage2 from "../../../attached_assets/Edu/Social2.jpg";
import socialImage3 from "../../../attached_assets/Edu/Social3.jpg";
import socialImage4 from "../../../attached_assets/Edu/Social4.jpg";



// import communityImage from "../../../attached_assets/WhatsApp Image 2025-11-12 at 8.26.32 PM_1763017196322.jpeg";
// import artImage from "../../../attached_assets/WhatsApp Image 2025-11-12 at 8.26.32 PM_1763017196322.jpeg";

// ⭐ Sector Data — includes IMAGES array
const sectorData = {
  education: {
    title: "Education",
    icon: GraduationCap,
    description:
      "Providing quality education and learning opportunities for underprivileged children across communities.",
    color: "from-primary to-primary/80",
    images: [eduImage, eduImage1],
    details: [
      "Free education programs for underprivileged children",
      "Scholarship programs for deserving students",
      "Digital learning initiatives",
      "Library and resource centers",
      "Teacher training and capacity building",
      "Career guidance and counseling",
    ],
  },

  "women-empowerment": {
    title: "Women Empowerment",
    icon: Heart,
    description:
      "Empowering women through skill development, education, and economic opportunities.",
    color: "from-pink-500 to-pink-600",
    images: [womenImage, womenImage1, womenImage2,womenImage3,womenImage4,womenImage5,womenImage6,womenImage7,womenImage8],
    details: [
      "Vocational training programs",
      "Financial literacy workshops",
      "Self-help group formation",
      "Entrepreneurship development",
      "Leadership training",
      "Women's health awareness campaigns",
    ],
  },

  "art-and-culture": {
    title: "Art and Culture",
    icon: Palette,
    description:
      "Preserving and promoting traditional art forms and cultural heritage.",
    color: "from-purple-500 to-purple-600",
    images: [artImage, artImage1, artImage2, artImage3, artImage4],
    details: [
      "Cultural festivals and events",
      "Traditional art workshops",
      "Heritage preservation initiatives",
      "Support for local artisans",
      "Cultural exchange programs",
      "Documentation of cultural practices",
    ],
  },

  health: {
    title: "Health",
    icon: HandHeart,
    description:
      "Providing accessible healthcare services and promoting wellness in underserved communities.",
    color: "from-red-500 to-red-600",
    images: [healthImage, healthImage1,healthImage2,healthImage3,healthImage4,healthImage5,healthImage6],
    details: [
      "Free medical camps and health check-ups",
      "Mobile healthcare units",
      "Medicine distribution programs",
      "Health awareness campaigns",
      "Preventive healthcare initiatives",
      "Maternal and child health programs",
    ],
  },

  "community-development": {
    title: "Community Development",
    icon: Building2,
    description:
      "Building sustainable and resilient communities through comprehensive development programs.",
    color: "from-primary/70 to-primary",
    images: [communityImage, communityImage1,communityImage2,communityImage3,communityImage4],
    details: [
      "Infrastructure development",
      "Clean water initiatives",
      "Sanitation programs",
      "Community centers",
      "Youth engagement programs",
      "Sports and recreation facilities",
    ],
  },

  "environment-conservation": {
    title: "Environment Conservation",
    icon: Sprout,
    description:
      "Promoting environmental sustainability and conservation through awareness and action.",
    color: "from-green-500 to-green-600",
    images: [],
    details: [
      "Tree plantation drives",
      "Waste management programs",
      "Environmental awareness campaigns",
      "Conservation of natural resources",
      "Renewable energy promotion",
      "Climate change adaptation initiatives",
    ],
  },

  "skill-development": {
    title: "Skill Development",
    icon: Briefcase,
    description:
      "Equipping individuals with market-relevant skills for better employment opportunities.",
    color: "from-secondary/80 to-secondary",
    images: [skillImage1],
    details: [
      "Technical and vocational training",
      "Computer and IT skills",
      "Employability enhancement programs",
      "Industry partnerships for placements",
      "Certification courses",
      "Entrepreneurship training",
    ],
  },

  "social-welfare": {
    title: "Social Welfare",
    icon: Users,
    description:
      "Comprehensive welfare programs addressing various social needs and challenges.",
    color: "from-primary to-secondary/30",
    images: [socialImage1, socialImage2, socialImage3, socialImage4],
    details: [
      "Food distribution programs",
      "Elderly care services",
      "Support for differently-abled",
      "Disaster relief and rehabilitation",
      "Legal aid and counseling",
      "Child protection initiatives",
    ],
  },
};

export default function SectorPage() {
  const [, params] = useRoute("/sectors/:sector");
  const sectorKey = params?.sector || "";
  const sector = sectorData[sectorKey];

  if (!sector) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <h1 className="text-3xl font-bold">Sector Not Found</h1>
        </div>
      </PageLayout>
    );
  }

  // ⭐ Carousel logic
  const images = sector.images;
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

  const Icon = sector.icon;

  return (
    <PageLayout>
      {/* HERO */}
      <PageHero
        title={sector.title}
        description={sector.description}
        tagline="Our Focus Areas"
        primaryCta={{ label: "Get Involved", href: "/contact" }}
        secondaryCta={{ label: "View All Programs", href: "/programs" }}
      />

      {/* ⭐ CAROUSEL */}
      {images.length > 0 && (
        <AnimatedSection background="white">
          <div className="relative max-w-4xl mx-auto mb-12">

            {/* Carousel Container */}
            <div className="overflow-hidden rounded-2xl shadow-2xl" ref={emblaRef}>
              <div className="flex">
                {images.map((img, index) => (
                  <div key={index} className="flex-[0_0_100%]">
                    <div className="relative" style={{ paddingBottom: "56.25%" }}>
                      <img
                        src={img}
                        alt={`Slide ${index + 1}`}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prev Button */}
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

            {/* Dots */}
            <div className="flex justify-center mt-4 gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    selectedIndex === i ? "w-10 bg-primary" : "w-2.5 bg-gray-300"
                  }`}
                />
              ))}
            </div>

          </div>
        </AnimatedSection>
      )}

      {/* ⭐ INITIATIVES */}
      <AnimatedSection background="gray" delay={100}>
        <div className="text-center mb-16">
          <div
            className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${sector.color} mb-6`}
          >
            <Icon className="w-10 h-10 text-white" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Our Initiatives
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {sector.details.map((detail, i) => (
            <Card key={i} className="p-6 hover-elevate opacity-0 animate-fade-in-up">
              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 bg-gradient-to-br ${sector.color} rounded-xl flex items-center justify-center`}
                >
                  <CheckCircle2 className="text-white w-5 h-5" />
                </div>
                <p className="text-lg text-gray-900 dark:text-white">{detail}</p>
              </div>
            </Card>
          ))}
        </div>
      </AnimatedSection>

      {/* ⭐ JOIN US SECTION */}
      <AnimatedSection background="white" delay={200}>
        <div
          className={`bg-gradient-to-r ${sector.color} rounded-2xl p-8 md:p-12 text-white text-center`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Us in This Mission</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Your support can help us expand our {sector.title.toLowerCase()} programs and reach
            more communities. Together, we can create lasting change.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <a href="/contact">
              <button className="px-8 py-3 bg-white text-gray-900 rounded-full font-semibold">
                Contact Us
              </button>
            </a>

            <a href="/programs">
              <button className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold">
                View All Programs
              </button>
            </a>
          </div>
        </div>
      </AnimatedSection>

      <ScrollNavigation />
    </PageLayout>
  );
}
