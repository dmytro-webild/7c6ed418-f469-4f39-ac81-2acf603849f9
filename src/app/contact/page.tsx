"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';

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

  <div id="faq-section" data-section="faq-section">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Do you offer delivery?",
          content: "Yes, we offer delivery within a 5-mile radius.",
        },
        {
          id: "q2",
          title: "Are your goods organic?",
          content: "We prioritize organic flour and high-quality ingredients.",
        },
        {
          id: "q3",
          title: "How do I place bulk orders?",
          content: "Contact us directly via our phone number for catering.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/delicious-chocolate-dessert_114579-4327.jpg?_wi=1"
      mediaAnimation="slide-up"
      title="Common Questions"
      description="Have inquiries? We're here to help."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="feature" data-section="feature">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Visit Us"
      description="Stop by our storefront for a warm experience."
      features={[
        {
          id: 1,
          title: "Location",
          description: "123 Bakery St, Flour City",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-chocolate-dessert_114579-4327.jpg?_wi=2",
        },
        {
          id: 2,
          title: "Hours",
          description: "Mon-Sat: 7am - 6pm",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-chocolate-dessert_114579-4327.jpg?_wi=3",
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
