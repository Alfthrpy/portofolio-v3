import type { ReactNode } from "react";

export type Entry = {
  title: string;
  org: string;
  url?: string;
  date: string;
  body: ReactNode;
};

const ext = { target: "_blank", rel: "noreferrer", className: "link" };

export const work: Entry[] = [
  {
    title: "Backend Engineer",
    org: "Urbansolv",
    url: "https://urbansolv.co.id/",
    date: "Sep 2026 – now",
    body: "REST APIs in NestJS and TypeScript, and spatial data systems on PostgreSQL and PostGIS: districts, places, and map layers. Geospatial queries through Prisma, plus query optimization and response caching.",
  },
  {
    title: "Backend Engineer Intern",
    org: "Tritronik Indonesia",
    url: "https://www.tritronik.com/",
    date: "Feb – Jul 2026",
    body: "Architected an event-driven CDR processing system: three microservices on Apache Kafka with at-least-once and exactly-once delivery, RocksDB as the local state store, high-load benchmarking, and Grafana for observability.",
  },
  {
    title: "Freelance Web Developer",
    org: "Self-employed",
    date: "Oct 2024 – now",
    body: "Websites for clients in React and Next.js, from gathering requirements through design, development, and delivery.",
  },
];

export const goldMedals = [
  {
    field: "Social Science",
    year: "2025",
    body: "Team Tenangin. Led the design, development, and evaluation of an AI mental-health chatbot, competing against 140+ teams from 7 countries.",
  },
  {
    field: "Computer Science",
    year: "2024",
    body: (
      <>
        Team Sequran. Built{" "}
        <a href="https://beta-sequran.vercel.app/" {...ext}>
          a semantic search engine for the Qur’an
        </a>{" "}
        with Sentence-BERT and co-authored the paper.
      </>
    ),
  },
];

export const otherAwards: Entry[] = [
  {
    title: "3rd place, Hackathon",
    org: "IT Fair, UIN Bandung",
    date: "Sep 2023",
    body: "Designed and built a web app with a team to solve a problem given at the event.",
  },
  {
    title: "3rd place, IT Cup",
    org: "IT Fair, UIN Bandung",
    date: "Sep 2022",
    body: "Competitive programming: logic problems and case studies.",
  },
];

export const education: Entry[] = [
  {
    title: "Informatics Engineering",
    org: "Sunan Gunung Djati State Islamic University, Bandung",
    url: "https://if.uinsgd.ac.id/",
    date: "2020 – 2026",
    body: (
      <>
        GPA 3.90 of 4.00. I built my first classification model in the second
        semester. For my thesis I made{" "}
        <a href="https://github.com/Alfthrpy/STUD" {...ext}>
          STUD
        </a>
        , a multi-agent AI pipeline that turns courses into slide decks.
      </>
    ),
  },
  {
    title: "Salman Digital Lab",
    org: "BMKA",
    url: "https://www.instagram.com/kaderisasisalman/",
    date: "Jul 2023 – Jan 2024",
    body: "Web development and UI design through hands-on projects with fellow members.",
  },
  {
    title: "Press Division",
    org: "HIMAJA Ma’had Al-Jami’ah, UIN Bandung",
    date: "Sep 2022 – Jul 2023",
    body: "Wrote and published stories about the organization’s activities and achievements.",
  },
];

const kaggle = "https://www.kaggle.com/learn/certification/alfthrpy";
const dicoding = "https://www.dicoding.com/certificates";
const fcc =
  "https://www.freecodecamp.org/certification/fccd895ee9e-97f3-4be1-8665-c3385f3fb338";

export const certificates = {
  Kaggle: [
    ["Python", `${kaggle}/python`],
    ["Pandas", `${kaggle}/pandas`],
    ["Introduction to Machine Learning", `${kaggle}/intro-to-machine-learning`],
    ["Intermediate Machine Learning", `${kaggle}/intermediate-machine-learning`],
    ["Introduction to Deep Learning", `${kaggle}/intro-to-deep-learning`],
    ["Feature Engineering", `${kaggle}/feature-engineering`],
    ["Data Visualization", `${kaggle}/data-visualization`],
  ],
  Dicoding: [
    ["Beginner Machine Learning Engineer", `${dicoding}/2VX3OJE7VZYQ`],
    ["Basics of Data Visualization", `${dicoding}/JLX1W7QWGP72`],
    ["Python Beginner", `${dicoding}/GRX52D802X0M`],
    ["Java Beginner", `${dicoding}/JMZV32KQRPN9`],
  ],
  freeCodeCamp: [
    ["Responsive Web Design", `${fcc}/responsive-web-design`],
    [
      "JavaScript Algorithms and Data Structures",
      `${fcc}/javascript-algorithms-and-data-structures-v8`,
    ],
    ["Back End Development and APIs", `${fcc}/back-end-development-and-apis`],
  ],
};
