"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';

export default function LandingPage() {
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
        <div id="nav" data-section="nav">
          <NavbarStyleApple
            brandName="Golden Crust Bakery"
            navItems={[
              { name: "Home", id: "/" },
              { name: "Menu", id: "/products" },
              { name: "Gallery", id: "/gallery" },
              { name: "Contact", id: "/contact" },
            ]}
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroBillboardCarousel
            background={{ variant: "gradient-bars" }}
            title="Warmth in Every Bite"
            description="Artisan breads, decadent cakes, and delicate pastries baked daily with the finest local ingredients."
            buttons={[
              { text: "Order Now", href: "/products" },
              { text: "View Gallery", href: "/gallery" },
            ]}
            mediaItems={[
              { imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg", imageAlt: "Fresh bread selection" },
              { imageSrc: "http://img.b2bpic.net/free-photo/top-view-chocolate-dessert-table_23-2148622288.jpg", imageAlt: "Pastry counter" },
              { imageSrc: "http://img.b2bpic.net/free-photo/side-close-up-view-cake-appetizing-cake-with-chocolate-sauces-plate_140725-73968.jpg", imageAlt: "Cake display" },
            ]}
          />
        </div>

        <div id="products" data-section="products">
          <ProductCardTwo
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="uniform-all-items-equal"
            useInvertedBackground={false}
            title="Online Ordering"
            description="Browse our daily selection and order your favorites for pickup or delivery."
            products={[
              { id: "1", name: "Chocolate Truffle Cake", price: "$25.00", rating: 5, reviewCount: "120", imageSrc: "http://img.b2bpic.net/free-photo/top-view-chocolate-dessert-table_23-2148622288.jpg", brand: "Bakery" },
              { id: "2", name: "Black Forest Cake", price: "$22.00", rating: 5, reviewCount: "95", imageSrc: "http://img.b2bpic.net/free-photo/side-close-up-view-cake-appetizing-cake-with-chocolate-sauces-plate_140725-73968.jpg", brand: "Bakery" },
              { id: "3", name: "Red Velvet Cake", price: "$28.00", rating: 5, reviewCount: "150", imageSrc: "http://img.b2bpic.net/free-photo/half-top-view-red-raspberry-cake-baked-delicious-inside-plate-pink-desk_140725-49570.jpg", brand: "Bakery" },
              { id: "4", name: "Vanilla Cream Cake", price: "$20.00", rating: 4, reviewCount: "80", imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-cake-concept_23-2148801159.jpg", brand: "Bakery" },
            ]}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardSix
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={true}
            title="Our Gallery"
            description="A glimpse into the heart of our kitchen and our daily creations."
            testimonials={[
              { id: "1", name: "Artisan Breads", handle: "Golden Crust", testimonial: "Freshly baked every morning.", imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg" },
              { id: "2", name: "Pastry Showcase", handle: "Golden Crust", testimonial: "Delicate textures and rich flavors.", imageSrc: "http://img.b2bpic.net/free-photo/close-up-image-happy-smiling-woman-enjoy-her-morning-french-breakfast-open-cafe-terrace-tasty-organic-food-holding-french-croissant-her-hand_291049-526.jpg" },
              { id: "3", name: "Cake Perfection", handle: "Golden Crust", testimonial: "Crafted for special moments.", imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-cake-slice-with-cream-fresh-apricots-inside-pink-plate-light-desk_140725-20416.jpg" },
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBaseCard
            logoText="Golden Crust Bakery"
            columns={[
              { title: "Bakery", items: [{ label: "Order Online", href: "/products" }, { label: "Gallery", href: "/gallery" }] },
              { title: "Contact", items: [{ label: "Order Tracking", href: "#" }, { label: "Support", href: "/contact" }] }
            ]}
            copyrightText="© 2025 Golden Crust Bakery"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}