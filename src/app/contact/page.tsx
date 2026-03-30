"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function ContactPage() {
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
            ]}
          />
        </div>
        <div id="contact" data-section="contact">
          <ContactSplit
            tag="Get in Touch"
            title="Contact Us"
            description="We'd love to hear from you. Reach out for inquiries or feedback."
            onSubmit={(email) => console.log("Submitted:", email)}
            background={{ variant: "plain" }}
            useInvertedBackground={false}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterBaseCard 
            columns={[
              { title: "Navigation", items: [{ label: "Home", href: "/" }] },
              { title: "Company", items: [{ label: "Contact", href: "/contact" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}