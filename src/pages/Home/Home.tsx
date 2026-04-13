import { Container, Text, Button } from "@/components";
import { ArrowUpRightIcon, PaintBrushIcon } from "@phosphor-icons/react";
import { Link } from "react-router";

interface ExperienceItem {
  title: string;
  company: string;
  start: number;
  end?: number;
  image?: string;
  darkImage?: string;
  href: string;
}

const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    title: "Building the new standard for scientific research",
    company: "Consensus",
    start: 2024,
    image: "/consensus.png",
    darkImage: "/consensus_d.png",
    href: "https://consensus.app/",
  },
  {
    title: "All the best AI, in one place",
    company: "Poe",
    start: 2023,
    end: 2024,
    image: "/poe.png",
    darkImage: "/poe_d.png",
    href: "https://poe.com/",
  },
  {
    title: "Share and grow the world's knowledge",
    company: "Quora",
    start: 2020,
    end: 2024,
    image: "/quora.png",
    darkImage: "/quora_d.png",
    href: "https://quora.com/",
  },
  {
    title: "Empower everyone live more sustainably",
    company: "LiveGreen",
    start: 2019,
    end: 2020,
    image: "/livegreen.png",
    darkImage: "/livegreen_d.png",
    href: "https://livegreen.io/",
  },
];

export function Home() {
  return (
    <div>
      <Container size="sm">
        <section className="py-16">
          <Text as="h1" size="3xl" weight="semibold" leading="tight">
            Pablo Garcés
          </Text>
          <Text as="p" size="lg" leading="tight" className="mt-6">
            Product designer and design engineer based in San Francisco. I'm
            currently the Founding Designer at Consensus, an AI-powered platform
            for scientific research used by millions of researchers at Stanford,
            NASA, Pfizer, and many more.
          </Text>
          <Text as="p" size="lg" leading="tight" className="mt-4">
            Previously, I was at Quora/Poe. I have a CS background and love to
            operate at the seam of design and engineering.
          </Text>
          <Text as="p" size="lg" leading="tight" className="mt-4">
            You can find me at{" "}
            <a
              href="https://x.com/pgarcesss"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-dashed border-fg-muted"
            >
              @pgarcesss
            </a>
            ,{" "}
            <a
              href="https://www.linkedin.com/in/pablogarcesee/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-dashed border-fg-muted"
            >
              LinkedIn
            </a>
            , or reach me via email.
          </Text>
          <div className="mt-10 flex gap-2">
            <Button href="https://consensus.app/" target="_blank">
              Try Consensus <ArrowUpRightIcon size={16} />
            </Button>
            <Button
              href="https://drive.google.com/file/d/1EPzI17K9SpZATgPtq56Y4ieRtv04XWDA/view?usp=sharing"
              target="_blank"
              variant="secondary"
            >
              Résumé
              <ArrowUpRightIcon size={16} />
            </Button>
          </div>
        </section>
        <section className="py-16">
          <div className="mt-6">
            {EXPERIENCE_ITEMS.map((item) => (
              <Link to={item.href} key={item.title} target="_blank">
                <div className="border-t border-border relative cursor-pointer group">
                  <div className="z-10 relative flex items-center w-full py-6">
                    <picture className="w-16 h-16 shrink-0">
                      {item.darkImage && (
                        <source
                          srcSet={item.darkImage}
                          media="(prefers-color-scheme: dark)"
                        />
                      )}
                      <img
                        src={item.image}
                        alt={item.company}
                        className="w-16 h-16 rounded-3xl object-cover bg-bg-heavy/10 border border-b-2 border-border"
                      />
                    </picture>
                    <div className="flex flex-col w-full ml-6">
                      <Text as="p" family="sans" size="base" weight="medium">
                        {item.title}
                      </Text>
                      <div className="flex items-center gap-2 mt-2">
                        <Text as="p" weight="medium" size="base">
                          {item.company}
                        </Text>
                        <Text as="p" size="xs" color="muted" className="mt-0.5">
                          ·
                        </Text>
                        <Text
                          as="p"
                          family="mono"
                          size="xs"
                          color="muted"
                          weight="medium"
                          className="uppercase mt-0.5"
                        >
                          {item.start} - {item.end ? item.end : "Present"}
                        </Text>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-0 -left-4 -right-4 h-full rounded-2xl z-0 transition-all duration-200 group-hover:bg-bg-faint" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
