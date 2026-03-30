"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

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

  <div id="about-section" data-section="about-section">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Our Journey"
      description={[
        "Founded on a love for traditional baking, Golden Crust Bakery brings you warmth in every slice.",
        "We use organic flours and real butter, crafted meticulously to bring authentic flavors to your table.",
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="Our Philosophy"
      description="We believe baking is an art form that brings people together through shared flavors."
      imageSrc="http://img.b2bpic.net/free-photo/hand-kneading-dough-kitchen-counter_23-2147883573.jpg?_wi=3"
      mediaAnimation="slide-up"
      bulletPoints={[
        {
          title: "Tradition",
          description: "Time-honored recipes.",
        },
        {
          title: "Quality",
          description: "Premium ingredients.",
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
