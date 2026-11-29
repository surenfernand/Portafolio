import type { Metadata } from "next";
import { HomeHero } from "@/components/home-hero";
import {
  HomeCta,
  HomeFaq,
  HomeProcess,
  HomeQuote,
  HomeServices,
  HomeTrust,
  HomeWhy,
  HomeWork,
} from "@/components/home-sections";
import "./home.css";

export const metadata: Metadata = {
  title: "Web Loom Zone — Digital experiences built around your business",
  description:
    "Web Loom Zone creates thoughtful websites, online stores and custom software for ambitious businesses in Sri Lanka and beyond.",
};

export default function Page() {
  return (
    <main className="home" id="top">
      <HomeHero />
      <HomeTrust />
      <HomeServices />
      <HomeProcess />
      <HomeWork />
      <HomeWhy />
      <HomeQuote />
      <HomeFaq />
      <HomeCta />
    </main>
  );
}