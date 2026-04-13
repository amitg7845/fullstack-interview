# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

================================= FRONTEND QUESTIONS ===========================================
In React (Frontend) development, strong knowledge and hands-on experience are expected in the following areas:

JavaScript fundamentals
React.js
State management
API integration
UI development
Debugging and performance optimization

We are sharing the preparation points below. Please go through them thoroughly.

Technical Skills

1. JavaScript Fundamentals

Variables (var, let, const)
Data types
Functions and arrow functions
Closures
Promises
Async / Await
ES6+ features (spread, destructuring, modules)
Event handling

2. React Basics

What is React
Components (Functional & Class components)
JSX
Props and State
Virtual DOM
Component lifecycle methods

3. React Hooks

useState
useEffect
useContext
useRef
useMemo
useCallback

Understanding how hooks manage state and side effects.

4. State Management

Local state
Context API
Redux (basics)
Redux Toolkit

5. Routing

React Router
Navigation between pages
Dynamic routing
Route protection

6. API Integration

REST APIs
Handling API responses
Error handling
Loading states

7. UI Development

Responsive design
CSS / SCSS
Tailwind CSS / Bootstrap
Reusable components
Forms and validation

8. Performance Optimization

Memoization
Lazy loading
Code splitting
Avoiding unnecessary re-renders

9. Testing (Basics)

Unit testing
Jest
React Testing Library

10. Version Control

Git basics
Branching
Merge / Rebase

Project Discussion (Very Important)

Candidates should be ready to explain:

Project architecture
Component structure
State management approach
API integration
UI challenges
Performance optimization
Error handling
Deployment process

Soft Skills (Very Important in Interviews)

Communic project experience clearly
Client interaction
Team collaboration
Problem-solving approach
Time management

Bonus Skills (Good to Have)

TypeScript
GraphQL
Web performance optimization
CI/CD basics
Deployment (Netlify / Vercel / AWS)

react.js:

1. Key Feature of react?
   Key features of React
   React’s main features:

Component‑based architecture: UI is built from reusable components.

Virtual DOM: fast, efficient DOM updates using a lightweight JS copy.

Declarative UI: you describe “what UI should look like for a given state”; React handles DOM changes.

JSX: HTML‑like syntax inside JavaScript.

Unidirectional data flow: data flows from parent to child via props.

Hooks: manage state, effects, and logic in functional components.

2. what is react component?
   A React component is a reusable piece of UI (e.g., Button, Card, LoginForm).
   In modern React it’s usually a function that returns JSX.

function Welcome({ name }) {
return <h1>Hello, {name}</h1>;
}

React apps are components all the way down (App → Layout → Header, Main, Footer → further subcomponents).

3. React current version ?
   At this time, React 19.x is the latest stable line (e.g., 19.2.x).
   React DOM and related tools also follow this version

4. What is React Js?
   React JS (React) is an open‑source JavaScript library for building user interfaces, mainly for web apps.
   It lets you build UIs from components, manages state, and efficiently updates the DOM using the Virtual DOM.
   It is not a full framework (like Angular); it’s a UI library that can be used for entire SPAs or just small widgets.

5. What is Jsx?
   JSX is a syntax extension that lets you write HTML‑like code inside JavaScript.
   Babel compiles it to React.createElement() calls.

   jsx
   const element = <h1>Hello React</h1>;
   It’s not HTML; it’s syntactic sugar for React elements.

6. What is fragment?
   A Fragment (<>...</>) groups elements without adding a wrapper node in the DOM.
   Useful when you can’t wrap everything in a <div> (e.g., in table rows, lists).

jsx
return (
<>

 <h1>Title</h1>
 <p>Content</p>
 </>
 );
 Behind the scenes, React uses React.Fragment.

7. What is vertual DOM?
   The Virtual DOM is a lightweight JS object tree that represents the real DOM.
   React:
   Computes a new Virtual DOM after state/props change.
   Diff it with the previous version.
   Patch only changed parts in the real DOM.
   This makes updates fast and efficient.

Lifecycle of React?
For functional components + hooks, the “lifecycle” is modeled with hooks:

Mount → useEffect(..., []) runs once.

Update → useEffect(..., [deps]) runs when dependencies change.

Cleanup → useEffect returns a cleanup function (runs before next effect or on unmount).

Example:

jsx
useEffect(() => {
// mount + update side effect
const timer = setInterval(() => doWork(), 1000);
return () => clearInterval(timer); // cleanup (unmount / next run)
}, [deps]);
Historically, classes had explicit lifecycle methods (componentDidMount, etc.), but modern React uses hooks.

8. What is use of routing in ReactJs
   Routing lets you:
   Switch between different pages/views without full page reload (SPA).
   Share links (e.g., /users, /about).
   Protect routes (e.g., admin only).
   Practical example with react‑router:

jsx

<!-- import { Routes, Route } from "react-router-dom";

