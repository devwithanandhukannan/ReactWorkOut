import { useEffect, useState } from "react"

const StudyuseEffect = () =>{
    const [counter, setCounter] = useState(0)

    useEffect(()=>{
        setCounter((prev)=>{
            return prev +1
        })
    },[])

    return(
        <>
        <h1>counter value is {counter}</h1>
        </>
    )
}
export default StudyuseEffect

// Great! Let’s fully understand **useMemo** — what it is, why it’s needed, and when NOT to use it — with crystal-clear examples.

// ---

// # ⭐ 1. What is `useMemo`?

// `useMemo` is a React hook that **memorizes** (caches) the result of a calculation and **reuses it** unless its dependencies change.

// ### Syntax:

// ```js
// const memoValue = useMemo(() => {
//   return expensiveCalculation();
// }, [dependencies]);
// ```

// * React will **only re-run** `expensiveCalculation()` when dependencies change.
// * Otherwise, it returns the **cached value** (saved from previous render).

// ---

// # ⭐ 2. Why do we use `useMemo`?

// ### To **avoid re-running expensive operations** every render:

// ❌ Sorting huge arrays
// ❌ Heavy loops
// ❌ Big calculations
// ❌ Filtering large lists
// ❌ Creating derived data that’s slow

// ---

// # ⭐ 3. Real Example: Without `useMemo` (the problem)

// Imagine a component doing heavy calculation:

// ```jsx
// import { useState } from "react";

// function SlowComponent() {
//   const [count, setCount] = useState(0);

//   // ❌ Very slow calculation
//   const expensiveValue = heavyCalculation();

//   return (
//     <>
//       <h1>Result: {expensiveValue}</h1>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </>
//   );
// }

// function heavyCalculation() {
//   console.log("Heavy calculation running...");
//   let total = 0;
//   for (let i = 0; i < 2000000000; i++) {
//     total += i;
//   }
//   return total;
// }
// ```

// ### ❌ Problem:

// Every time you click the button:

// * The component re-renders
// * `heavyCalculation()` runs AGAIN
// * UI becomes **slow**, laggy, freezes, high CPU usage

// ---

// # ⭐ 4. Fix With `useMemo`

// ```jsx
// import { useMemo, useState } from "react";

// function SlowComponent() {
//   const [count, setCount] = useState(0);

//   const expensiveValue = useMemo(() => {
//     return heavyCalculation();
//   }, []); // 👈 Only run once

//   return (
//     <>
//       <h1>Result: {expensiveValue}</h1>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </>
//   );
// }

// function heavyCalculation() {
//   console.log("Heavy calculation running...");
//   let total = 0;
//   for (let i = 0; i < 2000000000; i++) {
//     total += i;
//   }
//   return total;
// }
// ```

// ### ✔️ Benefits:

// * Heavy code runs **only once**
// * Clicking button no longer freezes UI
// * Cached result reused
// * React becomes **fast**

// ---

// # ⭐ 5. Example where `useMemo` depends on data

// ```jsx
// const filteredUsers = useMemo(() => {
//   return users.filter(user => user.age > 18);
// }, [users]);
// ```

// Here `useMemo` runs only when `users` changes.

// ---

// # ⭐ 6. Example showing the real difference

// ### ❌ Without useMemo:

// ```jsx
// const doubled = numbers.map(n => n * 2); // re-runs every render
// ```

// Even if numbers didn’t change, this re-runs every time.

// ---

// ### ✔️ With useMemo:

// ```jsx
// const doubled = useMemo(() => {
//   return numbers.map(n => n * 2);
// }, [numbers]);
// ```

// Now it re-runs *only if numbers change*.

// ---

// # ⭐ 7. When **NOT** to use useMemo

// Don’t use useMemo for:

// ❌ Small operations
// ❌ Simple calculations
// ❌ Every variable
// ❌ Premature optimization
// ❌ Readability suffers

// Use it **only** when a calculation is heavy OR causes unnecessary re-renders.

// ---

// # ⭐ 8. Summary Table

