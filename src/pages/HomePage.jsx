import React from "react";
import { MainLayout } from "../layouts/MainLayout";
import { FloatingWhatsApp } from "../components/layout/FloatingWhatsApp";
import { Hero } from "../components/sections/Hero";
import { Services } from "../components/sections/Services";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { Process } from "../components/sections/Process";
import { PricingPackages } from "../components/sections/PricingPackages";
import { Testimonials } from "../components/sections/Testimonials";
import { Faq } from "../components/sections/Faq";
import { BookingForm } from "../components/forms/BookingForm";
import { PriceCalculator } from "../components/forms/PriceCalculator";
import { ChennaiCoverage } from "../components/sections/ChennaiCoverage";
import { ContactSection } from "../components/sections/ContactSection";
import { GoogleMapsSection } from "../components/sections/GoogleMapsSection";

export default function HomePage() {
  return (
    <MainLayout>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Process />
      <PricingPackages />
      <Testimonials />
      <Faq />
      <BookingForm />
      <PriceCalculator />
      <ChennaiCoverage />
      <ContactSection />
      <GoogleMapsSection />
      <FloatingWhatsApp />
    </MainLayout>
  );
}
