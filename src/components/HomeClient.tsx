"use client";

import { useState } from "react";
import { StudioPreloader } from "./StudioPreloader";
import { ScrollProgress } from "./ScrollProgress";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ServicesSection } from "./ServicesSection";
import { ShowcaseSection } from "./ShowcaseSection";
import { OwnerSection } from "./OwnerSection";
import { OrderForm } from "./OrderForm";
import { PaymentSection } from "./PaymentSection";
import { FaqSection } from "./FaqSection";
import { ReviewsSection } from "./ReviewsSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";
import { ChatWidget } from "./ChatWidget";

export function HomeClient() {
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState("");
  const [selectedService, setSelectedService] = useState("");

  const handlePickService = (platformName: string, serviceName?: string) => {
    setSelectedPlatform(platformName);
    setSelectedService(serviceName || "");
    const formEl = document.getElementById("orderform");
    formEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <StudioPreloader />
      <ScrollProgress />
      <Header onOpenChat={() => setChatOpen(true)} />
      <main>
        <Hero />
        <ServicesSection onPickService={handlePickService} />
        <ShowcaseSection onPickService={handlePickService} />
        <OwnerSection />
        <ReviewsSection />
        <OrderForm
          selectedPlatform={selectedPlatform}
          selectedService={selectedService}
          onPlatformChange={setSelectedPlatform}
          onServiceChange={setSelectedService}
        />
        <PaymentSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer onPickService={handlePickService} />
      <FloatingActions onOpenChat={() => setChatOpen(true)} />
      <ChatWidget open={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  );
}
