import { Button } from "@/components/ui/button";
import { Heart, Mail, Phone } from "lucide-react";
import { Link } from "wouter";

export default function CallToAction() {

  // ✅ Smooth Scroll To Top
  const goTop = () => {
    const scroller = document.getElementById("scroll-container");

    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary/60 animate-gradient"
      />
      <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2Zy...')]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
            <Heart className="w-10 h-10 text-white" fill="white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join Us in Making a Difference
          </h2>
          <p className="text-white/90 text-xl max-w-3xl mx-auto">
            Your support can transform lives. Together, we can create a brighter future.
          </p>
        </div>

        {/* Main Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">

          {/* Donate Button - does NOT navigate */}
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-gray-100 rounded-full"
            onClick={goTop}
          >
                        <Link href="/donate" >

            Donate Now
            </Link>
            
          </Button>

          {/* Volunteer Button */}
          <Button asChild size="lg" variant="outline" className="rounded-full border-2 text-white">
            <Link href="/contact" onClick={goTop}>
              Become a Volunteer
            </Link>
          </Button>

        </div>

        {/* Grid Items */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white/10 p-8 rounded-2xl text-center backdrop-blur-md">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Make a Donation</h3>
            <p className="text-white/80 mb-4">
              Every contribution helps us reach more families in need.
            </p>

            <Button asChild variant="ghost" className="text-white hover:bg-white/10">
              <Link href="/flow" onClick={goTop}>
                Learn More →
              </Link>
            </Button>
          </div>

          {/* Card 2 */}
          <div className="bg-white/10 p-8 rounded-2xl text-center backdrop-blur-md">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Partner With Us</h3>
            <p className="text-white/80 mb-4">
              Collaborate on programs that create lasting impact.
            </p>

            <Button asChild variant="ghost" className="text-white hover:bg-white/10">
              <Link href="/contact" onClick={goTop}>
                Get in Touch →
              </Link>
            </Button>
          </div>

          {/* Card 3 */}
          <div className="bg-white/10 p-8 rounded-2xl text-center backdrop-blur-md">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Volunteer</h3>
            <p className="text-white/80 mb-4">
              Share your time and skills to make a difference.
            </p>

            <Button asChild variant="ghost" className="text-white hover:bg-white/10">
              <Link href="/contact" onClick={goTop}>
                Join Us →
              </Link>
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}
