"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="medium"
        background="blurBottom"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Menu",
          id: "/menu",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Golden Crust Bakery"
    />
  </div>

  <div id="product" data-section="product">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Our Full Collection"
      description="Indulge in our full range of artisan goods."
      products={[
        {
          id: "m1",
          brand: "Bakery",
          name: "Sourdough Bread",
          price: "$8.00",
          rating: 5,
          reviewCount: "50",
          imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg?_wi=6",
        },
        {
          id: "m2",
          brand: "Bakery",
          name: "Croissant",
          price: "$3.50",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-image-happy-smiling-woman-enjoy-her-morning-french-breakfast-open-cafe-terrace-tasty-organic-food-holding-french-croissant-her-hand_291049-526.jpg?_wi=2",
        },
      ]}
    />
  </div>

  <div id="feature" data-section="feature">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Baking Process"
      description="From local farms to our oven."
      features={[
        {
          id: 1,
          title: "Sourcing",
          description: "We pick organic ingredients.",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-kneading-dough-kitchen-counter_23-2147883573.jpg?_wi=1",
        },
        {
          id: 2,
          title: "Crafting",
          description: "Hand-kneaded dough.",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-kneading-dough-kitchen-counter_23-2147883573.jpg?_wi=2",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Golden Crust Bakery"
      columns={[
        {
          title: "Menu",
          items: [
            {
              label: "Cakes",
              href: "/menu",
            },
            {
              label: "Pastries",
              href: "/menu",
            },
            {
              label: "Breads",
              href: "/menu",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "/contact",
            },
            {
              label: "Order Tracking",
              href: "#",
            },
            {
              label: "About Us",
              href: "/about",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Golden Crust Bakery"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
