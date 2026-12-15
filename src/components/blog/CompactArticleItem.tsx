// import Image from "next/image";
// import Link from "next/link";
// import type { BlogPost } from "@/lib/blog-data";
// import PostMeta from "./PostMeta";
// 
// export default function CompactArticleItem({ post }: { post: BlogPost }) {
//   return (
//     <Link
//       href={`/blog/${post.slug}`}
//       className="flex items-start gap-4 border-b border-brand-950/10 pb-5 last:border-0 last:pb-0">
//       <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24">
//         <Image
//           src={post.image}
//           alt={post.imageAlt}
//           fill
//           sizes="96px"
//           className="object-cover"
//         />
//       </div>
//       <div className="flex flex-col gap-1.5 pt-1">
//         <p className="line-clamp-2 text-sm font-medium leading-snug text-brand-950 sm:text-base">
//           {post.title}
//         </p>
//         <PostMeta
//           date={post.date}
//           readTime={post.readTime}
//           className="text-xs"
//         />
//       </div>
//     </Link>
//   );
// }

export {};