// | Feature                         | useMemo | useState | useRef |
// | ------------------------------- | ------- | -------- | ------ |
// | Memoizes (caches) values        | ✅ Yes   | ❌ No     | ❌ No   |
// | Triggers re-render              | ❌ No    | ✅ Yes    | ❌ No   |
// | Used for expensive calculations | ✅ Yes   | ❌ No     | ❌ No   |

// ---

// # ⭐ Want a real UI example?

// I can show:

// * A big list filtering example
// * A sort list slow example
// * A real world project example

// Just tell me which one you want!

// Great question — developers often confuse **useEffect** and **useMemo**, but they are totally different tools used for totally different purposes.

// Let’s break it down simply, clearly, and with examples.

// ---

// # ⭐ **useEffect vs useMemo — The Simple Explanation**

// | Hook          | Purpose                                | Runs When                                     | Best For                                |
// | ------------- | -------------------------------------- | --------------------------------------------- | --------------------------------------- |
// | **useEffect** | Run side effects (code OUTSIDE React)  | After render                                  | API calls, timers, DOM updates, logging |
// | **useMemo**   | Cache (memoize) expensive calculations | During render (ONLY when dependencies change) | Speed optimization, avoid recomputation |

// ---

// # ⭐ **1. What useEffect does**

// `useEffect` runs **AFTER the component renders**.

// Use it for **side effects**, meaning:

// * Fetching data (API)
// * Updating DOM (ref)
// * Subscribing to events
// * Logging
// * Setting up timers
// * Any code that should NOT run inside render()

// Example:

// ```jsx
// useEffect(() => {
//   console.log("Component rendered");
// }, []);
// ```

// ### ❗ IMPORTANT:

// `useEffect` **does not return a value to the UI**.
// It does NOT cache anything.

// ---

// # ⭐ **2. What useMemo does**

// `useMemo` runs **during render** and returns a **cached value**.

// Use it to avoid expensive calculations on every render.

// Example:

// ```jsx
// const expensiveValue = useMemo(() => {
//   return heavyWork();
// }, [data]);
// ```

// This returns the cached result unless `data` changes.

// ### ❗ IMPORTANT:

// useMemo does **NOT** run any side effects (no API, no DOM changes).

// ---

// # ⭐ **3. Visual Difference**

// ```
// useMemo → Runs DURING render → Gives a VALUE
// useEffect → Runs AFTER render → Does ACTIONS
// ```

// ---

// # ⭐ **4. Example to show the difference**

// ## ❌ Without useMemo (slow)

// ```jsx
// const filtered = users.filter(u => u.age > 18); // runs every render
// ```

// Even if users don’t change, filtering runs again → slow.

// ---

// ## ✔️ With useMemo (fast)

// ```jsx
// const filtered = useMemo(() => {
//   return users.filter(u => u.age > 18);
// }, [users]);
// ```

// Runs only when users changes.

// ---

// ## ✔️ useEffect (side effect)

// ```jsx
// useEffect(() => {
//   console.log("Users changed!");
// }, [users]);
// ```

// Runs only when users changes, **but does NOT return anything**.

// ---

// # ⭐ **5. Example comparing both together**

// ```jsx
// const expensiveValue = useMemo(() => {
//   return heavyCalculation(); // do calculation
// }, [count]);

// useEffect(() => {
//   console.log("Value changed:", expensiveValue); // do side effect
// }, [expensiveValue]);
// ```

// 📝 Summary:

// * `useMemo` calculates something
// * `useEffect` reacts to the calculated result

// ---

// # ⭐ **6. Conclusion Table**

// | Feature                      | useEffect | useMemo |
// | ---------------------------- | --------- | ------- |
// | Performs side effects        | ✅ Yes     | ❌ No    |
// | Returns a value              | ❌ No      | ✅ Yes   |
// | Runs after render            | ✅ Yes     | ❌ No    |
// | Runs during render           | ❌ No      | ✅ Yes   |
// | Used for calculation         | ❌ No      | ✅ Yes   |
// | Used for API calls           | ✅ Yes     | ❌ No    |
// | Prevents heavy recomputation | ❌ No      | ✅ Yes   |

// ---

// # ⭐ If you want, I can show:

// * What happens step-by-step in the React lifecycle
// * Real example where useEffect makes code slow
// * Real example where useMemo fixes performance

// Just tell me!
