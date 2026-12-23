export type Project = {
  slug: string;
  name: string;
  desc: string;
  stack: string;
  web?: string;
  /** Leave out when the repository is private. */
  repo?: string;
  /** Has a looping screen recording at /projects/{slug}-demo.webp. */
  demo: boolean;
  /** object-position used when the screenshot is cropped to a phone or thumbnail. */
  focus: string;
};

/**
 * Media lives in public/projects:
 *   {slug}.jpg          screenshot
 *   {slug}-ambient.jpg  blurred light sampled from that screenshot
 *   {slug}-demo.webp    screen recording, when `demo` is true
 */
export const projectMedia = (slug: string) => ({
  image: `/projects/${slug}.jpg`,
  ambient: `/projects/${slug}-ambient.jpg`,
  demo: `/projects/${slug}-demo.webp`,
});

export const projects: Project[] = [
  {
    slug: "tapera",
    name: "Tapera Risk Scoring",
    desc: "Scores disaster and location risk for subsidized housing in Indonesia. Each lot is checked against flood, landslide, earthquake, terrain, and zoning data before a mortgage is decided. Built at Urbansolv. Satellite imagery: Esri.",
    stack: "NestJS, TypeScript, PostgreSQL, PostGIS, Prisma, BullMQ, Redis",
    demo: false,
    focus: "62% 0",
  },
  {
    slug: "purrstation",
    name: "Purrstation",
    desc: "Real-time monitoring dashboard for IoT cat feeders, covering devices, user insights, notifications, and admin management for a subscription service.",
    stack: "TanStack Start, React, TypeScript, Socket.IO, Radix UI, Node.js",
    demo: false,
    focus: "58% 0",
  },
  {
    slug: "malas",
    name: "MALAS",
    desc: "Turns a title into a draft academic paper in Word, with APA citations and references you can check. A crew of AI agents plans, writes, and reviews each section.",
    stack: "CrewAI, FastAPI, PostgreSQL, React, TypeScript, Tailwind CSS",
    web: "https://malas.alfthrpy.my.id",
    demo: true,
    focus: "10% 0",
  },
  {
    slug: "dalang",
    name: "Dalang",
    desc: "Indonesian text-to-speech for AI agents, running on a plain CPU. The LLM directs through MCP, giving each character a voice, emotion, emphasis, and pace.",
    stack: "Python, MCP, Supertonic 3, faster-whisper",
    repo: "https://github.com/Alfthrpy/dalang",
    demo: true,
    focus: "0% 0",
  },
  {
    slug: "gaksiapcpns",
    name: "Gak Siap CPNS",
    desc: "Free practice for Indonesia’s civil service exam, with full mock tests, explanations that play step by step, and a shared 3D exam room.",
    stack: "JavaScript, Cloudflare Workers, D1",
    web: "https://gaksiapcpns.alfthr378.workers.dev",
    repo: "https://github.com/Freefathircamp/gaksiapcpns",
    demo: true,
    focus: "33% 0",
  },
  {
    slug: "stud",
    name: "STUD",
    desc: "My undergraduate thesis. A multi-agent AI pipeline that breaks courses into atomic concepts, then generates RAG-grounded slide decks.",
    stack:
      "Python, CrewAI, ChromaDB, Streamlit, Docling, Sentence Transformers",
    repo: "https://github.com/Alfthrpy/STUD",
    demo: true,
    focus: "0% 0",
  },
  {
    slug: "tenangin",
    name: "Tenangin",
    desc: "Mental health management platform with a counselor chatbot, mood tracking, and psychological service recommendations.",
    stack: "React, Express, TensorFlow, LangChain, RAG, FastAPI",
    web: "https://frontend-tenangin.vercel.app/",
    repo: "https://github.com/Tenangin",
    demo: false,
    focus: "9% 0",
  },
  {
    slug: "searchmantic",
    name: "Searchmantic Hadits",
    desc: "Semantic search engine for hadith, designed to help people find the right one quickly and accurately.",
    stack: "Next.js, React, Flask, TensorFlow, Pandas, Python",
    web: "https://searchmantic-hadist.vercel.app/",
    repo: "https://github.com/alfthrpy/searchmantic-hadist",
    demo: true,
    focus: "50% 0",
  },
  {
    slug: "chatsql",
    name: "ChatSQL",
    desc: "A chatbot that talks directly to your database. Ask in plain language, get answers from your own data.",
    stack: "Python, Smolagents, Gradio",
    web: "https://huggingface.co/spaces/PetaniHandal/Chatsql",
    repo: "https://github.com/Alfthrpy/chatsql",
    demo: true,
    focus: "90% 0",
  },
  {
    slug: "ukm",
    name: "UKM LIKM",
    desc: "Landing page for a student entrepreneurship organization, with news and gallery management.",
    stack: "React, Supabase, TanStack Query",
    web: "https://ukm-likm.netlify.app/",
    repo: "https://github.com/Alfthrpy",
    demo: true,
    focus: "50% 0",
  },
  {
    slug: "shortener",
    name: "Shortener URL API",
    desc: "API for turning long URLs into compact links, with user management, link creation, and click analytics.",
    stack: "MongoDB, Express, Swagger OpenAPI",
    repo: "https://github.com/Alfthrpy/shortener-api",
    demo: true,
    focus: "0% 0",
  },
  {
    slug: "ebuddy",
    name: "EBuddy",
    desc: "Helps government agencies create letters, attendance records, and out-of-office reports. Built for a Software Engineering project.",
    stack: "Laravel, Bootstrap",
    repo: "https://github.com/Alfthrpy/ebuddy-rpl",
    demo: true,
    focus: "50% 0",
  },
];
