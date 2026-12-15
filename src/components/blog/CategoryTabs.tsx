// "use client";
// 
// export default function CategoryTabs({
//   categories,
//   active,
//   onChange,
// }: {
//   categories: string[];
//   active: string;
//   onChange: (category: string) => void;
// }) {
//   return (
//     <div
//       role="tablist"
//       className="flex gap-8 overflow-x-auto border-b border-brand-950/10">
//       {categories.map((category) => {
//         const isActive = category === active;
//         return (
//           <button
//             key={category}
//             role="tab"
//             aria-selected={isActive}
//             onClick={() => onChange(category)}
//             className={`-mb-px whitespace-nowrap border-b-2 pb-3 text-sm transition ${
//               isActive ?
//                 "border-brand-900 font-medium text-brand-950"
//               : "border-transparent text-gray-500 hover:text-brand-950"
//             }`}>
//             {category}
//           </button>
//         );
//       })}
//     </div>
//   );
// }

export {};
