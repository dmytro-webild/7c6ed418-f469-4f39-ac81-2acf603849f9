"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function ContactPage() {
  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="rounded" contentWidth="medium" sizing="medium" background="circleGradient" cardStyle="glass-elevated" primaryButtonStyle="gradient" secondaryButtonStyle="glass" headingFontWeight="normal">
      <ReactLenis root>
        <NavbarStyleApple brandName="Golden Crust Bakery" navItems={[{name: "Home", id: "/"}, {name: "Contact", id: "/contact"}, {name: "Cart", id: "/cart"}]} />
        <div id="contact" data-section="contact">
          <ContactText 
            text="Get in touch with us! Whether you have questions about our cakes or need help with an order, we're here to help. Reach out through our contact form or visit our store."
            background={{ variant: "plain" }}
            useInvertedBackground={false}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterBaseCard columns={[{ title: "Links", items: [{ label: "Home", href: "/" }] }]} logoText="Golden Crust Bakery" />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}