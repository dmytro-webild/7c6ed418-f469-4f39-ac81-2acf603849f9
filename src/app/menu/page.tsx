"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

const menuItems = [
  { id: "1", name: "Sourdough Boule", price: "$8.00", variant: "Bread", imageSrc: "http://img.b2bpic.net/free-photo/sourdough-bread-table_23-2148455823.jpg" },
  { id: "2", name: "Croissant", price: "$3.50", variant: "Pastry", imageSrc: "http://img.b2bpic.net/free-photo/croissant_1203-2415.jpg" },
  { id: "3", name: "Pain au Chocolat", price: "$4.00", variant: "Pastry", imageSrc: "http://img.b2bpic.net/free-photo/chocolate-croissants_1147-300.jpg" },
];

export default function MenuPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="medium"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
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
        <div className="pt-24 pb-12">
          <ProductCardFour
            title="Our Bakery Menu"
            description="Discover our wide selection of artisanal breads, delicate pastries, and sweet treats, all baked fresh daily in our ovens."
            gridVariant="uniform-all-items-equal"
            animationType="slide-up"
            textboxLayout="default"
            products={menuItems}
            useInvertedBackground={false}
          />
        </div>
        <FooterBaseCard
          logoText="Golden Crust Bakery"
          columns={[
            { title: "Menu", items: [{ label: "Cakes", href: "/menu" }, { label: "Pastries", href: "/menu" }, { label: "Breads", href: "/menu" }] },
            { title: "Support", items: [{ label: "Contact", href: "/contact" }, { label: "About Us", href: "/about" }] }
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}