import Container from "@/components/ui/Container";

const stories = [
  {
    quote:
      "Last year, when I came to Nigeria, finding somewhere to change my money was a struggle. I eventually had to withdraw a large amount of cash and carry it around with me. The frustrating part was I still got to places where they didn’t accept cash, so I had to find someone to help me transfer money or give cash to someone who could make the transfer for me. It became a whole money problem, and honestly, I wasn’t comfortable carrying cash around like that.",
    name: "Tomi",
    location: "Manchester",
  },
  {
    quote:
      "Sometimes, I just wanted to pay for something. But I had to transfer money from my account to someone else’s account first. Then came the waiting. Five minutes. Ten minutes. Sometimes longer. I couldn’t complete what I needed to do until the other person received the money. Having to stop and wait for a transfer every time was frustrating.",
    name: "David",
    location: "Rwanda",
  },
];

export default function Problem() {
  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <Container>
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
            <span className="h-1.5 w-1.5 rounded-sm bg-current" />
            The problem
          </span>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-brand-950 sm:text-4xl">
            Spending money in Nigeria shouldn’t feel like a struggle.
          </h2>
          <p className="text-sm text-gray-600 sm:text-base">
            Different people, different trips, the same frustration. These are
            the stories that made us build Enterra.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {stories.map((story, index) => (
            <figure
              key={story.name}
              className="flex flex-col justify-between gap-8 rounded-3xl bg-white p-8 sm:p-10">
              <div className="flex flex-col gap-5">
                <span className="text-sm font-semibold text-accent-dark">
                  Story {String(index + 1).padStart(2, "0")}
                </span>
                <blockquote className="text-base leading-relaxed text-brand-950 sm:text-lg">
                  “{story.quote}”
                </blockquote>
              </div>
              <figcaption className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-900 text-sm font-semibold text-white">
                  {story.name[0]}
                </span>
                <span className="flex flex-col">
                  <span className="font-medium text-brand-950">{story.name}</span>
                  <span className="text-sm text-gray-600">{story.location}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
