"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function CartPage() {
  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="rounded" contentWidth="medium" sizing="medium" background="circleGradient" cardStyle="glass-elevated" primaryButtonStyle="gradient" secondaryButtonStyle="glass" headingFontWeight="normal">
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Golden Crust Bakery"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Categories", id: "/categories" },
            { name: "About", id: "/about" },
            { name: "Contact", id: "/contact" },
            { name: "Cart", id: "/cart" },
          ]}
        />
      </div>
      
      <main className="container mx-auto px-4 py-20 min-h-[60vh]">
        <h1 className="text-4xl font-bold mb-8">Your Cart</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 p-6 rounded-2xl border border-border bg-card">
             <p className="text-muted-foreground">Your cart is currently empty. Start adding delicious treats from our menu!</p>
          </div>
        </div>
      </main>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Golden Crust Bakery"
          columns={[
            { title: "Bakery", items: [{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }] },
            { title: "Contact", items: [{ label: "Support", href: "/contact" }] }
          ]}
          copyrightText="© 2025 Golden Crust Bakery"
        />
      </div>
    </ThemeProvider>
  );
}
