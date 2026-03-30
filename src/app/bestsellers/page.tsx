"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function BestsellersPage() {
  const products = Array.from({ length: 3 }, (_, i) => ({
    id: `${i + 1}`,
    name: `Delicious Bake #${i + 1}`,
    price: `$${(Math.random() * 20 + 5).toFixed(2)}`,
    rating: 5,
    reviewCount: "100",    imageSrc: "http://img.b2bpic.net/free-photo/top-view-chocolate-dessert-table_23-2148622288.jpg?_wi=1",    brand: "Bakery"
  }));

  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="pill" contentWidth="mediumSmall" sizing="medium" background="blurBottom" cardStyle="glass-elevated" primaryButtonStyle="diagonal-gradient" secondaryButtonStyle="solid" headingFontWeight="normal">
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleApple brandName="Golden Crust Bakery" navItems={[{name: "Home", id: "/"}, {name: "Categories", id: "/categories"}, {name: "Bestsellers", id: "/bestsellers"}]} />
        </div>
        <div id="products" data-section="products">
          <ProductCardTwo animationType="slide-up" textboxLayout="default" gridVariant="uniform-all-items-equal" title="Top 25 Bestsellers" description="Our customers' most loved treats." products={products} useInvertedBackground={false} />
        </div>
        <div id="footer" data-section="footer">
          <FooterBaseCard logoText="Golden Crust Bakery" columns={[{ title: "Bakery", items: [{ label: "Home", href: "/" }, { label: "Bestsellers", href: "/bestsellers" }] }]} />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}