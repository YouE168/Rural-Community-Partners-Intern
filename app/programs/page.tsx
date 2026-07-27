//app/ programs/ page.tsx

import Header from "@/components/header";
import Footer from "@/components/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, Briefcase, MapPin, GraduationCap } from "lucide-react";
import Image from "next/image";

const programs = [
  {
    slug: "entrepreneur-council",
    title: "Small Business & Entrepreneur Council",
    description:
      "A peer-led group of successful entrepreneurs providing guidance and support",
    details:
      "Monthly meetings, business networking, peer mentorship, and collaborative problem-solving",
  },
  {
    slug: "mentorship",
    title: "Mentorship Program",
    description:
      "One-on-one matching with experienced mentors in your industry",
    details:
      "Personalized guidance, skill development, accountability, and strategic planning",
  },
  {
    icon: MapPin,
    slug: "local-action-teams",
    title: "Local Action Teams",
    description: "Community-based teams driving local economic development",
    details:
      "Community projects, local partnerships, asset-based development, and sustained impact",
  },
  {
    slug: "board-members",
    title: "Board Members",
    description:
      "Leadership guiding Rural Community Partners' strategic vision",
    details:
      "Strategic governance, organizational oversight, and commitment to rural community development",
  },
  // NEW: KMI Program Card
  {
    slug: "kmi",
    title: "Kansas Micro-Internships (KMI)",
    description:
      "Short-term, paid professional projects connecting Kansas students with organizations",
    details:
      "First three projects are free for Kansas businesses, nonprofits, and entrepreneurs",
    isExternal: true,
    externalLink: "https://www.kansasmicrointerns.com",
    icon: GraduationCap,
  },
];

export default function ProgramsPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="w-full py-12 sm:py-16 md:py-20 bg-gradient-to-r from-primary via-accent to-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 text-balance drop-shadow-lg">
            Special Initiatives
          </h1>
          <p className="text-lg sm:text-xl text-white/95 max-w-2xl mx-auto drop-shadow-md">
            Specialized programs designed to create lasting impact in rural
            Southeast Kansas
          </p>
        </div>
      </section>

      {/* Programs Grid - 3-2 Layout */}
      <section className="w-full py-16 sm:py-20 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* First row: 3 cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {programs.slice(0, 3).map((program) => {
              const Icon = program.icon;
              return (
                <Card
                  key={program.slug}
                  className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                >
                  <CardHeader className="bg-primary/5">
                    <CardTitle className="text-foreground">
                      {program.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {program.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 flex-1 flex flex-col">
                    <p className="text-sm text-muted-foreground mb-6 flex-1">
                      {program.details}
                    </p>
                    <Button asChild className="w-full">
                      <Link href={`/programs/${program.slug}`}>Learn More</Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Second row: 2 cards, centered */}
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {programs.slice(3).map((program) => {
              const Icon = program.icon;
              return (
                <Card
                  key={program.slug}
                  className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                >
                  <CardHeader className="bg-primary/5">
                    <CardTitle className="text-foreground">
                      {program.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {program.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 flex-1 flex flex-col">
                    <p className="text-sm text-muted-foreground mb-6 flex-1">
                      {program.details}
                    </p>
                    {program.isExternal ? (
                      <Button asChild className="w-full">
                        <a
                          href={program.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Learn More
                        </a>
                      </Button>
                    ) : (
                      <Button asChild className="w-full">
                        <Link href={`/programs/${program.slug}`}>
                          Learn More
                        </Link>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* KMI Callout Section - Additional context */}
      <section className="w-full py-12 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-8 w-8 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">
                What is KMI?
              </h3>
            </div>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              The Kansas Micro-Internships program connects Kansas students with
              businesses, nonprofits, and entrepreneurs through short-term, paid
              projects (about 20 hours). Your first three projects are
              <span className="font-semibold text-primary">
                {" "}
                completely free
              </span>
              !
            </p>
            <div className="flex flex-wrap gap-4 justify-center mt-2">
              <Button variant="outline" asChild>
                <a
                  href="https://www.kansasmicrointerns.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn More About KMI →
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