function App() {

 return (
<Routes>
<Route path="/" element={<Home />} />
<Route path="/users" element={<UserList />} />
<Route path="/users/:id" element={<UserDetail />} />
</Routes>
);
} -->

9. How to bind or store your data into React component?
   There are two main places:

Prop‑based (from parent):

jsx

<!-- function Greeting({ name }) {
  return <h1>Hello {name}</h1>;
}
State‑based (local data):

jsx

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
} -->

You can:
Pass data via props (from parent → child).
Store changing data in state (useState, useReducer).
Store global data with Context / Redux.

10. what is hooks?
    Hooks are functions that let you use React features (state, effects, context, refs, etc.) inside functional components.

Examples:
useState → local state.
useEffect → side effects.
useContext → read Context.
useReducer → complex state logic.
useRef → store mutable values / DOM refs.

Hooks follow:
Rules:
Only call hooks at the top level (not inside loops/conditions).
Only call hooks from React components or custom hooks.

11. what is props?
    Props are inputs passed from parent to child (like function arguments).
    They are read‑only inside the child.
    jsx
    function Avatar({ src, alt }) {
    return <img src={src} alt={alt} />;
    }
    function Parent() {
    return <Avatar src="/me.jpg" alt="My photo" />;
    }
    Props are for configuration (what text, images, callbacks to use).

how to call restapi in react.js?
Use fetch or axios inside useEffect and store the result in state.

jsx

<!-- Ref. components </UserList> -->

Modern alternative: react‑query / SWR for caching, deduplication, loading/error states.

12. custome hooks?
    A custom hook is a function starting with use that uses other hooks inside and is called from components.

Example:
Ref. <CustomDisplay/>
This pattern keeps API logic re‑usable across components.

13. how to do conditional rendaring in react?
    PENDING

14. how to manage state in reactjs?
    Multiple levels:
    Local state (useState, useReducer) → per‑component.
    jsx :
    const [count, setCount] = useState(0); Ref. <Counter/>
    Prop‑drilling → lifting state up to a common parent:
    function App() {
    const [count, setCount] = useState(0);
    return (
    <>
    <Increment count={count} onIncrement={setCount} />
    <Display count={count} />
    </>
    );
    }

15. lifting up state ?
    Lifting state up means moving shared state to the closest common ancestor and passing it down via props (or via Context).
    (Parent holds shared data, passes to children via props so they stay synced.)
    Ref. <CounterApp/>

16. diffrance b/w props and useState?
    | Aspect | Props | useState |
    | ---------- | ---------------------------------------- | -------------------------------- |
    | Direction | From parent → child | Owned by the component itself |
    | Mutability | Read‑only (child should not mutate them) | Can be updated via setter (setX) |
    | Lifetime | As long as the parent renders them | Lasts while component is mounted |
    | Use case | Configure component, pass callbacks | Store changing internal data |

17. context api?
    Context lets you pass data deeply without props drilling.
    Context is good for:
    Theme, user auth, locale, persistence tokens.
    But avoid over‑using it; prefer props for simple data.
    Ref. App.jsx for Context API

18. useMemo?
    "Remember expensive calculations, don't redo them every time". useMemo memoizes a computed value to avoid recalculating on every render.

    Use it when
    The computation is expensive (e.g., filter/sort large lists).
    You want to avoid repeating it on every render.
    Ref. <MemoComponent/>

19. usecallback?
    useCallback = "Save the same button click function so child doesn't re-render"

20. Control component?
    A controlled component is one where React manages the value via state.
    Ref. <LoginForm/>
    Rules:
    Always set value and onChange.
    IMPORTANT => Do not use ref / current.value as the main source of truth.

21. useRef/Uncontrolled component
    ref.current.value = Directly read input value (bypasses React state).
    An uncontrolled component stores its value in the DOM / ref, not in React state.
    Best for:
    File inputs, submit‑only inputs, cases where you don’t need change‑by‑change re‑renders.
    function FileUploader() {
    const fileRef = useRef(null);

const handleSubmit = () => {
const file = fileRef.current.files[0];
uploadFile(file);
};

return (

<div>
<input type="file" ref={fileRef} />
<button onClick={handleSubmit}>Upload</button>
</div>
);
}

                        layzy, suspense(code spliting)
                        Diff b/w previous ver of React and currect one.

javaScript:

DataTypes in Js
Spread operator, rest operator
What is closure?
What is hoisting?
what are anonymous function?
what are Arrow function?
What is callback?
what is async & await?
map, reduce, foreach , filter, some, every
event bubling?
what is event loop?
ES6 feature?
optional chain?
how to handle error in js?
localstorage?
sessionstorage?
higher order function?
prototype
debouncing
throttling
truthy and falsy values in javascript
What is the difference between call(), apply(), and bind()?
object destructure
array destructure
Difference between null and undefined?
Shallow copy, deep copy
