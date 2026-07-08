import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-foreground text-primary-foreground py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-bold text-lg mb-4">Rural Community Partners</h3>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Empowering rural communities and entrepreneurs in Southeast Kansas
              through support, mentorship, and collaboration.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://www.facebook.com/profile.php?id=61554600895581"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.instagram.com/ruralcommunitypartners/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/ruralcommunitypartners/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services/entrepreneurship"
                  className="hover:text-secondary transition-colors"
                >
                  Entrepreneurship
                </Link>
              </li>
              <li>
                <Link
                  href="/services/feasibility"
                  className="hover:text-secondary transition-colors"
                >
                  Feasibility Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/services/technical-assistance"
                  className="hover:text-secondary transition-colors"
                >
                  Technical Assistance
                </Link>
              </li>
              <li>
                <Link
                  href="/services/community-development"
                  className="hover:text-secondary transition-colors"
                >
                  Community Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-semibold mb-4">Programs</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/programs/entrepreneur-council"
                  className="hover:text-secondary transition-colors"
                >
                  Entrepreneur Council
                </Link>
              </li>
              <li>
                <Link
                  href="/programs/mentorship"
                  className="hover:text-secondary transition-colors"
                >
                  Mentorship Program
                </Link>
              </li>
              <li>
                <Link
                  href="/programs/local-action-teams"
                  className="hover:text-secondary transition-colors"
                >
                  Local Action Teams
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-secondary transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="hover:text-secondary transition-colors"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/donate"
                  className="hover:text-secondary transition-colors"
                >
                  Donate
                </Link>
              </li>
              <li>
                <Link
                  href="/impact"
                  className="hover:text-secondary transition-colors"
                >
                  Our Impact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* KMI Partner Section - Clean Glow Effect (No Background) */}
        <div className="border-t border-primary-foreground/20 pt-8 mb-8">
          <div className="flex flex-col items-center justify-center gap-4">
            <p className="text-sm text-primary-foreground/60 font-medium uppercase tracking-wider">
              In Partnership With
            </p>
            <a
              href="https://www.kansasmicrointerns.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative transition-transform duration-300 hover:scale-105"
            >
              {/* Glow effect behind the logo */}
              <div className="absolute -inset-4 bg-gradient-to-r from-secondary/30 to-primary/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Logo - no background square */}
              <div className="relative">
                <Image
                  src="/KMI-logo.jpg"
                  alt="Kansas Micro-Internships Logo"
                  width={180}
                  height={60}
                  className="h-12 w-auto"
                  priority
                  unoptimized
                />
              </div>
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-primary-foreground/80">
          <p>&copy; 2025 Rural Community Partners. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <Link
              href="/privacy"
              className="hover:text-secondary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-secondary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
