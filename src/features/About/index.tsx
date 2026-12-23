import type { FC } from "react";
import Image from "next/image";
import { Footer, Reveal } from "@/components";
import { CV_URL, EMAIL } from "@/constants/components";
import {
  certificates,
  education,
  goldMedals,
  otherAwards,
  work,
  type Entry,
} from "./data";
import { stack } from "./stack";

const Org: FC<{ entry: Entry }> = ({ entry }) =>
  entry.url ? (
    <a
      href={entry.url}
      target="_blank"
      rel="noreferrer"
      className="link text-umber"
    >
      {entry.org}
    </a>
  ) : (
    <>{entry.org}</>
  );

const EntryBlock: FC<{ entry: Entry; className?: string }> = ({
  entry,
  className = "",
}) => (
  <article className={className}>
    <h3 className="text-xl font-medium leading-[1.3] tracking-[-0.015em]">
      {entry.title}
    </h3>
    <p className="mb-2 mt-0.5 text-base text-umber-soft">
      <Org entry={entry} />, {entry.date}
    </p>
    <p className="text-pretty text-base leading-normal">{entry.body}</p>
  </article>
);

const Hero: FC = () => (
  <header className="relative flex flex-col justify-end md:min-h-[min(820px,100vh)]">
    <Image
      src="/images/portrait.jpg"
      alt="Portrait of Muhammad Rizki Al-Fathir"
      width={1900}
      height={1701}
      priority
      sizes="(max-width: 1005px) 200vw, 1005px"
      className="absolute right-0 top-0 h-[min(100%,820px)] w-[min(100%,1005px)] object-cover object-[62%_20%] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent_0,#000_34%),linear-gradient(to_top,transparent_0,#000_26%)]"
    />
    <div className="gutter relative flex max-w-[760px] flex-col gap-6 pb-12 pt-[max(120px,calc(570px-25vw))]">
      <h1 className="rise text-balance text-[clamp(2.5rem,5vw,4.625rem)] font-medium leading-[.98] tracking-[-0.045em]">
        Backend by day, machine learning since semester two.
      </h1>
      <p className="rise text-pretty max-w-[29em] text-[19px] leading-[1.48] [animation-delay:90ms]">
        I’m Muhammad Rizki Al-Fathir, an Informatics Engineering graduate based
        in Bandung. I build REST APIs, event-driven pipelines, and agentic AI
        systems, and I can take an app all the way to the interface.
      </p>
      <div className="rise flex flex-wrap gap-2.5 [animation-delay:180ms]">
        <a
          href={CV_URL}
          target="_blank"
          rel="noreferrer"
          className="pill bg-umber text-[#f8f2ea] hover:bg-black"
        >
          View CV
        </a>
        <a
          href={`mailto:${EMAIL}`}
          className="pill glass-light hover:bg-white/60"
        >
          Email me
        </a>
      </div>
    </div>
  </header>
);

const Work: FC = () => (
  <section className="flex flex-wrap gap-x-8 gap-y-6">
    <h2 className="heading flex-[1_1_200px]">Work</h2>
    <div className="min-w-0 flex-[4_1_min(100%,640px)] divide-y divide-umber/20">
      {work.map((entry) => (
        <Reveal
          as="article"
          key={entry.title}
          className="flex flex-wrap gap-x-8 gap-y-1.5 py-6 first:pt-1.5"
        >
          <div className="flex-[1_1_250px]">
            <h3 className="text-[22px] font-medium leading-tight tracking-[-0.02em]">
              {entry.title}
            </h3>
            <p className="mt-1 text-umber-soft">
              <Org entry={entry} />
              <br />
              {entry.date}
            </p>
          </div>
          <p className="text-pretty flex-[2.1_1_320px]">{entry.body}</p>
        </Reveal>
      ))}
    </div>
  </section>
);

