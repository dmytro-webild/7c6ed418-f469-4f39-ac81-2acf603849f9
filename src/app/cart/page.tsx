"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { useState } from 'react';

export default function CartPage() {
  const [paymentMethod, setPaymentMethod] = useState('COD');

  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="rounded" contentWidth="medium" sizing="medium" background="circleGradient" cardStyle="glass-elevated" primaryButtonStyle="gradient" secondaryButtonStyle="glass" headingFontWeight="normal">
      <ReactLenis root>
        <NavbarStyleApple brandName="Golden Crust Bakery" navItems={[{name: "Home", id: "/"}, {name: "Contact", id: "/contact"}, {name: "Cart", id: "/cart"}]} />
        <main className="py-20 px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Your Shopping Cart</h1>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              <div className="border p-4 rounded-lg flex items-center justify-between">
                <div>
                  <p className="font-bold">Chocolate Truffle Cake</p>
                  <p className="text-sm text-gray-500">$25.00</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="px-2 border">-</button>
                    <span>1</span>
                    <button className="px-2 border">+</button>
                </div>
              </div>
            </div>
            <div className="border p-6 rounded-lg space-y-6">
                <h2 className="text-xl font-bold">Payment Method</h2>
                <div className="space-y-2">
                    <label className="flex items-center gap-2">
                        <input type="radio" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} /> Cash on Delivery
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" checked={paymentMethod === 'Card'} onChange={() => setPaymentMethod('Card')} /> Card Payment
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} /> UPI Payment
                    </label>
                </div>
                <button className="w-full py-3 bg-black text-white rounded-full">Checkout</button>
            </div>
          </div>
        </main>
        <div id="footer" data-section="footer">
          <FooterBaseCard columns={[{ title: "Links", items: [{ label: "Home", href: "/" }] }]} logoText="Golden Crust Bakery" />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}