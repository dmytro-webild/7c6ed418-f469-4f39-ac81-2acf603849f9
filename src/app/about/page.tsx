"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Heart } from "lucide-react";

export default function AboutPage() {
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
        <NavbarStyleApple
            brandName="Golden Crust Bakery"
            navItems={[
              { name: "Home", id: "/" },
              { name: "Menu", id: "/menu" },
              { name: "About", id: "/about" },
              { name: "Contact", id: "/contact" },
            ]}
          />
        <div style={{ paddingTop: "100px", paddingBottom: "100px" }}>
            <TestimonialAboutCard 
                tag="Our Journey"
                icon={Heart}
                title="Crafting Happiness"
                description="Founded in 2010, Golden Crust Bakery started with a simple passion for high-quality, local ingredients and traditional baking techniques."
                subdescription="Every loaf, pastry, and cake is handcrafted with love to ensure the most warm and inviting experience for our neighborhood."
                imageSrc="http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg?_wi=1"
                mediaAnimation="slide-up"
                useInvertedBackground={false}
            />
        </div>
        <FooterBaseCard
            logoText="Golden Crust Bakery"
            columns={[
              { title: "Menu", items: [{ label: "Cakes", href: "/menu" }, { label: "Pastries", href: "/menu" }, { label: "Breads", href: "/menu" }] },
              { title: "Support", items: [{ label: "Contact", href: "/contact" }, { label: "About Us", href: "/about" }] }
            ]}
            copyrightText="© 2025 Golden Crust Bakery"
          />
      </ReactLenis>
    </ThemeProvider>
  );
}