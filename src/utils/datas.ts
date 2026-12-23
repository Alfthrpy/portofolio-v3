export type Project = {
  slug: string;
  name: string;
  desc: string;
  stack: string;
  web?: string;
  repo: string;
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
    slug: "purrstation",
    name: "Purrstation",
    desc: "Real-time monitoring dashboard for IoT cat feeders, covering devices, user insights, notifications, and admin management for a subscription service.",
    stack: "TanStack Start, React, TypeScript, Socket.IO, Radix UI, Node.js",
    repo: "https://github.com/purrstations/purrstation-dashboard",
    demo: false,
    focus: "58% 0",
  },
  {
    slug: "stud",
    name: "STUD",
    desc: "My undergraduate thesis. A multi-agent AI pipeline that breaks courses into atomic concepts, then generates RAG-grounded slide decks.",
    stack: "Python, CrewAI, ChromaDB, Streamlit, Docling, Sentence Transformers",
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
    slug: "iris",
    name: "Iris Classifier",
    desc: "Desktop app that predicts the species of an iris flower from its petal and sepal measurements.",
    stack: "Python, Tkinter, scikit-learn",
    repo: "https://github.com/Alfthrpy/iris-classifier-apps",
    demo: true,
    focus: "50% 100%",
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
  {
    slug: "sendthepict",
    name: "SendThePict",
    desc: "Send anonymous messages or letters to someone, attached to a picture.",
    stack: "Webpack, Axios, Tailwind CSS, daisyUI",
    web: "https://sendthepict.vercel.app/",
    repo: "https://github.com/alfthrpy/sendthepict",
    demo: true,
    focus: "50% 0",
  },
  {
    slug: "tts",
    name: "TTS Apps",
    desc: "Interactive platform for solving crossword puzzles, made for a university assignment.",
    stack: "Next.js, React, Tailwind CSS, daisyUI",
    web: "https://tts-app-eta.vercel.app/",
    repo: "https://github.com/alfthrpy/tts-app",
    demo: true,
    focus: "50% 0",
  },
  {
    slug: "mikku",
    name: "Mikku",
    desc: "Stories, games, and age-appropriate content that support social-emotional development for children aged 3 to 4.",
    stack: "Next.js, React, daisyUI, Tailwind CSS",
    web: "https://mikku-inky.vercel.app/",
    repo: "https://github.com/alfthrpy/mikku",
    demo: true,
    focus: "50% 40%",
  },
];
