import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "motion/react";

import {
  ArrowUpRight,
  Clock,
  RefreshCw,
  BookOpen,
  AlertCircle,
} from "lucide-react";

import Pagination from "./Pagination";

const categories = [
  "Lifestyle",
  "Technology",
  "Travel",
  "Business",
  "Education",
  "Creativity",
];

const postsPerPage = 9;

export default function BlogSection({
  search = "",
  activeCategory = "All",
}) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const [postsResponse, usersResponse] = await Promise.all([
        axios.get("https://jsonplaceholder.typicode.com/posts"),
        axios.get("https://jsonplaceholder.typicode.com/users"),
      ]);

      const formattedPosts = postsResponse.data.map((post, index) => {
        const author = usersResponse.data.find(
          (user) => user.id === post.userId
        );

        return {
          ...post,
          author: author?.name || "Unknown Author",
          email: author?.email || "",
          category: categories[index % categories.length],
          image: `https://picsum.photos/seed/dailyjournal${post.id}/700/450`,
          readTime: `${Math.floor(post.body.length / 100) + 3} min read`,
        };
      });

      setPosts(formattedPosts);
    } catch (err) {
      setError("Unable to load articles. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, activeCategory]);

  const filteredPosts = posts.filter((post) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      post.title.toLowerCase().includes(searchValue) ||
      post.body.toLowerCase().includes(searchValue) ||
      post.author.toLowerCase().includes(searchValue);

    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const startIndex = (currentPage - 1) * postsPerPage;

  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  return (
    <section id="blog" className="bg-[#F8F6FF] px-5 py-20 md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-4 inline-block rounded-full bg-[#EEE9FC] px-4 py-2 text-sm font-semibold text-[#7654D6]">
              OUR JOURNAL
            </span>

            <h2 className="text-3xl font-bold text-[#211B35] md:text-5xl">
              Explore Our Latest Stories
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-gray-500">
              Discover fresh perspectives, useful insights, and inspiring
              stories from different corners of life.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-[#7654D6]">
            <BookOpen size={20} />
            {filteredPosts.length} Articles
          </div>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-64 flex-col items-center justify-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#EEE9FC] border-t-[#7654D6]" />

            <p className="font-medium text-[#211B35]">
              Loading articles...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex min-h-64 flex-col items-center justify-center text-center">
            <AlertCircle size={45} className="mb-4 text-red-500" />

            <h3 className="text-xl font-bold text-[#211B35]">
              Something went wrong
            </h3>

            <p className="mt-2 text-gray-500">{error}</p>

            <button
              onClick={fetchPosts}
              className="mt-6 flex items-center gap-2 rounded-full bg-[#7654D6] px-6 py-3 font-semibold text-white transition hover:bg-[#6040BE]"
            >
              <RefreshCw size={18} />
              Try Again
            </button>
          </div>
        )}

        {/* Blog Cards */}
        {!loading && !error && (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory}-${search}-${currentPage}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
              >
                {currentPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    whileHover={{ y: -8 }}
                    className="group overflow-hidden rounded-3xl border border-[#EEE9FC] bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#7654D6] shadow-sm">
                        {post.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="mb-4 flex items-center justify-between gap-3 text-xs text-gray-400">
                        <span>By {post.author}</span>

                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-7 text-[#211B35] transition-colors group-hover:text-[#7654D6]">
                        {post.title}
                      </h3>

                      <p className="mb-6 line-clamp-3 text-sm leading-6 text-gray-500">
                        {post.body}
                      </p>

                      <div className="flex items-center justify-between border-t border-[#EEE9FC] pt-5">
                        <span className="text-xs font-medium text-gray-400">
                          Article #{post.id}
                        </span>

                        <Link
                          to={`/blog/${post.id}`}
                          className="flex items-center gap-2 text-sm font-bold text-[#7654D6] transition hover:text-[#6040BE]"
                        >
                          Read Article
                          <ArrowUpRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                          />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Empty State */}
            {filteredPosts.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl bg-white px-6 py-16 text-center"
              >
                <BookOpen
                  size={45}
                  className="mx-auto mb-4 text-[#7654D6]"
                />

                <h3 className="text-xl font-bold text-[#211B35]">
                  No articles found
                </h3>

                <p className="mt-2 text-gray-500">
                  Try another search or select a different category.
                </p>
              </motion.div>
            )}

            {/* Pagination */}
            {filteredPosts.length > postsPerPage && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-14"
              >
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  );
}