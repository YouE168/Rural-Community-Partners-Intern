import Header from "@/components/header";
import Hero from "@/components/hero";
import Services from "@/components/services";
import ImpactPreview from "@/components/impact-preview";
import UpcomingEvents from "@/components/upcoming-events";
import CallToAction from "@/components/call-to-action";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <ImpactPreview />

      {/* OPTION B: Digital Edition Section - Magazine Cover Left, Text Right */}
      <section className="w-full py-16 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Magazine Cover - Left Side */}
            <div className="md:w-1/3 flex justify-center md:justify-end">
              <a
                href="https://digital.ruralcommunitypartners.org/Spring-2026"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="relative w-48 md:w-56 shadow-lg rounded-lg overflow-hidden border-2 border-white/20">
                  <Image
                    src="/Magazine-cover.jpg"
                    alt="Rural Connection - Spring 2026 Magazine Cover"
                    width={240}
                    height={320}
                    className="w-full h-auto"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <span className="text-white font-semibold opacity-0 hover:opacity-100 transition-opacity duration-300 text-xs bg-black/60 px-3 py-1.5 rounded-full">
                      Click to Read
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* Text and Button - Right Side */}
            <div className="md:w-2/3 text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Rural Connection - Spring 2026
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto md:mx-0">
                Read our latest digital edition featuring stories, news, and
                updates from across Southeast Kansas.
              </p>
              <div className="mt-6">
                <Button size="lg" asChild>
                  <a
                    href="https://digital.ruralcommunitypartners.org/Spring-2026"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read Now
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <UpcomingEvents />
      <CallToAction />
      <Footer />
    </main>
  );
}
