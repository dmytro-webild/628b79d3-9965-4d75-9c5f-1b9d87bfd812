"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="fluid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",          id: "hero"},
        {
          name: "Assortiment",          id: "features"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="Mazar Supermarkt"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars"}}
      title="Welkom bij Mazar Supermarkt"
      description="Jouw vertrouwde supermarkt in Houthalen voor dagelijks vers brood, groenten, fruit en authentieke oosterse smaken."
      leftCarouselItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/autumnal-arrangement-fresh-vegetables_23-2148647893.jpg?_wi=1", imageAlt: "fresh organic vegetables and fruits"},
        { imageSrc: "http://img.b2bpic.net/free-photo/sliced-bun-cutting-board_23-2148229097.jpg", imageAlt: "freshly baked traditional bread loaf"},
      ]}
      rightCarouselItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/plate-cookies-cinnamon-sticks-star-anise-bowl-palm-marble-ground_140725-52799.jpg", imageAlt: "turkish baklava sweets box"},
        { imageSrc: "http://img.b2bpic.net/free-photo/stacked-breads-baker-shop_23-2147975213.jpg", imageAlt: "freshly baked traditional bread loaf"},
      ]}
      buttons={[
        {
          text: "Bekijk Assortiment",          href: "#products"},
      ]}
      marqueeItems={[
        { type: "text", text: "Vers Dagelijks"},
        { type: "text", text: "Halal Vlees"},
        { type: "text", text: "Oosterse Smaken"},
        { type: "text", text: "Zondag Open"},
        { type: "text", text: "Kwaliteit"},
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",          content: "Uw Buurtsupermarkt met Versheid als Prioriteit"},
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",          label: "Versheid",          title: "Dagelijks Vers",          items: [
            "Vers brood",            "Verse groenten",            "Vers fruit"],
        },
        {
          id: "f2",          label: "Authentiek",          title: "Authentieke Selectie",          items: [
            "Oosterse lekkernijen",            "Natuurlijke honing",            "Diverse specerijen"],
        },
        {
          id: "f3",          label: "Dranken",          title: "Kwaliteitsdranken",          items: [
            "Red Bull assortiment",            "Verse vruchtensappen",            "Ambachtelijke dranken"],
        },
      ]}
      title="Waarom Mazar Supermarkt?"
      description="Wij bieden de meest authentieke selectie aan voedsel en dranken voor u en uw gezin."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        { id: "p1", brand: "Mazar", name: "Dagelijks Vers Brood", price: "Dagelijks", rating: 5, reviewCount: "12", imageSrc: "http://img.b2bpic.net/free-photo/traditional-french-brioche-baked-concept-fresh-homemade-organic-brioche-bun-rustic-table-top-view-vertical-frame-closeup-selective-focus_166373-2345.jpg"},
        { id: "p2", brand: "Red Bull", name: "Energy Drink Selectie", price: "Vanaf €1.99", rating: 5, reviewCount: "25", imageSrc: "http://img.b2bpic.net/free-photo/three-colorful-smoothies-red-background_23-2148303033.jpg"},
        { id: "p3", brand: "Mazar", name: "Verse Groenten & Fruit", price: "Seizoensgebonden", rating: 5, reviewCount: "40", imageSrc: "http://img.b2bpic.net/free-photo/close-up-ripe-delicious-vegetables_23-2149082595.jpg"},
        { id: "p4", brand: "Mazar", name: "Vers Halal Vlees", price: "Variabel", rating: 5, reviewCount: "15", imageSrc: "http://img.b2bpic.net/free-photo/fresh-organic-chicken-meats-blue-plate-grey-table_114579-66154.jpg"},
        { id: "p5", brand: "Mazar", name: "Turkse Baklava", price: "Vanaf €5.00", rating: 5, reviewCount: "30", imageSrc: "http://img.b2bpic.net/free-photo/top-view-yummy-dessert-with-cookies-strawberrries-dark-grey-background-nut-biscuit-sweet-fruits-cookie-sugar_140725-121748.jpg"},
        { id: "p6", brand: "Dranken", name: "Exotische Fruitdranken", price: "Vanaf €2.49", rating: 5, reviewCount: "20", imageSrc: "http://img.b2bpic.net/free-photo/smoothie-fruits_23-2147717543.jpg"},
      ]}
      title="Onze Populaire Selectie"
      description="Ontdek onze zorgvuldig geselecteerde authentieke producten, verfrissende dranken en dagverse waren."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "pay1",          title: "Contactloos",          price: "Bancontact",          period: "in winkel",          features: [
            "Pinbetaling",            "Contactloos",            "Snel"],
          button: {
            text: "Bezoek ons"},
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-marble-halva-with-sunflower-seeds-cocoa-powder-honey_114579-9133.jpg"},
        {
          id: "pay2",          title: "Cash",          price: "Contant",          period: "in winkel",          features: [
            "Bankbiljetten",            "Muntgeld",            "Veilig"],
          button: {
            text: "Bezoek ons"},
          imageSrc: "http://img.b2bpic.net/free-photo/autumnal-arrangement-fresh-vegetables_23-2148647893.jpg?_wi=2"},
      ]}
      title="Betaalopties"
      description="Wij accepteren diverse betaalmethoden in onze winkel."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Mazar Supermarkt in Cijfers"
      tag="Statistieken"
      metrics={[
        { id: "m1", value: "100+", description: "Authentieke producten" },
        { id: "m2", value: "7/7", description: "Elke dag geopend" },
        { id: "m3", value: "10+", description: "Jaren ervaring" },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        { id: "t1", name: "Buurtbewoner", role: "Klant", testimonial: "Altijd vers brood en de beste authentieke producten in de regio!" },
        { id: "t2", name: "Regelmatige Bezoeker", role: "Klant", testimonial: "De beste plek voor authentieke Turkse producten in Houthalen." },
        { id: "t3", name: "Vaste Klant", role: "Klant", testimonial: "Zeer handig dat ze ook op zondag open zijn met een breed aanbod." },
      ]}
      title="Wat klanten zeggen"
      description="Onze klanten waarderen onze dagelijkse versheid en authentieke selectie."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        { id: "q1", title: "Wat zijn de openingstijden?", content: "Wij zijn 7 dagen per week geopend voor uw gemak." },
        { id: "q2", title: "Welke producten bieden jullie aan?", content: "Wij bieden verse groenten, fruit, halal vlees en authentieke oosterse producten en dranken." },
        { id: "q3", title: "Waar kan ik parkeren?", content: "Er is voldoende parkeergelegenheid rondom Sint-Trudo Plein 1." },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/autumnal-arrangement-fresh-vegetables_23-2148647893.jpg?_wi=3"
      mediaAnimation="slide-up"
      title="Veelgestelde Vragen"
      description="Heb je een vraag over onze winkel of producten?"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{ variant: "gradient-bars"}}
      text="Bezoek ons op Sint-Trudo Plein 1, 3530 Houthalen. Wij staan voor u klaar met dagvers aanbod en authentieke smaken. Neem contact op via 0489 88 62 55 of stuur een e-mail naar mazarsupermarkt@gmail.com."
      buttons={[
        { text: "Bekijk locatie op Google Maps", href: "https://www.google.com/maps/search/?api=1&query=Sint-Trudo+Plein+1,+3530+Houthalen"},
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Mazar Supermarkt"
      leftLink={{ text: "Over Ons", href: "#about"}}
      rightLink={{ text: "Contact", href: "#contact"}}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
