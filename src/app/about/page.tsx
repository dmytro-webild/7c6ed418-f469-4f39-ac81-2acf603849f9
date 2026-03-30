"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function AboutPage() {
  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="rounded" contentWidth="medium" sizing="medium" background="circleGradient" cardStyle="glass-elevated" primaryButtonStyle="gradient" secondaryButtonStyle="glass" headingFontWeight="normal">
      <ReactLenis root>
        <NavbarStyleApple
            brandName="Golden Crust Bakery"
            navItems={[
              { name: "Home", id: "/" },
              { name: "Categories", id: "/categories" },
              { name: "Bestsellers", id: "/bestsellers" },
              { name: "About", id: "/about" },
              { name: "Contact", id: "/contact" },
            ]}
        />
        <div id="about" data-section="about">
          <SplitAbout
            title="About Golden Crust"
            description="We are a family-owned bakery dedicated to the art of traditional baking. Our mission is to provide fresh, wholesome bread and pastries to our community using locally sourced, organic ingredients."
            textboxLayout="default"
            useInvertedBackground={false}
            bulletPoints={[
              { title: "Local Sourced", description: "Ingredients from local farmers." },
              { title: "Handmade Daily", description: "Baked fresh every single morning." }
            ]}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterBaseCard
              logoText="Golden Crust Bakery"
              columns={[
                { title: "Bakery", items: [{ label: "Categories", href: "/categories" }, { label: "Bestsellers", href: "/bestsellers" }, { label: "About", href: "/about" }] },
                { title: "Contact", items: [{ label: "Support", href: "/contact" }] }
              ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}