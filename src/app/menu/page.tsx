"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

const menuItems = [
  { id: "1", name: "Sourdough Boule", price: "$8.00", imageSrc: "http://img.b2bpic.net/free-photo/sourdough-bread-table_23-2148455823.jpg", brand: "Bread" },
  { id: "2", name: "Croissant", price: "$3.50", imageSrc: "http://img.b2bpic.net/free-photo/croissant_1203-2415.jpg", brand: "Pastry" },
  { id: "3", name: "Pain au Chocolat", price: "$4.00", imageSrc: "http://img.b2bpic.net/free-photo/chocolate-croissants_1147-300.jpg", brand: "Pastry" },
  { id: "4", name: "Blueberry Muffin", price: "$3.00", imageSrc: "http://img.b2bpic.net/free-photo/muffin-blueberry_144627-14264.jpg", brand: "Pastry" },
  { id: "5", name: "Cinnamon Roll", price: "$4.50", imageSrc: "http://img.b2bpic.net/free-photo/cinnamon-rolls_144627-13350.jpg", brand: "Pastry" },
  { id: "6", name: "Baguette", price: "$4.00", imageSrc: "http://img.b2bpic.net/free-photo/baguette-bread_1147-386.jpg", brand: "Bread" },
  { id: "7", name: "Cheese Danish", price: "$4.00", imageSrc: "http://img.b2bpic.net/free-photo/danish-pastry_144627-13348.jpg", brand: "Pastry" },
  { id: "8", name: "Rye Bread", price: "$7.00", imageSrc: "http://img.b2bpic.net/free-photo/rye-bread_144627-13540.jpg", brand: "Bread" },
  { id: "9", name: "Macaron Assortment", price: "$12.00", imageSrc: "http://img.b2bpic.net/free-photo/macarons-assortment_144627-13511.jpg", brand: "Treat" },
  { id: "10", name: "Lemon Tart", price: "$5.00", imageSrc: "http://img.b2bpic.net/free-photo/lemon-tart_144627-13410.jpg", brand: "Treat" },
  { id: "11", name: "Chocolate Eclair", price: "$4.50", imageSrc: "http://img.b2bpic.net/free-photo/eclair_144627-13310.jpg", brand: "Treat" },
  { id: "12", name: "Focaccia", price: "$6.00", imageSrc: "http://img.b2bpic.net/free-photo/focaccia_144627-13420.jpg", brand: "Bread" },
  { id: "13", name: "Almond Croissant", price: "$4.50", imageSrc: "http://img.b2bpic.net/free-photo/almond-croissant_144627-13360.jpg", brand: "Pastry" },
  { id: "14", name: "Carrot Cake Slice", price: "$5.50", imageSrc: "http://img.b2bpic.net/free-photo/carrot-cake_144627-13450.jpg", brand: "Treat" },
  { id: "15", name: "Whole Wheat Loaf", price: "$6.50", imageSrc: "http://img.b2bpic.net/free-photo/whole-wheat-bread_144627-13320.jpg", brand: "Bread" },
  { id: "16", name: "Scone", price: "$3.50", imageSrc: "http://img.b2bpic.net/free-photo/scone_144627-13370.jpg", brand: "Pastry" },
  { id: "17", name: "Banana Bread", price: "$5.00", imageSrc: "http://img.b2bpic.net/free-photo/banana-bread_144627-13380.jpg", brand: "Bread" },
  { id: "18", name: "Cookie", price: "$2.50", imageSrc: "http://img.b2bpic.net/free-photo/cookie_144627-13390.jpg", brand: "Treat" },
  { id: "19", name: "Brioche", price: "$5.00", imageSrc: "http://img.b2bpic.net/free-photo/brioche_144627-13400.jpg", brand: "Bread" },
  { id: "20", name: "Berry Tart", price: "$6.00", imageSrc: "http://img.b2bpic.net/free-photo/berry-tart_144627-13430.jpg", brand: "Treat" },
];

export default function MenuPage() {
  return (
    <ThemeProvider>
      <ReactLenis root>
        <NavbarStyleApple
          brandName="Golden Crust Bakery"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Menu", id: "/menu" },
            { name: "About", id: "/about" },
          ]}
        />
        <div className="pt-24 pb-12">
          <ProductCardTwo
            title="Our Bakery Menu"
            description="Discover our wide selection of artisanal breads, delicate pastries, and sweet treats, all baked fresh daily in our ovens."
            gridVariant="four-items-2x2-equal-grid"
            animationType="slide-up"
            textboxLayout="default"
            products={menuItems}
            className="bg-pastel-pink/10"
          />
        </div>
        <FooterBaseCard
          logoText="Golden Crust Bakery"
          columns={[
            { title: "Menu", items: [{ label: "Cakes", href: "/menu" }, { label: "Pastries", href: "/menu" }, { label: "Breads", href: "/menu" }] },
            { title: "Support", items: [{ label: "Contact", href: "/contact" }, { label: "Order Tracking", href: "#" }, { label: "About Us", href: "/about" }] }
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}
