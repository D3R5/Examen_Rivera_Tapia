function Pagination({ currentPage, totalPages, setCurrentPage }) {
  return (
    <div className="flex justify-center flex-wrap gap-2 mt-8">
      {[...Array(totalPages)].map((_, index) => {
        const page = index + 1;

        return (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`
              min-w-[40px] px-4 py-2 rounded-lg
              text-sm font-medium
              transition-colors
              ${
                currentPage === page
                  ? "bg-blue-800 text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              }
            `}
          >
            {page}
          </button>
        );
      })}
    </div>
  );
}

export default Pagination;
