import { Search, X } from "lucide-react";

const categories = [
  "All",
  "Lifestyle",
  "Technology",
  "Travel",
  "Business",
  "Education",
  "Creativity",
];

export default function BlogFilter({
  search,
  setSearch,
  activeCategory,
  setActiveCategory,
}) {
  return (
    <div className="mb-12">
      {/* Search Input */}
      <div className="mx-auto mb-8 flex max-w-xl items-center gap-3 rounded-full border border-[#7654D6]/20 bg-white px-5 py-4 shadow-sm transition focus-within:border-[#7654D6]">
        <Search size={20} className="shrink-0 text-[#7654D6]" />

        <input
          type="text"
          placeholder="Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent text-sm text-[#211B35] outline-none placeholder:text-gray-400"
        />

        {search && (
          <button
            onClick={() => setSearch("")}
            className="text-gray-400 transition hover:text-[#7654D6]"
            aria-label="Clear search"
          >
            <X size={19} />
          </button>
        )}
      </div>

      {/* Category Buttons */}
      <div className="scrollbar-hide flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
              activeCategory === category
                ? "bg-[#7654D6] text-white shadow-lg shadow-[#7654D6]/20"
                : "border border-[#7654D6]/20 bg-white text-[#211B35] hover:border-[#7654D6] hover:text-[#7654D6]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}