import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, Target, Heart, Zap, Mic } from "lucide-react";
import Image from "next/image";

const coreValues = [
  {
    icon: Heart,
    title: "Community First",
    description:
      "We believe in the power of communities to shape their own futures through collaboration and support.",
  },
  {
    icon: Users,
    title: "Inclusive Growth",
    description:
      "We ensure all entrepreneurs and community members have access to resources and opportunities.",
  },
  {
    icon: Target,
    title: "Strategic Support",
    description:
      "We provide targeted, data-driven support aligned with real community needs and aspirations.",
  },
  {
    icon: Zap,
    title: "Lasting Impact",
    description:
      "We focus on sustainable solutions that create long-term opportunity and prosperity.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="w-full py-12 sm:py-16 md:py-20 bg-gradient-to-r from-primary via-accent to-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 text-balance drop-shadow-lg">
            About Rural Community Partners
          </h1>
          <p className="text-lg sm:text-xl text-white/95 max-w-2xl mx-auto drop-shadow-md">
            Empowering rural Southeast Kansas through entrepreneurship,
            collaboration, and strategic community development.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="w-full py-16 sm:py-20 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Rural Community Partners supports entrepreneurs, communities,
                and organizations across Southeast Kansas by providing
                mentorship, resources, and strategic guidance. We help people
                find opportunity, connect with expertise, and engage in
                meaningful, locally driven economic development.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe thriving rural communities are built on strong local
                businesses, collaborative partnerships, and equitable access to
                quality resources and expertise.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Our Vision
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Stronger rural communities, driven by local opportunity.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed"></p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="w-full py-16 sm:py-20 md:py-24 bg-gradient-to-b from-primary/5 to-accent/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground">
              What guides our work every day
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value) => {
              const Icon = value.icon;
              return (
                <Card
                  key={value.title}
                  className="hover:shadow-lg transition-shadow border-primary/20"
                >
                  <CardHeader>
                    <div className="mb-4 p-3 w-fit bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-foreground">
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="w-full py-16 sm:py-20 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
            What We Do
          </h2>

          <div className="space-y-8">
            {[
              {
                title: "Support Entrepreneurs",
                description:
                  "We help aspiring and existing business owners develop plans, find mentors, access resources, and grow thriving enterprises.",
                items: [
                  "Business planning assistance",
                  "Mentorship matching",
                  "Financing guidance",
                  "Training and workshops",
                ],
              },
              {
                title: "Guide Communities",
                description:
                  "We partner with local organizations and municipalities to develop strategic initiatives that strengthen local economies.",
                items: [
                  "Economic development strategy",
                  "Community planning",
                  "Partnership development",
                  "Project implementation",
                ],
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-lg border-2 ${
                  idx === 0
                    ? "bg-primary/5 border-primary/30"
                    : idx === 1
                      ? "bg-secondary/5 border-secondary/30"
                      : "bg-accent/5 border-accent/30"
                }`}
              >
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <ul className="grid md:grid-cols-2 gap-3">
                  {item.items.map((subitem) => (
                    <li key={subitem} className="flex items-start gap-3">
                      <span
                        className={`text-lg font-bold mt-1 ${
                          idx === 0
                            ? "text-primary"
                            : idx === 1
                              ? "text-secondary"
                              : "text-accent"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="text-muted-foreground">{subitem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="w-full py-14 sm:py-18 md:py-22 bg-gradient-to-r from-secondary/10 via-primary/10 to-accent/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">
            Our Approach
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            We take a comprehensive, collaborative approach focused on
            understanding your unique situation and providing tailored support.
            We combine expert guidance, access to networks, data-driven
            analysis, and accountability to create lasting opportunity and
            impact in rural Southeast Kansas.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Listen",
                desc: "We start by understanding your goals, challenges, and aspirations.",
              },
              {
                title: "Connect",
                desc: "We link you with mentors, resources, partners, and expertise you need.",
              },
              {
                title: "Support",
                desc: "We provide ongoing guidance and accountability to help you succeed.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white p-6 rounded-lg border-2 border-primary/20 hover:border-primary/50 transition-colors"
              >
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="w-full py-16 sm:py-20 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Leadership
            </h2>
            <p className="text-lg text-muted-foreground">
              Meet the people guiding our mission forward
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Headshot Column - Centered with object-position to prevent cropping */}
            <div className="flex justify-center lg:justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-xl">
                <Image
                  src="/Jody-headshot.jpg"
                  alt="Jody Love, President & CEO of Rural Community Partners"
                  fill
                  className="object-cover object-top"
                  style={{ objectPosition: "50% 15%" }}
                  priority
                />
              </div>
            </div>

            {/* Bio Column */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                  Jody Love, MBA, BSW
                </h3>
                <p className="text-xl text-primary font-semibold mt-1">
                  President & CEO, Rural Community Partners and The Healthy
                  Bourbon County Action Team
                </p>
              </div>

              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  Jody Love is a rural community strategist, entrepreneur, and
                  nonprofit leader dedicated to creating opportunity in places
                  that are too often overlooked. As President and CEO of Rural
                  Community Partners and The Healthy Bourbon County Action Team,
                  she works across Southeast Kansas to strengthen communities,
                  expand economic mobility, and build the partnerships needed to
                  tackle complex challenges.
                </p>
                <p>
                  Over the past decade, Jody has helped secure and manage
                  millions of dollars in public and private investment
                  supporting entrepreneurship, workforce development, housing,
                  transportation, food access, community health, and
                  quality-of-life initiatives. Under her leadership, Rural
                  Community Partners has grown into a regional intermediary
                  serving communities across Southeast Kansas by connecting
                  local leaders with resources, funding, technical assistance,
                  and one another.
                </p>
                <p>
                  Known for her ability to bring together partners from
                  different sectors and perspectives, Jody has helped launch
                  regional leadership networks, entrepreneurship initiatives,
                  community coalitions, and innovative place-based projects that
                  improve outcomes for rural residents. Her work focuses on
                  helping communities identify their strengths, align around a
                  shared vision, and build sustainable systems that create
                  long-term impact.
                </p>
                <p>
                  Prior to her current role, Jody served in economic
                  development, rural healthcare, and social work, experiences
                  that continue to shape her practical and people-centered
                  approach to leadership. She holds a Bachelor of Social Work
                  and a Master of Business Administration and has been
                  recognized by the Kansas Governor&apos;s Council on Wellness
                  and the Kansas State of Wellness for her leadership and
                  contributions to community health.
                </p>
                <p>
                  Jody believes the future of rural communities will be built
                  through relationships, trust, and local leadership. Her
                  passion is helping communities create the conditions where
                  people, businesses, and families can thrive.
                </p>

                {/* Speaking Engagements - Displayed Directly on Page */}
                <div className="pt-6 mt-4 border-t border-primary/20">
                  <div className="flex items-center gap-2 mb-4">
                    <Mic className="h-5 w-5 text-primary" />
                    <h4 className="text-xl font-semibold text-foreground">
                      Speaking Engagements & Featured Talks
                    </h4>
                  </div>
                  <ul className="space-y-2 ml-6">
                    <li className="text-muted-foreground flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Kansas Rural Health Conference</span>
                    </li>
                    <li className="text-muted-foreground flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>SEKS Regional Leadership Summit</span>
                    </li>
                    <li className="text-muted-foreground flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Kansas Governor&apos;s Wellness Conference</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-16 sm:py-20 md:py-24 bg-gradient-to-r from-primary via-accent to-secondary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 drop-shadow-lg">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/90 mb-8 drop-shadow-md">
            Explore our services and discover how Rural Community Partners can
            support your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/services">Explore Services</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white text-black hover:bg-white/20 bg-white/10"
            >
              <Link href="/get-support">Get Support</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
