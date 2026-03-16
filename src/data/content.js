const makePinImage = (title, accent = '#00b4d8') => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="1200" viewBox="0 0 800 1200">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0a0a0f" />
          <stop offset="50%" stop-color="#111827" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
      </defs>
      <rect width="800" height="1200" fill="url(#bg)" />
      <rect x="48" y="48" width="704" height="1104" rx="36" fill="rgba(17,17,24,0.85)" stroke="rgba(255,255,255,0.08)" />
      <circle cx="620" cy="176" r="120" fill="${accent}" opacity="0.16" />
      <circle cx="160" cy="980" r="140" fill="${accent}" opacity="0.1" />
      <text x="88" y="150" fill="#00b4d8" font-size="40" font-family="Fira Code, monospace">&lt;CodeWithShree /&gt;</text>
      <text x="88" y="280" fill="#ffffff" font-size="68" font-weight="700" font-family="Inter, Arial, sans-serif">${title}</text>
      <text x="88" y="1040" fill="#94a3b8" font-size="30" font-family="Inter, Arial, sans-serif">Save for later • codewithshree.dev</text>
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

const createSections = (items) =>
  items.map((item, index) => ({
    id: `${index + 1}-${item.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    number: index + 1,
    ...item,
  }))

export const contentItems = [
  {
    id: 'js-array-methods',
    category: 'javascript',
    type: 'cheatsheet',
    title: '10 JavaScript Array Methods Every Developer Should Know',
    slug: 'array-methods',
    description: 'Master map, filter, reduce and 7 more essential array methods with examples.',
    date: '2026-03-10',
    readingTime: '8 min read',
    pinImage: makePinImage('JavaScript Array Methods', '#f7df1e'),
    pinterestUrl: 'https://pinterest.com/codewithshree',
    featured: true,
    tags: ['javascript', 'arrays', 'es6', 'beginners'],
    content: 'A practical guide to array methods developers use every week.',
    sections: createSections([
      {
        heading: 'map()',
        explanation: 'Use map when you need to transform each item in an array into a new array without mutating the original.',
        code: `const prices = [19, 29, 49]\nconst withTax = prices.map((price) => price * 1.18)`,
        tip: 'If you are returning JSX in React lists, map is the correct tool.',
        useCase: 'Formatting API data before rendering a pricing table.',
      },
      {
        heading: 'filter()',
        explanation: 'filter returns only the items that match a condition.',
        code: `const completed = tasks.filter((task) => task.done)`,
        tip: 'Chain filter before map when you want to reduce the list first.',
        useCase: 'Showing only published posts in a dashboard.',
      },
      {
        heading: 'reduce()',
        explanation: 'reduce turns an array into a single value such as a total, lookup object, or grouped structure.',
        code: `const total = cart.reduce((sum, item) => sum + item.price, 0)`,
        tip: 'Always provide an explicit initial value for predictable results.',
        useCase: 'Calculating total invoice value in checkout flows.',
      },
      {
        heading: 'find()',
        explanation: 'find returns the first matching item in an array.',
        code: `const admin = users.find((user) => user.role === 'admin')`,
        tip: 'Use find instead of filter when you only need one match.',
        useCase: 'Looking up a selected product in state.',
      },
      {
        heading: 'some()',
        explanation: 'some checks whether at least one item matches a condition.',
        code: `const hasErrors = fields.some((field) => !field.valid)`,
        tip: 'some short-circuits early, so it is efficient for checks.',
        useCase: 'Detecting whether a form has any invalid field.',
      },
      {
        heading: 'every()',
        explanation: 'every verifies whether all items satisfy a condition.',
        code: `const allPaid = invoices.every((invoice) => invoice.paid)`,
        tip: 'every is great for gating feature access or submit buttons.',
        useCase: 'Checking if all required onboarding steps are complete.',
      },
      {
        heading: 'flatMap()',
        explanation: 'flatMap maps each item and flattens one level of nested arrays.',
        code: `const tags = posts.flatMap((post) => post.tags)`,
        tip: 'Use flatMap to avoid map followed by flat.',
        useCase: 'Collecting all skill tags from multiple developer profiles.',
      },
      {
        heading: 'sort()',
        explanation: 'sort changes the order of array items. Clone first if you need immutability.',
        code: `const newest = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date))`,
        tip: 'Never sort React state directly without cloning.',
        useCase: 'Ordering articles by publish date on a blog homepage.',
      },
      {
        heading: 'includes()',
        explanation: 'includes helps with simple membership checks.',
        code: `const isCoreTopic = topics.includes('react')`,
        tip: 'Use includes for primitives; for objects use some or find.',
        useCase: 'Checking whether a selected filter is active.',
      },
      {
        heading: 'forEach()',
        explanation: 'forEach is useful for side effects, not transformations.',
        code: `logs.forEach((entry) => console.log(entry.message))`,
        tip: 'If you are returning a new array, prefer map.',
        useCase: 'Sending analytics events for a sequence of actions.',
      },
    ]),
    toolsUsed: ['vscode', 'github-copilot'],
  },
  {
    id: 'js-interview-questions',
    category: 'javascript',
    type: 'guide',
    title: 'Top 10 JavaScript Interview Questions Every Developer Must Know',
    slug: 'interview-questions',
    description: 'Prepare for your next JS interview with these commonly asked questions.',
    date: '2026-03-08',
    readingTime: '10 min read',
    pinImage: makePinImage('JavaScript Interview Questions', '#f7df1e'),
    pinterestUrl: 'https://pinterest.com/codewithshree',
    featured: true,
    tags: ['javascript', 'interview', 'career'],
    content: 'A focused interview prep guide for core JavaScript topics.',
    sections: createSections([
      {
        heading: 'Closures',
        explanation: 'Interviewers use closures to test how well you understand lexical scope and private state.',
        code: `function createCounter() {\n  let count = 0\n  return () => ++count\n}`,
        tip: 'Explain both the scope chain and a real use case like event handlers or factories.',
        useCase: 'Building encapsulated state in reusable helper functions.',
      },
      {
        heading: 'Hoisting',
        explanation: 'You need to distinguish between declaration hoisting and the temporal dead zone for let and const.',
        code: `console.log(value)\nvar value = 10`,
        tip: 'Mention that only declarations are hoisted, not the final assigned value.',
        useCase: 'Debugging legacy code where variable declarations appear later in the file.',
      },
      {
        heading: 'Event delegation',
        explanation: 'Delegation improves performance by attaching one listener on a parent instead of many listeners on each child.',
        code: `list.addEventListener('click', (event) => {\n  if (event.target.matches('button')) {\n    // handle click\n  }\n})`,
        tip: 'Tie the explanation to event bubbling for a stronger interview answer.',
        useCase: 'Handling clicks in dynamic lists or tables.',
      },
      {
        heading: 'Promises and async/await',
        explanation: 'This tests your understanding of asynchronous control flow and error handling.',
        code: `async function loadUser() {\n  try {\n    const response = await fetch('/api/user')\n    return await response.json()\n  } catch (error) {\n    throw error\n  }\n}`,
        tip: 'Be ready to explain when Promise.all is better than sequential await calls.',
        useCase: 'Fetching dashboard widgets in parallel for faster loads.',
      },
      {
        heading: 'this binding',
        explanation: 'Knowing how this behaves in regular functions, arrow functions, and method calls prevents subtle bugs.',
        code: `const team = {\n  name: 'CodeWithShree',\n  show() {\n    console.log(this.name)\n  }\n}`,
        tip: 'Explain call, apply, and bind with one short example.',
        useCase: 'Preserving context in callbacks and class methods.',
      },
    ]),
    toolsUsed: ['vscode', 'chatgpt'],
  },
  {
    id: 'react-hooks-guide',
    category: 'react',
    type: 'guide',
    title: '10 React Hooks Every Developer Should Know',
    slug: 'hooks-guide',
    description: 'Key hooks that simplify React components with practical examples.',
    date: '2026-03-12',
    readingTime: '9 min read',
    pinImage: makePinImage('React Hooks Guide', '#61dafb'),
    pinterestUrl: 'https://pinterest.com/codewithshree',
    featured: true,
    tags: ['react', 'hooks', 'usestate', 'useeffect'],
    content: 'The practical hooks developers use to manage state, side effects, and UI timing.',
    sections: createSections([
      {
        heading: 'useState',
        explanation: 'useState manages local component state with a simple setter-based API.',
        code: `const [count, setCount] = useState(0)`,
        tip: 'Use the functional updater when the next state depends on the previous state.',
        useCase: 'Toggling modals, tracking form values, and incremental counters.',
      },
      {
        heading: 'useEffect',
        explanation: 'useEffect synchronizes your component with external systems such as APIs, timers, or subscriptions.',
        code: `useEffect(() => {\n  document.title = title\n}, [title])`,
        tip: 'If the logic is an event, not synchronization, move it out of an effect.',
        useCase: 'Updating document metadata when article pages change.',
      },
      {
        heading: 'useRef',
        explanation: 'useRef stores mutable values and DOM references without re-rendering.',
        code: `const inputRef = useRef(null)`,
        tip: 'useRef is ideal for imperatively focusing inputs and tracking timeout ids.',
        useCase: 'Auto-focusing a search field inside a modal.',
      },
      {
        heading: 'useDeferredValue',
        explanation: 'useDeferredValue keeps the UI responsive when expensive work depends on user input.',
        code: `const deferredQuery = useDeferredValue(query)`,
        tip: 'This is especially useful for live search and large content lists.',
        useCase: 'Deferring search results while the user types in a global search bar.',
      },
      {
        heading: 'startTransition',
        explanation: 'startTransition marks non-urgent updates so React can keep interactions smooth.',
        code: `startTransition(() => {\n  setResults(nextResults)\n})`,
        tip: 'Use it for navigation or filter updates that should not block typing.',
        useCase: 'Updating filtered content cards after category changes.',
      },
    ]),
    toolsUsed: ['vscode', 'github-copilot', 'vercel'],
  },
  {
    id: 'react-hooks-cheatsheet',
    category: 'react',
    type: 'cheatsheet',
    title: 'React Hooks Cheat Sheet 2026',
    slug: 'hooks-cheatsheet',
    description: 'Quick reference for React hooks with syntax and examples.',
    date: '2026-03-06',
    readingTime: '6 min read',
    pinImage: makePinImage('React Hooks Cheat Sheet', '#61dafb'),
    pinterestUrl: 'https://pinterest.com/codewithshree',
    featured: false,
    tags: ['react', 'hooks', 'cheatsheet'],
    content: 'A quick-glance reference page for modern React hooks.',
    sections: createSections([
      {
        heading: 'State and refs',
        explanation: 'Memorize the core signatures for useState and useRef so you can reason quickly in interviews and code reviews.',
        code: `const [value, setValue] = useState('')\nconst elementRef = useRef(null)`,
        tip: 'Favor clear state names over short names when authoring reusable components.',
        useCase: 'Building form-heavy product flows and custom UI components.',
      },
      {
        heading: 'Effects and transitions',
        explanation: 'Keep effects small, and treat transitions as a way to protect responsiveness.',
        code: `useEffect(() => {\n  syncTheme(theme)\n}, [theme])`,
        tip: 'Many effect bugs disappear when you remove derived state.',
        useCase: 'Keeping article filters and search interactions smooth.',
      },
    ]),
    toolsUsed: ['vscode', 'chatgpt'],
  },
  {
    id: 'react-roadmap',
    category: 'frontend',
    type: 'roadmap',
    title: 'Complete React Roadmap 2026',
    slug: 'roadmap-2026',
    description: 'Step by step path from HTML to full React developer in 2026.',
    date: '2026-03-14',
    readingTime: '12 min read',
    pinImage: makePinImage('React Roadmap 2026', '#e34f26'),
    pinterestUrl: 'https://pinterest.com/codewithshree',
    featured: true,
    tags: ['react', 'roadmap', 'beginners', '2026'],
    content: 'A roadmap for turning frontend fundamentals into production React skills.',
    sections: createSections([
      {
        heading: 'Foundation stage',
        explanation: 'Start with HTML, CSS, JavaScript, npm, and browser DevTools before diving into frameworks.',
        code: `// Build three small projects before React\n// Landing page, todo app, API dashboard`,
        tip: 'Weak JavaScript fundamentals become React bottlenecks very quickly.',
        useCase: 'Planning a 90-day learning path for new developers.',
      },
      {
        heading: 'React core stage',
        explanation: 'Focus on components, props, state, effects, routing, and data fetching.',
        code: `// Learn components -> state -> router -> APIs -> forms`,
        tip: 'Project-based repetition beats tutorial hopping.',
        useCase: 'Mapping skills to a portfolio roadmap.',
      },
      {
        heading: 'Production stage',
        explanation: 'Move into testing, accessibility, performance, deployment, and design systems.',
        code: `// Add testing, CI, deployment, analytics`,
        tip: 'Treat deployment and debugging as first-class skills.',
        useCase: 'Preparing for frontend job applications and freelance client work.',
      },
    ]),
    toolsUsed: ['vercel', 'vscode', 'github-copilot'],
  },
  {
    id: 'css-tricks',
    category: 'css',
    type: 'guide',
    title: '10 CSS Tricks Every Developer Should Know',
    slug: 'tricks',
    description: 'Simple CSS techniques that improve layout and UX instantly.',
    date: '2026-03-05',
    readingTime: '7 min read',
    pinImage: makePinImage('CSS Tricks for Developers', '#264de4'),
    pinterestUrl: 'https://pinterest.com/codewithshree',
    featured: true,
    tags: ['css', 'tricks', 'layout', 'ux'],
    content: 'Modern CSS patterns for layout, polish, and responsiveness.',
    sections: createSections([
      {
        heading: 'Clamp typography',
        explanation: 'clamp lets text scale fluidly without multiple media queries.',
        code: `font-size: clamp(1.875rem, 4vw, 3.5rem);`,
        tip: 'Use clamp for hero headings and large UI labels.',
        useCase: 'Making landing page typography responsive across devices.',
      },
      {
        heading: 'Grid auto-fit layouts',
        explanation: 'CSS Grid with auto-fit creates responsive card layouts that adapt cleanly.',
        code: `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));`,
        tip: 'This is ideal for article, tool, and resource card sections.',
        useCase: 'Building content grids without custom breakpoints.',
      },
      {
        heading: 'Backdrop blur glassmorphism',
        explanation: 'Use subtle transparency and blur to create premium card surfaces.',
        code: `backdrop-filter: blur(18px);\nbackground: rgba(17, 17, 24, 0.72);`,
        tip: 'Keep borders subtle so the effect looks deliberate, not noisy.',
        useCase: 'Styling sticky navbars and feature cards.',
      },
    ]),
    toolsUsed: ['canva', 'vscode'],
  },
  {
    id: 'tools-vscode',
    category: 'tools',
    type: 'tools',
    title: '10 VS Code Shortcuts Every Developer Should Know',
    slug: 'vscode-shortcuts',
    description: 'Boost your productivity with these essential keyboard shortcuts.',
    date: '2026-03-02',
    readingTime: '5 min read',
    pinImage: makePinImage('VS Code Shortcuts', '#6e40c9'),
    pinterestUrl: 'https://pinterest.com/codewithshree',
    featured: true,
    tags: ['vscode', 'shortcuts', 'productivity', 'tools'],
    content: 'A shortcut list developers can use immediately to move faster.',
    sections: createSections([
      {
        heading: 'Quick open',
        explanation: 'Use quick open to jump across files instantly.',
        code: `Ctrl + P`,
        tip: 'Pair it with fuzzy search for large codebases.',
        useCase: 'Navigating routes, components, and config files quickly.',
      },
      {
        heading: 'Command palette',
        explanation: 'The command palette exposes nearly every editor action.',
        code: `Ctrl + Shift + P`,
        tip: 'Use it to trigger refactors and workspace commands without menus.',
        useCase: 'Running rename, formatting, and Git operations.',
      },
      {
        heading: 'Multi-cursor editing',
        explanation: 'Multi-cursor is one of the fastest ways to update repetitive code.',
        code: `Alt + Click`,
        tip: 'Use it carefully when data patterns are repetitive but predictable.',
        useCase: 'Editing repeated config values or markup classes.',
      },
    ]),
    toolsUsed: ['vscode', 'github-copilot'],
  },
  {
    id: 'tools-chrome-extensions',
    category: 'tools',
    type: 'tools',
    title: '10 Chrome Extensions Every Developer Should Use',
    slug: 'chrome-extensions',
    description: 'Browser extensions that help with development and productivity.',
    date: '2026-03-01',
    readingTime: '6 min read',
    pinImage: makePinImage('Chrome Extensions', '#6e40c9'),
    pinterestUrl: 'https://pinterest.com/codewithshree',
    featured: false,
    tags: ['chrome', 'extensions', 'browser', 'productivity'],
    content: 'Useful browser extensions for debugging, accessibility, and frontend inspection.',
    sections: createSections([
      {
        heading: 'React Developer Tools',
        explanation: 'Inspect component trees, props, hooks, and state in live apps.',
        code: `// Install from Chrome Web Store`,
        tip: 'Use the profiler tab to find unnecessary renders.',
        useCase: 'Debugging rerender-heavy components during development.',
      },
      {
        heading: 'Lighthouse',
        explanation: 'Audit performance, accessibility, SEO, and best practices directly in Chrome.',
        code: `// Run Lighthouse from DevTools`,
        tip: 'Use mobile throttling to simulate real user conditions.',
        useCase: 'Checking landing page performance before publishing.',
      },
    ]),
    toolsUsed: ['vscode', 'chatgpt'],
  },
  {
    id: 'tools-apis',
    category: 'tools',
    type: 'tools',
    title: '10 APIs Every Developer Should Know',
    slug: 'useful-apis',
    description: 'APIs that are handy for building projects quickly.',
    date: '2026-02-28',
    readingTime: '7 min read',
    pinImage: makePinImage('Useful APIs for Developers', '#6e40c9'),
    pinterestUrl: 'https://pinterest.com/codewithshree',
    featured: false,
    tags: ['api', 'tools', 'projects'],
    content: 'A curated set of APIs useful for tutorials, portfolios, and client apps.',
    sections: createSections([
      {
        heading: 'OpenWeather',
        explanation: 'A straightforward API for weather data and forecast-based projects.',
        code: `fetch('https://api.openweathermap.org/data/2.5/weather?q=Delhi')`,
        tip: 'Wrap third-party calls behind a server route before shipping production apps.',
        useCase: 'Weather widgets, dashboards, and learning demos.',
      },
      {
        heading: 'GitHub API',
        explanation: 'Use the GitHub API to show repository stats, issues, and user data.',
        code: `fetch('https://api.github.com/users/octocat')`,
        tip: 'Cache responses when building portfolio dashboards.',
        useCase: 'Developer profile sites and open-source dashboards.',
      },
      {
        heading: 'JSONPlaceholder',
        explanation: 'A mock API for learning CRUD and frontend data flows safely.',
        code: `fetch('https://jsonplaceholder.typicode.com/posts')`,
        tip: 'Use it for tutorials when you want stable, zero-cost endpoints.',
        useCase: 'Practice apps, demos, and teaching projects.',
      },
    ]),
    toolsUsed: ['vercel', 'hostinger'],
  },
  {
    id: 'ai-dev-tools',
    category: 'ai',
    type: 'guide',
    title: 'Best AI Tools for Developers in 2026',
    slug: 'best-ai-tools',
    description: 'A practical guide to AI assistants, code generation, and content tools for developers.',
    date: '2026-03-11',
    readingTime: '8 min read',
    pinImage: makePinImage('Best AI Tools for Developers', '#10b981'),
    pinterestUrl: 'https://pinterest.com/codewithshree',
    featured: true,
    tags: ['ai', 'tools', 'copilot', 'chatgpt'],
    content: 'An opinionated shortlist of AI tools that genuinely improve developer workflows.',
    sections: createSections([
      {
        heading: 'Code generation assistants',
        explanation: 'These tools help with drafting components, tests, regex, and repetitive scaffolding.',
        code: `// Use AI for drafts, then review for accuracy and architecture`,
        tip: 'The best workflows treat AI as a fast draft engine, not an unreviewed author.',
        useCase: 'Generating first-pass utilities and documentation.',
      },
      {
        heading: 'Content and pin workflows',
        explanation: 'AI can help repurpose long-form posts into pin titles, snippets, and newsletter summaries.',
        code: `// Turn one article into pin copy, newsletter text, and meta descriptions`,
        tip: 'Use one canonical article, then derive distribution assets from it.',
        useCase: 'Scaling content production without losing consistency.',
      },
    ]),
    toolsUsed: ['github-copilot', 'chatgpt', 'canva'],
  },
]

export const sortByNewest = (items) =>
  [...items].sort((left, right) => new Date(right.date) - new Date(left.date))

export const getByCategory = (category) =>
  contentItems.filter((item) => item.category === category)

export const getFeatured = () => contentItems.filter((item) => item.featured)

export const getByType = (type) => contentItems.filter((item) => item.type === type)

export const getBySlug = (category, slug) =>
  contentItems.find((item) => item.category === category && item.slug === slug)

export const getRelatedContent = (item, limit = 3) =>
  contentItems
    .filter((entry) => entry.category === item.category && entry.id !== item.id)
    .slice(0, limit)
