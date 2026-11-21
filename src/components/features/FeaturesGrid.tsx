import { FaApple, FaGooglePlay } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { features } from "@/lib/features-data";
import FeatureCard from "./FeatureCard";
import FeatureImage from "./FeatureImage";

const GROUP_SIZE = 3;

function chunk<T>(items: T[], size: number): T[][] {
  const groups: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

export default function FeaturesGrid() {
  const groups = chunk(features, GROUP_SIZE);

  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
              <span className="h-1.5 w-1.5 rounded-sm bg-current" />
              Your app & card
            </span>
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-brand-950 sm:text-4xl">
              A Naira card without
              <br />
              the banking runaround.
            </h2>
          </div>

          <div className="flex max-w-md flex-col gap-4">
            <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
              Get a physical Naira card designed for people coming into Nigeria. Have it delivered
              to your chosen Nigerian airport or address, then pay at POS, online and withdraw cash
              from supported ATMs — all from one account.
            </p>
            <Button
              href="#get-app"
              variant="primary"
              className="w-fit bg-accent text-white">
              Get Enterra App
              <span className="flex items-center gap-2.5 divider-x divide-white border-white/20 pl-3">
                <FaGooglePlay size={20} />
                <FaApple size={23} />
              </span>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {groups.map((group, groupIndex) => (
            <div
              key={groupIndex}
              className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-3">
                {group.map((feature) => (
                  <FeatureCard
                    key={feature.title}
                    feature={feature}
                  />
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {group.map((feature) => (
                  <FeatureImage
                    key={feature.title}
                    feature={feature}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
