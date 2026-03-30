"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function CartPage() {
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
        <div className="min-h-[50vh] flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-4">Your Cart</h1>
                <p>Your cart is currently empty.</p>
            </div>
        </div>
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