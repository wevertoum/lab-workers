### 1. How to deal with large calculations on the client-side without blocking the UI?

The main goal is to avoid blocking the main UI thread, which causes the application to freeze. The best approach is to delegate heavy tasks to a background thread using a **Web Worker**.

- **Web Workers:** This is the ideal solution. A Web Worker runs on a completely separate thread, so you can perform CPU-intensive calculations (like processing large data sets, complex math, etc.) without impacting the user interface's responsiveness. Communication between the main thread and the worker is handled via a messaging system (`postMessage`).
- **Service Workers:** While they also run on a separate thread, their primary purpose is to act as a network proxy for features like offline support and push notifications. For pure computation, a Web Worker is the more appropriate tool.

### 2. Is JavaScript synchronous or asynchronous?

JavaScript is fundamentally **synchronous** and **single-threaded**, meaning it executes one line of code at a time.

However, the environment it runs in (like a browser or Node.js) provides APIs that are **asynchronous** (e.g., `fetch`, `setTimeout`, DOM events). JavaScript uses an **Event Loop** to manage these operations. It can start a long-running task (like an API call), and instead of waiting, it moves on. When the task is complete, its callback function is placed in a queue to be executed once the main thread is free. This gives the illusion of multi-threading without blocking the UI.

### 3. What is Hoisting?

Hoisting is JavaScript's behavior of moving declarations to the top of their scope before code execution.

- `var` variables are hoisted and initialized with `undefined`. You can access them before the declaration without an error.
- `let` and `const` are also hoisted, but they are **not** initialized. They exist in a "Temporal Dead Zone" until the line where they are declared is executed. Accessing them before this line results in a `ReferenceError`.
- `function` declarations are fully hoisted, so you can call a function before it's defined in the code.

### 4. Why is the `console.log` output in that specific order?

```javascript
console.log('script start');
setTimeout(function () {
  console.log('setTimeout');
}, 0);
Promise.resolve()
  .then(function () {
    console.log('promise1');
  })
  .then(function () {
    console.log('promise2');
  });
console.log('script end');
```

This demonstrates the JavaScript **Event Loop** and the difference between the **Microtask Queue** and the **Macrotask (or Task) Queue**.

The execution order is:

1.  **Synchronous Code:** The engine runs all synchronous code first.
    - `console.log('script start');`
    - `console.log('script end');`
2.  **Microtask Queue:** After the synchronous code, the engine processes _all_ tasks in the Microtask Queue until it's empty. Promises (`.then()`) are placed here.
    - `console.log('promise1');`
    - The first promise resolves, which queues up the next one.
    - `console.log('promise2');`
3.  **Macrotask Queue:** Only after the Microtask Queue is empty does the engine process _one_ task from the Macrotask Queue. `setTimeout` callbacks are placed here.
    - `console.log('setTimeout');`

So, the order is: synchronous code first, then all promises, and finally the `setTimeout`. The `undefined` you see is just the browser console showing the return value of the last executed statement.
