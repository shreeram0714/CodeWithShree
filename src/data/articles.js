export const articles = [
  {
    slug: 'js-interview-questions',
    category: 'JavaScript',
    title: 'Top 10 JavaScript Interview Questions Every Developer Must Know',
    description: 'Prepare for your next interview with these commonly asked JavaScript questions.',
    metaDescription: 'Master the top JavaScript interview questions to ace your developer interviews.',
    content: `# Top 10 JavaScript Interview Questions Every Developer Must Know

Interviews often feature tricky JavaScript questions. In this guide we cover the top 10 and provide code examples, tips, and practical use cases.

## 1. What is a closure?
A closure gives you access to an outer function's scope from an inner function.

Example:

\
function makeAdder(x) {\n  return function(y) {\n    return x + y;\n  };\n}\nconst add5 = makeAdder(5);\nconsole.log(add5(2)); // 7\n\

Tip: closures are useful for data privacy and callbacks.

## 2. What is hoisting?
Both function declarations and variable declarations are hoisted in JS.

Example:

\
console.log(a); // undefined\nvar a = 5;\n\


tip: let/const are not hoisted in the same way.

## 3. Explain event delegation.
...
`,
  },
  {
    slug: 'js-array-methods',
    category: 'JavaScript',
    title: '10 JavaScript Array Methods Every Developer Should Know',
    description: 'A quick rundown of essential array methods.',
    metaDescription: 'Learn the most important JavaScript array methods with examples and use cases.',
    content: `# 10 JavaScript Array Methods Every Developer Should Know

Arrays are fundamental in JS. Here are the top methods with usage examples and tips.

1. **map()** - transforms each element.

\
const nums = [1,2,3];\nconst squared = nums.map(n => n*n);\n// [1,4,9]\n\

2. **filter()** - returns items matching criteria.

...
`,
  },
  {
    slug: 'react-hooks-guide',
    category: 'React',
    title: '10 React Hooks Every Developer Should Know',
    description: 'Key hooks that simplify React components.',
    metaDescription: 'Understand the essential React hooks you need for modern development.',
    content: `# 10 React Hooks Every Developer Should Know

React hooks let you use state and other features without writing classes. This article explains the top hooks with examples.

1. **useState**

\
import { useState } from 'react';\nconst [count, setCount] = useState(0);\n\

2. **useEffect** - perform side effects.

...
`,
  },
  {
    slug: 'css-tricks',
    category: 'CSS',
    title: '10 CSS Tricks Every Developer Should Know',
    description: 'Simple CSS techniques that improve layout and UX.',
    metaDescription: 'Boost your styling skills with these 10 essential CSS tricks.',
    content: `# 10 CSS Tricks Every Developer Should Know

CSS can do more than you think. These tricks help with responsive designs, animations, and more.

1. **Flexbox centering**

\
.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\

...
`,
  },
  {
    slug: 'vscode-shortcuts',
    category: 'Tools',
    title: '10 VS Code Shortcuts Every Developer Should Know',
    description: 'Boost your productivity with these keyboard shortcuts.',
    metaDescription: 'Learn the top VS Code shortcuts to navigate and edit code faster.',
    content: `# 10 VS Code Shortcuts Every Developer Should Know

Knowing shortcuts can save hours. Here are the most useful ones.

1. **Ctrl+P** - quick file open.

...
`,
  },
  {
    slug: 'chrome-extensions',
    category: 'Tools',
    title: '10 Chrome Extensions Every Developer Should Use',
    description: 'Browser extensions that help with development.',
    metaDescription: 'Discover the Chrome extensions that every web developer should install.',
    content: `# 10 Chrome Extensions Every Developer Should Use

Extensions can augment your workflow. These are our top picks.

1. **React Developer Tools**

...
`,
  },
  {
    slug: 'useful-apis',
    category: 'Tools',
    title: '10 APIs Every Developer Should Know',
    description: 'APIs that are handy for building projects quickly.',
    metaDescription: 'Explore 10 public APIs that are useful for developers.',
    content: `# 10 APIs Every Developer Should Know

From maps to weather, APIs now power modern apps. Here are some essential ones.

1. **OpenWeatherMap**

...
`,
  },
];