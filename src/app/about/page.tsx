"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Users, BookOpen, Clock } from "lucide-react";

export default function AboutPage() {
  return (
    <ThemeProvider>
      <ReactLenis root>
        <NavbarStyleApple
          brandName="Golden Crust Bakery"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Menu", id: "/menu" },
            { name: "About", id: "/about" },
            { name: "Contact", id: "/contact" },
          ]}
        />
        <AboutMetric
          title="About Our Bakery"
          metrics={[
            { icon: Users, label: "Years of Experience", value: "15+" },
            { icon: BookOpen, label: "Artisan Recipes", value: "50+" },
            { icon: Clock, label: "Baked Daily", value: "24/7" }
          ]}
          metricsAnimation="slide-up"
        />
        <FooterBaseCard 
          columns={[
            { title: "Navigation", items: [{ label: "Home", href: "/" }, { label: "Menu", href: "/menu" }] },
            { title: "Company", items: [{ label: "About", href: "/about" }, { label: "Contact", href: "/contact" }] }
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}