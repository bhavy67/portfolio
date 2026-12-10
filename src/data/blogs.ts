// Articles published on Hashnode (bhavycodes.hashnode.dev).
// Dates and read times are taken from each post. Newest first.
import coverVectorDatabasesExplainedFor from '../assets/blog_covers/vector-databases-explained-for-frontend-developers.webp';
import coverMcpExplainedSimplyThe from '../assets/blog_covers/mcp-explained-simply-the-usb-c-for-ai-applications.webp';
import coverBuildingAiFeaturesWithout from '../assets/blog_covers/building-ai-features-without-knowing-machine-learning.webp';
import coverPermissionBasedUiBuilding from '../assets/blog_covers/permission-based-ui-building-secure-and-scalable-react-appli.webp';
import coverAiIsNotReplacing from '../assets/blog_covers/ai-is-not-replacing-frontend-developers-it-is-changing-their.webp';
import coverIfPasswordsAreNever from '../assets/blog_covers/if-passwords-are-never-stored-how-does-login-actually-work.webp';
import coverStreamingAiResponsesIn from '../assets/blog_covers/streaming-ai-responses-in-react-make-your-ai-feel-instantly-.webp';
import coverBuildingPerformantTablesWith from '../assets/blog_covers/building-performant-tables-with-100-000-rows-in-react.webp';
import coverReactRenderingExplainedFrom from '../assets/blog_covers/react-rendering-explained-from-render-to-commit-to-paint.webp';
import coverHowV8OptimizesYour from '../assets/blog_covers/how-v8-optimizes-your-javascript.webp';
import coverAiWonTReplace from '../assets/blog_covers/ai-won-t-replace-developers-but-it-is-changing-what-makes-de.webp';
import coverHowAuthenticatorAppsGenerate from '../assets/blog_covers/how-authenticator-apps-generate-codes-without-internet.webp';
import coverReactFiberExplainedThe from '../assets/blog_covers/react-fiber-explained-the-engine-that-makes-modern-react-fas.webp';
import coverAsyncAwaitUnderThe from '../assets/blog_covers/async-await-under-the-hood-what-really-happens-when-javascri.webp';
import coverClosuresExplainedLikeYou from '../assets/blog_covers/closures-explained-like-you-re-building-react.webp';
import coverPromiseInternals from '../assets/blog_covers/promise-internals.webp';
import coverEncryptingVsHashingVs from '../assets/blog_covers/encrypting-vs-hashing-vs-encoding.webp';
import coverCsrVsSsrIn from '../assets/blog_covers/csr-vs-ssr-in-react.webp';
import coverMasteringDebouncingAndThrottling from '../assets/blog_covers/mastering-debouncing-and-throttling-in-javascript-a-frontend.webp';
import coverMagicOfTypescriptGenerics from '../assets/blog_covers/magic-of-typescript-generics.webp';
import coverExploringUncommonHtmlTags from '../assets/blog_covers/exploring-uncommon-html-tags.webp';
import coverDecodingWeirdJavascriptBehaviour from '../assets/blog_covers/decoding-weird-javascript-behaviour.webp';

export type BlogTopic = 'react' | 'javascript' | 'security' | 'ai';

export const blogTopics: { id: BlogTopic; label: string }[] = [
  { id: 'react', label: 'React deep dives' },
  { id: 'javascript', label: 'JavaScript & the web' },
  { id: 'security', label: 'Security & auth' },
  { id: 'ai', label: 'AI for frontend devs' },
];

