"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function BestsellersPage() {
  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="rounded" contentWidth="medium" sizing="medium" background="circleGradient" cardStyle="glass-elevated" primaryButtonStyle="gradient" secondaryButtonStyle="glass" headingFontWeight="normal">
      <ReactLenis root>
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
        <div id="products" data-section="products">
          <ProductCardTwo
            title="Our Bestsellers"
            description="Customer favorites that keep people coming back for more."
            gridVariant="uniform-all-items-equal"
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            products={[
              { id: "b1", name: "Signature Sourdough", price: "$8.00", rating: 5, reviewCount: "200", imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg?_wi=1", brand: "Bakery" },
              { id: "b2", name: "Almond Croissant", price: "$4.50", rating: 5, reviewCount: "300", imageSrc: "http://img.b2bpic.net/free-photo/close-up-image-happy-smiling-woman-enjoy-her-morning-french-breakfast-open-cafe-terrace-tasty-organic-food-holding-french-croissant-her-hand_291049-526.jpg", brand: "Bakery" },
              { id: "b3", name: "Bagels", price: "$3.00", rating: 4, reviewCount: "150", imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg?_wi=2", brand: "Bakery" }
            ]}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterBaseCard
              logoText="Golden Crust Bakery"
              columns={[
                { title: "Bakery", items: [{ label: "Categories", href: "/categories" }, { label: "Bestsellers", href: "/bestsellers" }, { label: "About", href: "/about" }] },
                { title: "Contact", items: [{ label: "Support", href: "/contact" }] }
              ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}