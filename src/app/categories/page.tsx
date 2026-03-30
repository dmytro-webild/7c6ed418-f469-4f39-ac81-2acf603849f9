"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function CategoriesPage() {
  const categories = [
    { id: "1", name: "Artisan Breads", price: "$5.00", rating: 5, reviewCount: "45", imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg?_wi=2", brand: "Breads" },
    { id: "2", name: "Chocolate Cake", price: "$25.00", rating: 5, reviewCount: "120", imageSrc: "http://img.b2bpic.net/free-photo/top-view-chocolate-dessert-table_23-2148622288.jpg?_wi=2", brand: "Cakes" },
    { id: "3", name: "Fruit Pastry", price: "$4.00", rating: 4, reviewCount: "30", imageSrc: "http://img.b2bpic.net/free-photo/side-close-up-view-cake-appetizing-cake-with-chocolate-sauces-plate_140725-73968.jpg?_wi=2", brand: "Pastries" }
  ];

  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="pill" contentWidth="mediumSmall" sizing="medium" background="blurBottom" cardStyle="glass-elevated" primaryButtonStyle="diagonal-gradient" secondaryButtonStyle="solid" headingFontWeight="normal">
      <ReactLenis root>
        <div id="nav" data-section="nav">
            <NavbarStyleApple brandName="Golden Crust Bakery" navItems={[{name: "Home", id: "/"}, {name: "Categories", id: "/categories"}, {name: "Bestsellers", id: "/bestsellers"}]} />
        </div>
        <div id="products" data-section="products">
            <ProductCardTwo animationType="slide-up" textboxLayout="default" gridVariant="uniform-all-items-equal" title="Our Categories" description="Explore our curated collections of artisanal bakes." products={categories} useInvertedBackground={false} />
        </div>
        <div id="footer" data-section="footer">
            <FooterBaseCard logoText="Golden Crust Bakery" columns={[{ title: "Bakery", items: [{ label: "Home", href: "/" }, { label: "Categories", href: "/categories" }] }]} />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}