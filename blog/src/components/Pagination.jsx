import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-12 flex items-center justify-center gap-3">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#7654D6]/20 bg-white text-[#7654D6] transition hover:bg-[#7654D6] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={20} />
      </button>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`h-11 w-11 rounded-full text-sm font-semibold transition ${
              currentPage === page
                ? "bg-[#7654D6] text-white shadow-lg"
                : "border border-[#7654D6]/20 bg-white text-[#211B35] hover:bg-[#EEE9FC]"
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#7654D6]/20 bg-white text-[#7654D6] transition hover:bg-[#7654D6] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}