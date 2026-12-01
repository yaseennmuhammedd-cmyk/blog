import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BlogFilter from "../components/BlogFilter";
import BlogSection from "../components/BlogSection";
import TrialSection from "../components/TrialSection";
import Footer from "../components/Footer";

import { useState } from "react";

export default function Homepage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="min-h-screen bg-[#F8F6FF]">
      <Navbar />

      <Hero />

      <section id="blog" className="px-5 py-16 md:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <span className="rounded-full bg-[#EEE9FC] px-4 py-2 text-sm font-semibold text-[#7654D6]">
              OUR BLOG
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#211B35] md:text-5xl">
              Explore Our Articles
            </h2>

            <p className="mt-4 max-w-2xl text-gray-500">
              Discover fresh ideas, helpful insights and inspiring stories
              from our writers.
            </p>
          </div>

          <BlogFilter
            search={search}
            setSearch={setSearch}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />

          <BlogSection
            search={search}
            activeCategory={activeCategory}
          />
        </div>
      </section>

      <TrialSection />
      <Footer />
    </div>
  );
}