export const blogProfileUrl = 'https://bhavycodes.hashnode.dev/';

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD
  readTime: number; // minutes
  topic: BlogTopic;
  url: string;
  cover: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "vector-databases-explained-for-frontend-developers",
    title: "Vector Databases Explained for Frontend Developers",
    summary: "Imagine you search your notes for: \"How do Promises work?\" But your notes only contain: \"Understanding asynchronous JavaScript.\" A traditional database…",
    date: '2026-09-28',
    readTime: 4,
    topic: 'ai',
    url: 'https://bhavycodes.hashnode.dev/vector-databases-explained-for-frontend-developers',
    cover: coverVectorDatabasesExplainedFor,
  },
  {
    slug: "mcp-explained-simply-the-usb-c-for-ai-applications",
    title: "MCP Explained Simply: The USB-C for AI Applications",
    summary: "AI assistants are becoming smarter every month. They can answer questions, write code, summarize documents, and even help debug applications. But there is…",
    date: '2026-09-24',
    readTime: 4,
    topic: 'ai',
    url: 'https://bhavycodes.hashnode.dev/mcp-explained-simply-the-usb-c-for-ai-applications',
    cover: coverMcpExplainedSimplyThe,
  },
  {
    slug: "building-ai-features-without-knowing-machine-learning",
    title: "Building AI Features Without Knowing Machine Learning",
    summary: "AI is everywhere today. Chatbots answer customer questions. Applications summarize documents. Email clients write replies. Search bars understand natural…",
    date: '2026-09-20',
    readTime: 4,
    topic: 'ai',
    url: 'https://bhavycodes.hashnode.dev/building-ai-features-without-knowing-machine-learning',
    cover: coverBuildingAiFeaturesWithout,
  },
  {
    slug: "permission-based-ui-building-secure-and-scalable-react-applications",
    title: "Permission-Based UI: Building Secure and Scalable React Applications",
    summary: "Have you ever noticed that two users can log into the same application but see completely different screens? One user can edit records. Another can only…",
    date: '2026-09-12',
    readTime: 4,
    topic: 'react',
    url: 'https://bhavycodes.hashnode.dev/permission-based-ui-building-secure-and-scalable-react-applications',
    cover: coverPermissionBasedUiBuilding,
  },
  {
    slug: "ai-is-not-replacing-frontend-developers-it-is-changing-their-job",
    title: "AI Is Not Replacing Frontend Developers. It Is Changing Their Job.",
    summary: "Every few months, a new headline appears. \"AI will replace software developers.\" \"Coding is dead.\" \"Developers will disappear in five years.\" If you only…",
    date: '2026-09-08',
    readTime: 5,
    topic: 'ai',
    url: 'https://bhavycodes.hashnode.dev/ai-is-not-replacing-frontend-developers-it-is-changing-their-job',
    cover: coverAiIsNotReplacing,
  },
  {
    slug: "if-passwords-are-never-stored-how-does-login-actually-work",
    title: "If Passwords Are Never Stored, How Does Login Actually Work?",
    summary: "Password hashing and salting explained simply: how a server checks your password without ever storing it.",
    date: '2026-09-01',
    readTime: 7,
    topic: 'security',
    url: 'https://bhavycodes.hashnode.dev/if-passwords-are-never-stored-how-does-login-actually-work',
    cover: coverIfPasswordsAreNever,
  },
  {
    slug: "streaming-ai-responses-in-react-make-your-ai-feel-instantly-faster",
    title: "Streaming AI Responses in React: Make Your AI Feel Instantly Faster",
    summary: "Learn how to stream AI responses in React, display text as it arrives, and create faster, more responsive AI experiences.",
    date: '2026-08-29',
    readTime: 4,
    topic: 'ai',
    url: 'https://bhavycodes.hashnode.dev/streaming-ai-responses-in-react-make-your-ai-feel-instantly-faster',
    cover: coverStreamingAiResponsesIn,
  },
  {
    slug: "building-performant-tables-with-100-000-rows-in-react",
    title: "Building Performant Tables with 100,000 Rows in React",
    summary: "Large tables look simple until they contain thousands of records. Suddenly scrolling becomes laggy, filters feel slow, the browser freezes, and users start…",
    date: '2026-08-28',
    readTime: 4,
    topic: 'react',
    url: 'https://bhavycodes.hashnode.dev/building-performant-tables-with-100-000-rows-in-react',
    cover: coverBuildingPerformantTablesWith,
  },
  {
    slug: "react-rendering-explained-from-render-to-commit-to-paint",
    title: "React Rendering Explained: From Render to Commit to Paint",
    summary: "Learn how React rendering works from render to commit to browser paint, and understand what happens when state or props change.",
    date: '2026-08-25',
    readTime: 4,
    topic: 'react',
    url: 'https://bhavycodes.hashnode.dev/react-rendering-explained-from-render-to-commit-to-paint',
    cover: coverReactRenderingExplainedFrom,
  },
  {
    slug: "how-v8-optimizes-your-javascript",
    title: "How V8 Optimizes Your JavaScript",
    summary: "Discover how V8 turns JavaScript into fast machine code using JIT compilation, profiling, hidden classes, and runtime optimizations.",
    date: '2026-08-24',
    readTime: 5,
    topic: 'javascript',
    url: 'https://bhavycodes.hashnode.dev/how-v8-optimizes-your-javascript',
    cover: coverHowV8OptimizesYour,
  },
  {
    slug: "ai-won-t-replace-developers-but-it-is-changing-what-makes-developers-valuable",
    title: "AI Won't Replace Developers. But It Is Changing What Makes Developers Valuable.",
    summary: "AI can generate code faster than ever. So what becomes more important for software engineers?",
    date: '2026-08-19',
    readTime: 9,
    topic: 'ai',
    url: 'https://bhavycodes.hashnode.dev/ai-won-t-replace-developers-but-it-is-changing-what-makes-developers-valuable',
    cover: coverAiWonTReplace,
  },
  {
    slug: "how-authenticator-apps-generate-codes-without-internet",
    title: "How Authenticator Apps Generate Codes Without Internet",
    summary: "Ever wondered how Google Authenticator and Microsoft Authenticator generate new codes without internet? Learn how TOTP, shared secrets, and synchronized…",
    date: '2026-08-16',
    readTime: 9,
    topic: 'security',
    url: 'https://bhavycodes.hashnode.dev/how-authenticator-apps-generate-codes-without-internet',
    cover: coverHowAuthenticatorAppsGenerate,
  },
  {
    slug: "react-fiber-explained-the-engine-that-makes-modern-react-fast",
    title: "React Fiber Explained: The Engine That Makes Modern React Fast",
    summary: "React applications feel incredibly smooth, even when thousands of components are updating at the same time. But it was not always like this. Before React…",
    date: '2026-08-14',
    readTime: 4,
    topic: 'react',
    url: 'https://bhavycodes.hashnode.dev/react-fiber-explained-the-engine-that-makes-modern-react-fast',
    cover: coverReactFiberExplainedThe,
  },
  {
    slug: "async-await-under-the-hood-what-really-happens-when-javascript-waits",
    title: "Async/Await Under the Hood: What Really Happens When JavaScript Waits?",
    summary: "Understand how async/await works with Promises, the event loop, and microtasks without getting lost in JavaScript internals.",
    date: '2026-08-13',
    readTime: 4,
    topic: 'javascript',
    url: 'https://bhavycodes.hashnode.dev/async-await-under-the-hood-what-really-happens-when-javascript-waits',
    cover: coverAsyncAwaitUnderThe,
  },
  {
    slug: "closures-explained-like-you-re-building-react",
    title: "Closures Explained Like You're Building React",
    summary: "Learn how JavaScript closures work and why React relies on them for state, event handlers, hooks, and predictable code.",
    date: '2026-08-10',
    readTime: 5,
    topic: 'javascript',
    url: 'https://bhavycodes.hashnode.dev/closures-explained-like-you-re-building-react',
    cover: coverClosuresExplainedLikeYou,
  },
  {
    slug: "promise-internals",
    title: "Promise Internals: What Actually Happens When You Call .then()?",
    summary: "Learn what actually happens when you call .then() in JavaScript, from Promises and microtasks to the Event Loop.",
    date: '2026-08-07',
    readTime: 5,
    topic: 'javascript',
    url: 'https://bhavycodes.hashnode.dev/promise-internals',
    cover: coverPromiseInternals,
  },
  {
    slug: "encrypting-vs-hashing-vs-encoding",
    title: "Encrypting vs Hashing vs Encoding - What's the Difference?",
    summary: "Understand the differences between encrypting, hashing, and encoding, their use cases, and how each impacts data security and representation",
    date: '2025-08-23',
    readTime: 5,
    topic: 'security',
    url: 'https://bhavycodes.hashnode.dev/encrypting-vs-hashing-vs-encoding',
    cover: coverEncryptingVsHashingVs,
  },
  {
    slug: "csr-vs-ssr-in-react",
    title: "CSR vs SSR in React: Why Your Website is Playing Hide and Seek",
    summary: "Learn the differences between client-side (CSR) and server-side rendering (SSR) in React, and how they affect performance and SEO",
    date: '2025-07-30',
    readTime: 4,
    topic: 'react',
    url: 'https://bhavycodes.hashnode.dev/csr-vs-ssr-in-react',
    cover: coverCsrVsSsrIn,
  },
  {
    slug: "mastering-debouncing-and-throttling-in-javascript-a-frontend-developers-complete-guide",
    title: "Mastering Debouncing and Throttling in JavaScript: A Frontend Developer's Complete Guide",
    summary: "Have you ever noticed how typing in a search bar doesn't trigger a request for every single letter you type? Or how smoothly a webpage scrolls even during…",
    date: '2025-07-20',
    readTime: 10,
    topic: 'javascript',
    url: 'https://bhavycodes.hashnode.dev/mastering-debouncing-and-throttling-in-javascript-a-frontend-developers-complete-guide',
    cover: coverMasteringDebouncingAndThrottling,
  },
  {
    slug: "magic-of-typescript-generics",
    title: "Magic of TypeScript Generics",
    summary: "Welcome, fellow developers, to the mystical realm of TypeScript Generics! 🚀 If you've ever felt the need to write code that dances gracefully across…",
    date: '2024-01-18',
    readTime: 3,
    topic: 'javascript',
    url: 'https://bhavycodes.hashnode.dev/magic-of-typescript-generics',
    cover: coverMagicOfTypescriptGenerics,
  },
  {
    slug: "exploring-uncommon-html-tags",
    title: "Exploring Uncommon HTML Tags",
    summary: "Welcome, fellow developers! In the vast landscape of web development, HTML stands as a cornerstone. While we're all familiar with the usual suspects like…",
    date: '2024-01-17',
    readTime: 3,
    topic: 'javascript',
    url: 'https://bhavycodes.hashnode.dev/exploring-uncommon-html-tags',
    cover: coverExploringUncommonHtmlTags,
  },
  {
    slug: "decoding-weird-javascript-behaviour",
    title: "Decoding Weird JavaScript Behaviour",
    summary: "JavaScript was created by Brendan Eich in 1995 while he was working at Netscape. The initial version of JavaScript was developed in just 10 days in May…",
    date: '2024-01-17',
    readTime: 2,
    topic: 'javascript',
    url: 'https://bhavycodes.hashnode.dev/decoding-weird-javascript-behaviour',
    cover: coverDecodingWeirdJavascriptBehaviour,
  },
];
