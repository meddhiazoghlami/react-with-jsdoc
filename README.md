# Javascript + React + JSDOC 
This is a sample project that walks you through integrating JSDoc so you can generate documentation (HTML) from your components — including JSX. It contains exact commands, config files, example components with JSDoc comments, and quick troubleshooting notes. and most importantly write type safe JS code.

### Goal

- Add JSDoc and the jsdoc-babel plugin so JSX is parsed

- Add a docs generation script and example component docs

- Optionally preview docs locally

### Prerequisites

- Node.js (v16+ recommended) and npm

- A terminal

- Code editor (VS Code recommended)

### Quick Installation

```bash
# install dev dependencies for JSDoc + Babel preprocessing
npm install --save-dev jsdoc jsdoc-babel @babel/core @babel/preset-env @babel/preset-react

# (optional) developer convenience to preview generated docs
npm install --save-dev serve
```

### Steps to include JSDOC 

1. add a `jsdoc.conf.json`, and paste the below json content, This will let the lib know where to apply the checks:

```json
{
  "plugins": ["node_modules/jsdoc-babel", "plugins/markdown"],
  "source": {
    "include": ["src"],
    "includePattern": ".+\\.jsx?$",
    "excludePattern": "(^|\\/)_"
  },
  "babel": {
    "extensions": ["js", "jsx"],
    "babelrc": false,
    "presets": ["@babel/preset-env", "@babel/preset-react"]
  },
  "opts": {
    "destination": "./docs",
    "recurse": true
  }
}
```

2. add `jsconfig.json` file at the root of the project, This file tells VS Code how to handle JavaScript files and JSX, enabling intellisense and type checking for JS with JSDoc:

```json 
{
  "compilerOptions": {
    "jsx": "react-jsx",      // use the new JSX transform (React 17+)
    "checkJs": true,         // enable type checking for JS files
    "allowJs": true   ,      // allow JS files to be processed
    "types": ["react", "react-dom"]       
  },
  "include": ["src"]         // include your source folder
}
```

---

## Example of type safety in developement

**wrong type argument**
![Wrong Type Example](doc_images/args_types.png)

**not enough arguments**
![Not Enough Arguments Example](doc_images/args.png)

**wrong props type**
![wrong props type Example](doc_images/props.png)

## Gradual Adoption Plan

If you already have a React project and want to start adding JSDoc without fixing all old code immediately:

1. Create a “new code” folder (e.g., `src/v2`) for documented files.
2. Add a `jsconfig.json` in that folder so VS Code checks only that code.
3. Update `jsdoc.conf.json` to include only that folder.
4. In old files, suppress type checks with `// @ts-nocheck` until migrated.

---

## Documenting Functions, Objects, and Classes

### Function Example
```js
/**
 * Adds two numbers together.
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 */
export function sum(a, b) {
  return a + b;
}
```

### Object Example
```js
/**
 * @typedef {Object} User
 * @property {number} id - Unique identifier
 * @property {string} name - User's name
 * @property {boolean} active - Whether the user is active
 */

/** @type {User} */
export const exampleUser = { id: 1, name: "Alice", active: true };
```

### Class Example
```js
/**
 * Represents a Rectangle.
 */
export class Rectangle {
  /**
   * @param {number} width - Width of the rectangle.
   * @param {number} height - Height of the rectangle.
   */
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  /** @returns {number} Area of the rectangle. */
  getArea() {
    return this.width * this.height;
  }
}
```

---

## Documenting React Components

```jsx
/**
 * @typedef {Object} ButtonProps
 * @property {string} label - Text shown inside the button
 * @property {() => void} onClick - Click handler
 */

/**
 * Primary button used across the app.
 *
 * @component
 * @param {ButtonProps} props
 * @returns {JSX.Element}
 * @example
 * <Button label="Click me" onClick={() => alert('clicked')} />
 */
export default function Button({ label, onClick }) {
  return (
    <button onClick={onClick} className="px-3 py-1 rounded">
      {label}
    </button>
  );
}

```

## Documenting React Hooks

### useState Example
```jsx
/**
 * Counter component with documented useState hook.
 * @component
 * @returns {JSX.Element}
 */
export default function Counter() {
  /** @type {[number, React.Dispatch<React.SetStateAction<number>>]} */
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  );
}
```

### useEffect Example
```jsx
useEffect(() => {
  document.title = `Count: ${count}`;
}, [count]);
```

Or documented inline:

```jsx
useEffect(
  /**
   * Updates the document title when count changes.
   * @returns {void}
   */
  () => {
    document.title = `Count: ${count}`;
  },
  [count]
);
```

---

## Example Utility Module

```js
/**
 * Adds two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
export function sum(a, b) {
  return a + b;
}

/**
 * Returns a greeting.
 * @param {string} name
 * @returns {string}
 */
export function sayName(name) {
  return `Hello, ${name}!`;
}
```

---

## Best Practices

- Always describe parameters.
- Use `@typedef` for reusable object shapes.
- For hooks: annotate `useState` with tuple type, annotate `useEffect` when it has meaningful behavior.
- Keep examples small and relevant.
- Use plural `[]` for array types: `string[]`, `number[]`.

---

## Generating Docs

Run:

```bash
npm run docs
```

Or add to `package.json`:

```json
"scripts": {
  "docs": "jsdoc -c jsdoc.conf.json"
}
```

Output goes to `/docs` — open `docs/index.html` locally or host it.