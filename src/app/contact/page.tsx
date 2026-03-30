"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ContactText from '@/components/sections/contact/ContactText';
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
              { name: "Cart", id: "/cart" },
            ]}
        />
        <ContactText
            text="Get in Touch"
            background={{ variant: "plain" }}
            useInvertedBackground={false}
        />
        <FooterBaseCard
            logoText="Golden Crust Bakery"
            columns={[
              { title: "Bakery", items: [{ label: "Order Online", href: "/menu" }, { label: "Gallery", href: "/" }, { label: "Cart", href: "/cart" }] },
              { title: "Contact", items: [{ label: "Support", href: "/contact" }] }
            ]}
            copyrightText="© 2025 Golden Crust Bakery"
        />
      </ReactLenis>
    </ThemeProvider>
  );
}