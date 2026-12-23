import type { CSSProperties, FC } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { Footer, Reveal } from "@/components";
import { CV_URL } from "@/constants/components";
import { projectMedia, projects } from "@/utils/datas";

const HERO_ALT =
  "Muhammad Rizki Al-Fathir working on a laptop at an outdoor café";

// Landscape crop on wide screens, the original portrait framing on phones.
const HeroPhoto: FC = () => {
  const common = { alt: HERO_ALT, sizes: "100vw", priority: true };
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    ...common,
    src: "/images/hero-desktop.jpg",
    width: 2268,
    height: 1600,
  });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    ...common,
    src: "/images/hero-mobile.jpg",
    width: 1080,
    height: 1920,
  });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} sizes="100vw" />
      <source srcSet={mobile} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element */}
      <img
        {...rest}
        className="parallax absolute inset-x-0 -top-[18%] h-full w-full object-cover object-right md:top-0 md:object-[72%_40%]"
      />
    </picture>
  );
};

const Hero: FC = () => (
  <header className="relative z-10 h-[100svh] min-h-[640px] overflow-hidden md:max-h-[900px]">
    <div className="absolute inset-0 [mask-image:linear-gradient(to_top,transparent_0,#000_30%)] md:[mask-image:linear-gradient(to_top,transparent_0,#000_34%)]">
      <HeroPhoto />
    </div>
    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,13,11,.5)_0%,rgba(14,13,11,.78)_36%,transparent_66%)] md:bg-[linear-gradient(to_top,transparent_0%,rgba(14,13,11,.66)_24%,rgba(14,13,11,.12)_56%,rgba(14,13,11,.28)_100%)]" />
    <div className="gutter absolute inset-x-0 bottom-28 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 md:bottom-12 md:gap-y-7">
      <h1 className="rise text-[clamp(2.875rem,7.4vw,7rem)] font-medium leading-[.94] tracking-[-0.045em]">
        Muhammad Rizki
        <br />
        Al-Fathir
      </h1>
      <div className="rise flex flex-[0_1_380px] flex-col gap-5 [animation-delay:120ms]">
        <p className="text-pretty text-lg leading-normal">
          Backend and ML engineer in Bandung. I build high-throughput data
          platforms, agentic AI pipelines, and full-stack apps.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/projects"
            className="pill bg-bone text-night hover:bg-white"
          >
            See projects
          </Link>
          <a
            href={CV_URL}
            target="_blank"
            rel="noreferrer"
            className="pill glass glass-thin hover:bg-white/20"
          >
            View CV
          </a>
        </div>
      </div>
    </div>
  </header>
);

const Ambient: FC<{ slug: string }> = ({ slug }) => (
  <Image
    src={projectMedia(slug).ambient}
    alt=""
    width={640}
    height={360}
    unoptimized
    className="drift absolute -left-[6%] -top-[7%] h-[112%] w-[112%] max-w-none opacity-75 blur-[64px] saturate-[1.3]"
  />
);

const SmallProject: FC<{
  slug: string;
  name: string;
  alt: string;
  focus: string;
  className: string;
  children: string;
}> = ({ slug, name, alt, focus, className, children }) => (
  <Reveal
    as="article"
    className={`relative min-w-[min(100%,300px)] ${className}`}
  >
    <Ambient slug={slug} />
    <Link
      href={`/projects#${slug}`}
      aria-label={`Open ${name}`}
      className="group relative z-10 block h-[clamp(230px,29vw,440px)] overflow-hidden rounded-[28px]"
    >
      <Image
        src={projectMedia(slug).image}
        alt={alt}
        fill
        sizes="(max-width: 860px) 92vw, 55vw"
        className="zoom object-cover"
        style={{ objectPosition: focus }}
      />
    </Link>
    <h2 className="relative z-10 mb-1.5 mt-[22px] text-[clamp(1.625rem,2.3vw,2rem)] font-medium leading-[1.15] tracking-[-0.025em]">
      {name}
    </h2>
    <p className="text-pretty relative z-10 max-w-[32em]">{children}</p>
  </Reveal>
);

