"use client";

import { useMemo, useState } from "react";
import Container from "@/components/ui/Container";
import Banner from "@/components/sections/Banner";
import ArticleCard from "@/components/blog/ArticleCard";
import CompactArticleItem from "@/components/blog/CompactArticleItem";
import CategoryTag from "@/components/blog/CategoryTag";
import CategoryTabs from "@/components/blog/CategoryTabs";
import Pagination from "@/components/blog/Pagination";
import { blogPosts, blogCategories } from "@/lib/blog-data";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const PAGE_SIZE = 9;

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);

  const featured = blogPosts[0];
  const sidebarPosts = blogPosts.slice(1, 5);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return blogPosts;
    return blogPosts.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setPage(1);
  };

  return (
    <>
      <Navbar />
      <section className="bg-cream-100 pb-20 pt-16 sm:pt-20 mt-20">
        <Container className="flex flex-col gap-14">
          <div className="flex flex-col gap-4">
            <CategoryTag label="Tips, guides, and insights" />
            <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-brand-950 sm:text-4xl">
              Tips, guides, and insights <br /> for your journey to Nigeria.
            </h1>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <ArticleCard
              post={featured}
              variant="featured"
            />
            <div className="flex flex-col gap-5">
              {sidebarPosts.map((post) => (
                <CompactArticleItem
                  key={post.slug}
                  post={post}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-10">
            <CategoryTabs
              categories={blogCategories}
              active={activeCategory}
              onChange={handleCategoryChange}
            />

            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {paginated.map((post) => (
                <ArticleCard
                  key={post.slug}
                  post={post}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            )}
          </div>
        </Container>
      </section>

      <Banner />
      <Footer />
    </>
  );
}