const Stack: FC = () => (
  <Reveal
    as="section"
    className="glass-light rounded-[28px] p-[clamp(24px,3.2vw,44px)]"
  >
    <h2 className="heading">Stack</h2>
    <div className="mt-[clamp(26px,3vw,40px)] flex flex-wrap gap-x-6 gap-y-9">
      {stack.map(({ group, items }) => (
        <div key={group} className="flex-[1_1_134px]">
          <h3 className="mb-[18px] text-base font-medium text-umber-soft">
            {group}
          </h3>
          <Reveal
            as="ul"
            stagger
            className="flex flex-col gap-4 text-lg font-medium leading-[1.3]"
          >
            {items.map(({ name, path }) => (
              <li key={name} className="flex min-h-[26px] items-center gap-3">
                <svg
                  aria-hidden
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="shrink-0"
                >
                  <path d={path} />
                </svg>
                {name}
              </li>
            ))}
          </Reveal>
        </div>
      ))}
    </div>
  </Reveal>
);

const Awards: FC = () => (
  <section className="relative">
    <div
      aria-hidden
      className="drift absolute -left-[4%] top-[12%] h-[66%] w-[108%] bg-[radial-gradient(ellipse_46%_60%_at_24%_46%,rgba(222,158,62,.62),transparent_70%),radial-gradient(ellipse_46%_60%_at_78%_56%,rgba(206,128,58,.5),transparent_70%)] blur-[36px]"
    />
    <div className="relative">
      <h2 className="heading">Awards</h2>
      <div className="mt-7 grid gap-5 lg:grid-cols-2">
        {goldMedals.map(({ field, year, body }) => (
          <Reveal
            as="article"
            key={field}
            className="glass-light flex flex-col justify-between gap-10 rounded-[28px] p-[clamp(24px,2.6vw,36px)]"
          >
            <div>
              <h3 className="text-[clamp(2.125rem,4vw,3.625rem)] font-medium leading-none tracking-[-0.04em]">
                Gold medal
              </h3>
              <p className="mt-2.5 text-xl leading-[1.35]">
                {field},{" "}
                <a
                  href="https://www.iysa.or.id/"
                  target="_blank"
                  rel="noreferrer"
                  className="link"
                >
                  IICYMS
                </a>{" "}
                {year}
              </p>
            </div>
            <p className="text-pretty max-w-[33em]">{body}</p>
          </Reveal>
        ))}
      </div>
      <Reveal stagger className="mt-9 grid gap-x-5 gap-y-7 lg:grid-cols-2">
        {otherAwards.map((entry) => (
          <EntryBlock
            key={entry.title}
            entry={entry}
            className="lg:px-[clamp(24px,2.6vw,36px)]"
          />
        ))}
      </Reveal>
    </div>
  </section>
);

const CertificateList: FC<{ issuer: keyof typeof certificates }> = ({
  issuer,
}) => (
  <div>
    <h3 className="mb-1 text-base font-semibold">{issuer}</h3>
    <Reveal as="ul" stagger className="text-base leading-[1.4]">
      {certificates[issuer].map(([name, href]) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="link inline-block py-1.5"
          >
            {name}
          </a>
        </li>
      ))}
    </Reveal>
  </div>
);

const EducationAndCertificates: FC = () => (
  <section className="grid gap-x-[clamp(32px,5vw,80px)] gap-y-[clamp(64px,7vw,104px)] lg:grid-cols-[1fr_1.15fr]">
    <div>
      <h2 className="heading mb-[26px]">Education</h2>
      <Reveal stagger className="divide-y divide-umber/20">
        {education.map((entry) => (
          <EntryBlock
            key={entry.title}
            entry={entry}
            className="py-5 first:pt-0"
          />
        ))}
      </Reveal>
    </div>
    <div>
      <h2 className="heading mb-[26px]">Certificates</h2>
      <div className="grid gap-x-9 gap-y-6 sm:grid-cols-[1fr_1.2fr]">
        <CertificateList issuer="Kaggle" />
        <div className="flex flex-col gap-6">
          <CertificateList issuer="Dicoding" />
          <CertificateList issuer="freeCodeCamp" />
        </div>
      </div>
    </div>
  </section>
);

const About: FC = () => (
  <div className="relative overflow-clip bg-sand bg-[linear-gradient(to_bottom,#eee5dc_0,#e6dace_820px)] text-umber">
    <Hero />
    <main className="gutter flex flex-col gap-[clamp(64px,7vw,104px)] pb-[clamp(64px,7vw,104px)] pt-[clamp(40px,5vw,72px)]">
      <Work />
      <Stack />
      <Awards />
      <EducationAndCertificates />
    </main>
    <Footer />
  </div>
);

export default About;
