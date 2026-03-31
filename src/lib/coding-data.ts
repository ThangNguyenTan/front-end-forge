import { Challenge } from '../types';

export const CONTENT_CHALLENGES: Challenge[] = [
  {
    id: "react-1",
    title: "Implement a Counter Component",
    type: "Coding",
    difficulty: "Easy",
    tags: ["React"],
    brief: "Create a simple Counter component with an increment and a decrement button. Display the current count in the center.\n\n### Requirements:\n- The count should start at 0.\n- Clicking '+' increases the count by 1.\n- Clicking '-' decreases the count by 1.",
    starter_code: {
      "App.js": `import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-4xl font-bold">{count}</h1>
      <div className="flex gap-2">
        {/* Implement buttons here */}
      </div>
    </div>
  );
}`
    },
    solution_code: {
       "App.js": `import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-4xl font-bold">{count}</h1>
      <div className="flex gap-2">
        <button 
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          -
        </button>
        <button 
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          +
        </button>
      </div>
    </div>
  );
}`
    },
    hints: ["Use the useState hook for managing the count."]
  },
  {
    id: "js-1",
    title: "Implement useLocalStorage Hook",
    type: "Coding",
    difficulty: "Medium",
    tags: ["React", "JavaScript"],
    brief: "Create a custom hook `useLocalStorage` that synchronizes state with the browser's `localStorage`.\n\n### Requirements:\n- It should take a `key` and an `initialValue`.\n- It should return an array with `[value, setValue]` just like `useState`.\n- Changes to `value` should persist to localStorage.",
    starter_code: {
      "App.js": `import React from 'react';
// import { useLocalStorage } from './useLocalStorage';

export default function App() {
  // const [name, setName] = useLocalStorage('name', 'Bob');

  return (
    <div className="p-8">
      {/* Test your hook here */}
      <input 
        type="text" 
        className="border p-2 rounded"
        placeholder="Type something..."
      />
    </div>
  );
}`
    },
    solution_code: {
       "useLocalStorage.js": `import { useState } from 'react';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
}`
    },
    hints: ["Use a lazy initializer for useState to read the initial value from localStorage."]
  }
];

export function getChallengeById(id: string): Challenge | undefined {
  return CONTENT_CHALLENGES.find(c => c.id === id);
}
