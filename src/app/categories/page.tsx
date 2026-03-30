"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function CategoriesPage() {
  return (
    <ThemeProvider>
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
        <FeatureCardTwentySeven
          title="Our Categories"
          description="Explore our diverse range of handcrafted bakery items."
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          features={[
            { id: "cat1", title: "Artisan Breads", description: "Sourdough, ciabatta, and rustic loaves." },
            { id: "cat2", title: "Cakes", description: "Celebration cakes for every occasion." },
            { id: "cat3", title: "Pastries", description: "Flaky croissants and danishes." },
            { id: "cat4", title: "Cookies & Treats", description: "Sweet bites perfect for snacks." }
          ]}
        />
        <FooterBaseCard
            logoText="Golden Crust Bakery"
            columns={[
              { title: "Bakery", items: [{ label: "Categories", href: "/categories" }, { label: "Bestsellers", href: "/bestsellers" }, { label: "About", href: "/about" }] },
              { title: "Contact", items: [{ label: "Support", href: "/contact" }] }
            ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}