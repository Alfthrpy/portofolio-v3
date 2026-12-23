import type { FC } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { Footer } from "@/components";
import { CV_URL } from "@/constants/components";
import { projectMedia } from "@/utils/datas";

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
        className="absolute inset-x-0 -top-[18%] h-full w-full object-cover object-right [mask-image:linear-gradient(to_top,transparent_0,#000_34%)] md:top-0 md:object-[72%_40%]"
      />
    </picture>
  );
};

const Hero: FC = () => (
  <header className="relative z-10 h-[100svh] min-h-[640px] overflow-hidden md:max-h-[900px]">
    <HeroPhoto />
    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,13,11,.5)_0%,rgba(14,13,11,.78)_36%,transparent_66%)] md:bg-[linear-gradient(to_top,transparent_0%,rgba(14,13,11,.66)_24%,rgba(14,13,11,.12)_56%,rgba(14,13,11,.28)_100%)]" />
    <div className="gutter absolute inset-x-0 bottom-28 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 md:bottom-12 md:gap-y-7">
      <h1 className="text-[clamp(2.875rem,7.4vw,7rem)] font-medium leading-[.94] tracking-[-0.045em]">
        Muhammad Rizki
        <br />
        Al-Fathir
      </h1>
      <div className="flex flex-[0_1_380px] flex-col gap-5">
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
    className="absolute -left-[6%] -top-[7%] h-[112%] w-[112%] max-w-none opacity-75 blur-[64px] saturate-[1.3]"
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
  <article className={`relative min-w-[min(100%,300px)] ${className}`}>
    <Ambient slug={slug} />
    <Link
      href={`/projects#${slug}`}
      aria-label={`Open ${name}`}
      className="relative z-10 block h-[clamp(230px,29vw,440px)] overflow-hidden rounded-[28px]"
    >
      <Image
        src={projectMedia(slug).image}
        alt={alt}
        fill
        sizes="(max-width: 860px) 92vw, 55vw"
        className="object-cover"
        style={{ objectPosition: focus }}
      />
    </Link>
    <h2 className="relative z-10 mb-1.5 mt-[22px] text-[clamp(1.625rem,2.3vw,2rem)] font-medium leading-[1.15] tracking-[-0.025em]">
      {name}
    </h2>
    <p className="relative z-10 max-w-[32em] text-pretty">{children}</p>
  </article>
);

const SelectedProjects: FC = () => (
  <section
    aria-label="Selected projects"
    className="gutter relative flex flex-col gap-[clamp(72px,9vw,136px)]"
  >
    <article className="relative">
      <Ambient slug="purrstation" />
      <div className="relative z-10 aspect-[1.95] overflow-hidden rounded-[28px]">
        <Image
          src={projectMedia("purrstation").image}
          alt="Purrstation dashboard showing a live camera feed of a cat at the feeder"
          fill
          sizes="92vw"
          className="object-cover object-top"
        />
        <Link
          href="/projects#purrstation"
          className="pill glass absolute bottom-3 right-3 hover:bg-black/70 md:bottom-5 md:right-5"
        >
          Open project
        </Link>
      </div>
      <div className="relative z-10 flex flex-wrap justify-between gap-x-12 gap-y-2 pt-6">
        <h2 className="text-[clamp(1.75rem,3vw,2.625rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          Purrstation
        </h2>
        <p className="flex-[0_1_480px] text-pretty">
          Real-time monitoring for IoT cat feeders: device status, user
          insights, notifications, and admin tools for a subscription service.
        </p>
      </div>
    </article>

    <div className="flex flex-wrap gap-x-[clamp(24px,3vw,44px)] gap-y-[clamp(56px,6vw,72px)]">
      <SmallProject
        slug="tenangin"
        name="Tenangin"
        alt="Tenangin landing page"
        focus="33% 0"
        className="flex-[1.35_1_440px]"
      >
        Mental health platform with a counselor chatbot and mood tracking. Gold
        medal, IICYMS 2025.
      </SmallProject>
      <SmallProject
        slug="searchmantic"
        name="Searchmantic Hadits"
        alt="Searchmantic Hadits search results"
        focus="50% 0"
        className="flex-[1_1_320px]"
      >
        A semantic search engine that helps people find hadith quickly and
        accurately.
      </SmallProject>
    </div>

    <Link
      href="/projects"
      className="pill glass glass-thin relative z-10 self-center hover:bg-white/20"
    >
      All 12 projects
    </Link>
  </section>
);

const Home: FC = () => (
  <div className="relative overflow-hidden">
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
      <p className="gutter relative max-w-[calc(21em+7rem)] text-pretty py-[clamp(80px,11vw,168px)] text-[clamp(1.6875rem,3.6vw,3.25rem)] leading-[1.16] tracking-[-0.028em]">
        Right now I’m a backend engineer at{" "}
        <a
          href="https://urbansolv.co.id/"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-2 underline-offset-[.14em]"
        >
          Urbansolv
        </a>
        , building REST APIs with NestJS and spatial data systems on PostGIS.
        Before that, event-driven pipelines on Kafka at{" "}
        <a
          href="https://www.tritronik.com/"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-2 underline-offset-[.14em]"
        >
          Tritronik
        </a>
        .
      </p>
      <SelectedProjects />
      <div className="h-[clamp(96px,13vw,200px)]" />
      <Footer intro="I’m open to work. Write to me at" />
    </main>
  </div>
);

export default Home;
