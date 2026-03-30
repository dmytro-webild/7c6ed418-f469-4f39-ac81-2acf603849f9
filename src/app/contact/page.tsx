"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function ContactPage() {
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
            <ContactCenter
                tag="Connect"
                title="Get in Touch"
                description="We'd love to hear from you. Whether you have a question about our menu or want to discuss a custom order, we're here to help."
                background={{ variant: "plain" }}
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