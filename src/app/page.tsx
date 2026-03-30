"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import LegalSection from '@/components/legal/LegalSection';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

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
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Menu",
          id: "/menu",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Golden Crust Bakery"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Freshly Baked Happiness Every Day"
      description="Artisan breads, decadent cakes, and delicate pastries baked with love, using the finest local ingredients."
      buttons={[
        {
          text: "Order Now",
          href: "/menu",
        },
        {
          text: "View Menu",
          href: "/menu",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg?_wi=1",
          imageAlt: "Fresh bread selection",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg?_wi=2",
          imageAlt: "Pastry counter closeup",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg?_wi=3",
          imageAlt: "Cake display aesthetic",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg?_wi=4",
          imageAlt: "Artisan bakery scene",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/buns-amidst-breakfast-food_23-2147798984.jpg?_wi=5",
          imageAlt: "Golden crust bread",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Chocolate Truffle Cake",
          price: "$25.00",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-chocolate-dessert-table_23-2148622288.jpg",
          brand: "Bakery",
        },
        {
          id: "2",
          name: "Black Forest Cake",
          price: "$22.00",
          rating: 5,
          reviewCount: "95",
          imageSrc: "http://img.b2bpic.net/free-photo/side-close-up-view-cake-appetizing-cake-with-chocolate-sauces-plate_140725-73968.jpg",
          brand: "Bakery",
        },
        {
          id: "3",
          name: "Red Velvet Cake",
          price: "$28.00",
          rating: 5,
          reviewCount: "150",
          imageSrc: "http://img.b2bpic.net/free-photo/half-top-view-red-raspberry-cake-baked-delicious-inside-plate-pink-desk_140725-49570.jpg",
          brand: "Bakery",
        },
        {
          id: "4",
          name: "Vanilla Cream Cake",
          price: "$20.00",
          rating: 4,
          reviewCount: "80",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-cake-concept_23-2148801159.jpg",
          brand: "Bakery",
        },
        {
          id: "5",
          name: "Pineapple Cake",
          price: "$21.00",
          rating: 4,
          reviewCount: "65",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-cake-slice-with-cream-fresh-apricots-inside-pink-plate-light-desk_140725-20416.jpg",
          brand: "Bakery",
        },
      ]}
      title="Signature Treats"
      description="Our handpicked selection of bakery favorites."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Alice Green",
          handle: "@alice",
          testimonial: "Best pastries in town! Always fresh and delicious.",
          imageSrc: "http://img.b2bpic.net/free-photo/teen-age-youth-style-self-expression-concept-portrait-positive-happy-teenage-girl-with-bob-pinkish-hairstyle-facial-piercing-relaxing-indoors_343059-3781.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Bob Miller",
          handle: "@bob",
          testimonial: "Their cakes are incredible, truly handcrafted perfection.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-woman-eating-piece-cake_171337-4068.jpg",
        },
        {
          id: "3",
          name: "Carla Swift",
          handle: "@carla",
          testimonial: "I visit every weekend for their artisan bread.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-image-happy-smiling-woman-enjoy-her-morning-french-breakfast-open-cafe-terrace-tasty-organic-food-holding-french-croissant-her-hand_291049-526.jpg?_wi=1",
        },
        {
          id: "4",
          name: "David Fox",
          handle: "@david",
          testimonial: "Amazing service and even better treats.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-women-coffee-shop_23-2148263259.jpg",
        },
        {
          id: "5",
          name: "Elena Ross",
          handle: "@elena",
          testimonial: "Golden Crust never disappoints, absolute quality.",
          imageSrc: "http://img.b2bpic.net/free-photo/teen-age-youth-style-self-expression-concept-portrait-positive-happy-teenage-girl-with-bob-pinkish-hairstyle-facial-piercing-relaxing-indoors_343059-3781.jpg?_wi=2",
        },
      ]}
      title="What Our Customers Say"
      description="See why our community loves our fresh bakes."
    />
  </div>

  <div id="legal" data-section="legal">
      <LegalSection />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Golden Crust Bakery"
      columns={[
        {
          title: "Menu",
          items: [
            {
              label: "Cakes",
              href: "/menu",
            },
            {
              label: "Pastries",
              href: "/menu",
            },
            {
              label: "Breads",
              href: "/menu",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "/contact",
            },
            {
              label: "Order Tracking",
              href: "#",
            },
            {
              label: "About Us",
              href: "/about",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Golden Crust Bakery"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
