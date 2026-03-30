"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function CartPage() {
  return (
    <ThemeProvider>
      <div id="nav" data-section="nav">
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
      </div>
      
      <main className="container mx-auto px-4 py-20 min-h-[60vh]">
        <h1 className="text-4xl font-bold mb-8">Your Cart</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 p-6 rounded-2xl border border-border bg-card">
             <p className="text-muted-foreground">Your cart is currently empty. Start adding delicious treats from our menu!</p>
          </div>
          <div className="p-6 rounded-2xl border border-border bg-card h-fit">
            <h2 className="text-xl font-semibold mb-4">Checkout Options</h2>
            <div className="space-y-4">
              <button className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90">Pay via UPI</button>
              <button className="w-full py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:opacity-90">Credit/Debit Card</button>
              <button className="w-full py-3 border border-border rounded-lg font-medium hover:bg-accent">Cash on Delivery (COD)</button>
            </div>
          </div>
        </div>
      </main>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Golden Crust Bakery"
          columns={[
            { title: "Bakery", items: [{ label: "Order Online", href: "/menu" }, { label: "Gallery", href: "/#testimonials" }, { label: "Cart", href: "/cart" }] },
            { title: "Contact", items: [{ label: "Support", href: "/contact" }] }
          ]}
          copyrightText="© 2025 Golden Crust Bakery"
        />
      </div>
    </ThemeProvider>
  );
}
