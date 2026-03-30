"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Users, BookOpen, Clock } from "lucide-react";

export default function AboutPage() {
  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="rounded" contentWidth="medium" sizing="medium" background="circleGradient" cardStyle="glass-elevated" primaryButtonStyle="gradient" secondaryButtonStyle="glass" headingFontWeight="normal">
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleApple
            brandName="Golden Crust Bakery"
            navItems={[
              { name: "Home", id: "/" },
              { name: "Categories", id: "/categories" },
              { name: "Bestsellers", id: "/bestsellers" },
              { name: "About", id: "/about" },
              { name: "Contact", id: "/contact" },
              { name: "Cart", id: "/cart" },
            ]}
          />
        </div>
        <div id="about-metrics" data-section="about-metrics">
          <AboutMetric
            title="About Our Bakery"
            metrics={[
              { icon: Users, label: "Years of Experience", value: "15+" },
              { icon: BookOpen, label: "Artisan Recipes", value: "50+" },
              { icon: Clock, label: "Baked Daily", value: "24/7" }
            ]}
            metricsAnimation="slide-up"
            useInvertedBackground={false}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterBaseCard 
            columns={[
              { title: "Navigation", items: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }] },
              { title: "Company", items: [{ label: "Contact", href: "/contact" }, { label: "Cart", href: "/cart" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}