const SelectedProjects: FC = () => (
  <section
    aria-label="Selected projects"
    className="gutter relative flex flex-col gap-[clamp(72px,9vw,136px)]"
  >
    <Reveal
      as="article"
      className="relative flex flex-col gap-x-[clamp(28px,3.4vw,52px)] gap-y-6 lg:flex-row lg:items-end"
    >
      <div className="relative lg:w-[62%]">
        <Ambient slug="tapera" />
        <Link
          href="/projects#tapera"
          tabIndex={-1}
          aria-hidden
          className="group relative z-10 block aspect-[1.95] overflow-hidden rounded-[28px]"
        >
          <Image
            src={projectMedia("tapera").image}
            alt=""
            fill
            sizes="(max-width: 1023px) 92vw, 58vw"
            className="zoom object-cover object-top"
          />
        </Link>
      </div>
      <div className="relative z-10 flex flex-1 flex-col items-start gap-3">
        <h2 className="text-[clamp(1.75rem,3.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.035em]">
          Tapera Risk Scoring
        </h2>
        <p className="text-pretty max-w-[32em]">
          Scores disaster and location risk for subsidized housing in Indonesia,
          lot by lot, before a mortgage is decided. I build the backend at
          Urbansolv.
        </p>
        <Link
          href="/projects#tapera"
          className="pill glass glass-thin mt-3 hover:bg-white/20"
        >
          Open project
        </Link>
      </div>
    </Reveal>

    <div className="flex flex-wrap gap-x-[clamp(24px,3vw,44px)] gap-y-[clamp(56px,6vw,72px)]">
      <SmallProject
        slug="purrstation"
        name="Purrstation"
        alt="Purrstation dashboard showing a live camera feed of a cat at the feeder"
        focus="0% 0"
        className="flex-[1.35_1_440px]"
      >
        Real-time monitoring for IoT cat feeders: device status, user insights,
        notifications, and admin tools for a subscription service.
      </SmallProject>
      <SmallProject
        slug="tenangin"
        name="Tenangin"
        alt="Tenangin landing page"
        focus="33% 0"
        className="flex-[1_1_320px]"
      >
        Mental health platform with a counselor chatbot and mood tracking. Gold
        medal, IICYMS 2025.
      </SmallProject>
    </div>

    <Link
      href="/projects"
      className="pill glass glass-thin relative z-10 self-center hover:bg-white/20"
    >
      All {projects.length} projects
    </Link>
  </section>
);

const STATEMENT: { text: string; href?: string }[] = [
  { text: "Right now I’m a backend engineer at" },
  { text: "Urbansolv,", href: "https://urbansolv.co.id/" },
  {
    text: "building REST APIs with NestJS and spatial data systems on PostGIS. Before that, event-driven pipelines on Kafka at",
  },
  { text: "Tritronik.", href: "https://www.tritronik.com/" },
];

// Lights up word by word as it is scrolled through.
const Statement: FC = () => {
  const words = STATEMENT.flatMap(({ text, href }) =>
    text.split(" ").map((word) => ({ word, href }))
  );
  return (
    <p className="lit gutter text-pretty relative max-w-[calc(21em+7rem)] py-[clamp(80px,11vw,168px)] text-[clamp(1.6875rem,3.6vw,3.25rem)] leading-[1.16] tracking-[-0.028em]">
      {words.map(({ word, href }, i) => (
        <span
          key={i}
          className="lit-word"
          style={{ "--at": i / words.length } as CSSProperties}
        >
          {href ? (
            <>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-2 underline-offset-[.14em]"
              >
                {word.slice(0, -1)}
              </a>
              {word.slice(-1)}
            </>
          ) : (
            word
          )}{" "}
        </span>
      ))}
    </p>
  );
};

const Home: FC = () => (
  <div className="relative overflow-clip">
    <Hero />
    <main className="relative">
      {/* The hero photo, flipped and blurred, spills its light down the page. */}
      <Image
        src="/images/hero-desktop.jpg"
        alt=""
        width={640}
        height={452}
        sizes="640px"
        className="absolute -left-[10%] -top-[260px] h-[1100px] w-[120%] max-w-none -scale-y-100 object-cover opacity-75 blur-[90px] brightness-[.55] saturate-[1.7] [mask-image:linear-gradient(to_top,#000_0%,transparent_92%)]"
      />
      <Statement />
      <SelectedProjects />
      <div className="h-[clamp(96px,13vw,200px)]" />
      <Footer intro="I’m open to work. Write to me at" />
    </main>
  </div>
);

export default Home;
