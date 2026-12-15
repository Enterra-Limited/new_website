// import Image from "next/image";
// import Link from "next/link";
// import type { BlogPost } from "@/lib/blog-data";
// import CategoryTag from "./CategoryTag";
// import PostMeta from "./PostMeta";
// 
// export default function ArticleCard({
//   post,
//   variant = "grid",
// }: {
//   post: BlogPost;
//   variant?: "grid" | "featured";
// }) {
//   const isFeatured = variant === "featured";
// 
//   return (
//     <Link
//       href={`/blog/${post.slug}`}
//       className={`group flex flex-col ${isFeatured ? "gap-6" : "gap-4"}`}>
//       <div
//         className={`relative overflow-hidden rounded-2xl ${
//           isFeatured ? "aspect-video" : "aspect-4/3"
//         }`}>
//         <Image
//           src={post.image}
//           alt={post.imageAlt}
//           fill
//           sizes={isFeatured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
//           className="object-cover object-center transition duration-300 group-hover:scale-105"
//         />
//       </div>
//       <div className="flex flex-col gap-2">
//         <CategoryTag label={post.category} />
//         <h3
//           className={
//             isFeatured ?
//               "text-2xl font-semibold text-brand-950 sm:text-3xl"
//             : "font-semibold text-brand-950"
//           }>
//           {post.title}
//         </h3>
//         <p
//           className={
//             isFeatured ?
//               "text-sm leading-relaxed text-gray-600 sm:text-base"
//             : "line-clamp-2 text-sm text-gray-600"
//           }>
//           {post.excerpt}
//         </p>
//         <PostMeta
//           date={post.date}
//           readTime={post.readTime}
//         />
//       </div>
//     </Link>
//   );
// }

export {};
