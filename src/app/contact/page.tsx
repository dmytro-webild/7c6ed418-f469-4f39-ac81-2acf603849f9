"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function ContactPage() {
  return (
    <ThemeProvider>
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
        <ContactSplit
          tag="Get in Touch"
          title="Contact Us"
          description="We'd love to hear from you. Reach out for inquiries or feedback."
          onSubmit={(email) => console.log("Submitted:", email)}
        />
        <FooterBaseCard 
          columns={[
            { title: "Navigation", items: [{ label: "Home", href: "/" }, { label: "Menu", href: "/menu" }] },
            { title: "Company", items: [{ label: "About", href: "/about" }, { label: "Contact", href: "/contact" }] }
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}