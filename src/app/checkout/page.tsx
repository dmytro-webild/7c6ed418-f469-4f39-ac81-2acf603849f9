"use client";

import { useState } from 'react';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('COD');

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
            { name: "Cart", id: "/cart" },
          ]}
        />
        
        <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Secure Checkout</h1>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-xl font-semibold mb-4">Delivery Details</h2>
              <form className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full p-3 rounded-lg border" required />
                <input type="email" placeholder="Email Address" className="w-full p-3 rounded-lg border" required />
                <textarea placeholder="Delivery Address" className="w-full p-3 rounded-lg border" required />
              </form>

              <h2 className="text-xl font-semibold mt-8 mb-4">Payment Options</h2>
              <div className="space-y-2">
                {['COD', 'Card Payment', 'UPI'].map((method) => (
                  <label key={method} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer">
                    <input 
                      type="radio" 
                      name="payment" 
                      checked={paymentMethod === method} 
                      onChange={() => setPaymentMethod(method)} 
                    />
                    <span>{method}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl h-fit">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span>$75.00</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>$5.00</span></div>
                <div className="border-t pt-2 mt-2 font-bold flex justify-between"><span>Total</span><span>$80.00</span></div>
              </div>
              <button className="w-full mt-6 bg-black text-white py-3 rounded-full hover:opacity-90 transition">
                Place Order
              </button>
            </div>
          </div>
        </main>

        <FooterBaseCard
          logoText="Golden Crust Bakery"
          columns={[
            { title: "Bakery", items: [{ label: "Order Online", href: "/menu" }, { label: "Cart", href: "/cart" }] },
            { title: "Contact", items: [{ label: "Support", href: "/contact" }] }
          ]}
          copyrightText="© 2025 Golden Crust Bakery"
        />
      </ReactLenis>
    </ThemeProvider>
  );
}