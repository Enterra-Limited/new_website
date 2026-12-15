// export type BlogSection = {
//   heading?: string;
//   body: string;
// };
// 
// export type BlogPost = {
//   slug: string;
//   title: string;
//   excerpt: string;
//   category: string;
//   date: string;
//   readTime: string;
//   image: string;
//   imageAlt: string;
//   sections: BlogSection[];
// };
// 
// export const blogCategories = [
//   "All",
//   "Travel Guides",
//   "Money & Payments",
//   "Things to Do",
//   "Enterra Updates",
// ];
// 
// const placeholderImages = [
//   { src: "/guy-with-glass.jpg", alt: "Woman checking her phone by a window" },
//   { src: "/lady-with-green-pant.png", alt: "Man laughing on the beach holding a beach ball" },
//   { src: "/home-hero-banner.webp", alt: "Woman laughing outdoors holding an iced drink" },
//   { src: "/guy-with-bike.jpg", alt: "Man relaxing on a sofa checking his phone" },
// ];
// 
// const detailedSections: BlogSection[] = [
//   {
//     body: "A great launch does more than generate buzz. Learn how to turn your next product reveal into a high-impact event that captures attention, engages your audience, and drives measurable outcomes.",
//   },
//   {
//     heading: "Not setting a clear budget",
//     body: "A great launch does more than generate buzz. Learn how to turn your next product reveal into a high-impact event that captures attention, engages your audience, and drives measurable outcomes.",
//   },
//   {
//     heading: "Skipping proper documentation checks",
//     body: "Many buyers start house hunting without understanding what they can truly afford. Factor in hidden costs like legal fees, maintenance, and taxes — not just the listing price.",
//   },
//   {
//     heading: "Letting emotions drive decisions",
//     body: "Many buyers start house hunting without understanding what they can truly afford. Factor in hidden costs like legal fees, maintenance, and taxes — not just the listing price.",
//   },
//   {
//     heading: "Ignoring location factors",
//     body: "Many buyers start house hunting without understanding what they can truly afford. Factor in hidden costs like legal fees, maintenance, and taxes — not just the listing price.",
//   },
//   {
//     heading: "Not working with professionals",
//     body: "Trying to navigate the process alone can be risky. Agents, lawyers, and surveyors help you avoid costly mistakes and protect your investment.",
//   },
// ];
// 
// const defaultSections: BlogSection[] = [
//   {
//     body: "Practical tips to help you prepare, arrive, and settle in with confidence — everything you need before your trip to Nigeria.",
//   },
//   {
//     heading: "What to expect when you land",
//     body: "From currency exchange to getting a local SIM, here's what first-time visitors and returning members of the diaspora should know before touching down.",
//   },
// ];
// 
// const titleVariants = [
//   "What to know before travelling to Nigeria",
//   "Everything you need to know before and during your trip.",
//   "Discover places to visit, things to experience, and ways to make the most of your trip",
// ];
// 
// function buildPost(index: number): BlogPost {
//   const image = placeholderImages[index % placeholderImages.length];
//   const category = blogCategories[(index % (blogCategories.length - 1)) + 1];
//   const title = index === 0 ? titleVariants[2] : titleVariants[index % titleVariants.length];
// 
//   return {
//     slug: `post-${index + 1}`,
//     title,
//     excerpt:
//       "Practical tips to help you prepare, arrive, and settle in with confidence. Practical tips to help you prepare, arrive, and settle in with confidence.",
//     category,
//     date: "Feb 20",
//     readTime: "2 mins read",
//     image: image.src,
//     imageAlt: image.alt,
//     sections: index === 0 ? detailedSections : defaultSections,
//   };
// }
// 
// export const blogPosts: BlogPost[] = Array.from({ length: 20 }, (_, i) => buildPost(i));
// 
// export function getPostBySlug(slug: string) {
//   return blogPosts.find((post) => post.slug === slug);
// }
// 
// export function getRelatedPosts(slug: string, limit = 3) {
//   return blogPosts.filter((post) => post.slug !== slug).slice(0, limit);
// }

export {};
