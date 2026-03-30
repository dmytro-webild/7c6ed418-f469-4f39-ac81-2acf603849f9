"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function ContactPage() {
  return (
    <ThemeProvider>
      <ReactLenis root>
        <NavbarStyleApple brandName="Golden Crust Bakery" navItems={[{name: "Home", id: "/"}, {name: "Contact", id: "/contact"}, {name: "Cart", id: "/cart"}]} />
        <ContactText 
            text="Get in touch with us! Whether you have questions about our cakes or need help with an order, we're here to help. Reach out through our contact form or visit our store."
            background={{ variant: "plain" }}
        />
        <FooterBaseCard columns={[]} logoText="Golden Crust Bakery" />
      </ReactLenis>
    </ThemeProvider>
  );
}