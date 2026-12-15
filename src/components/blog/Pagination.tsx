// "use client";
// 
// import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
// 
// export default function Pagination({
//   currentPage,
//   totalPages,
//   onPageChange,
// }: {
//   currentPage: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
// }) {
//   // Simple fixed pattern matching the reference (1, 2, 3, …, next).
//   // For real pagination beyond ~4 pages, swap this for a sliding-window
//   // algorithm that also lets the user jump to the last page.
//   const visiblePages = Array.from({ length: Math.min(3, totalPages) }, (_, i) => i + 1);
//   const hasMore = totalPages > visiblePages.length;
// 
//   return (
//     <nav
//       aria-label="Pagination"
//       className="flex items-center justify-center gap-2">
//       <button
//         type="button"
//         aria-label="Previous page"
//         disabled={currentPage === 1}
//         onClick={() => onPageChange(currentPage - 1)}
//         className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-950/10 text-brand-950 transition hover:bg-brand-950/5 disabled:pointer-events-none disabled:opacity-30">
//         <HiChevronLeft size={18} />
//       </button>
// 
//       {visiblePages.map((page) => (
//         <button
//           key={page}
//           type="button"
//           aria-current={page === currentPage ? "page" : undefined}
//           onClick={() => onPageChange(page)}
//           className={`flex h-10 w-10 items-center justify-center rounded-full text-sm transition ${
//             page === currentPage ? "bg-brand-900 text-white" : "text-brand-950 hover:bg-brand-950/5"
//           }`}>
//           {page}
//         </button>
//       ))}
// 
//       {hasMore && <span className="px-1 text-gray-400">…</span>}
// 
//       <button
//         type="button"
//         aria-label="Next page"
//         disabled={currentPage === totalPages}
//         onClick={() => onPageChange(currentPage + 1)}
//         className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-950/10 text-brand-950 transition hover:bg-brand-950/5 disabled:pointer-events-none disabled:opacity-30">
//         <HiChevronRight size={18} />
//       </button>
//     </nav>
//   );
// }

export {};
