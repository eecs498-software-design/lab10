/**
 * Exercise 1 — First decorator: `@loggedMethod`
 *
 * In this file you will:
 * - look at one tiny worked example of wrapping behavior
 * - implement a method decorator that logs before and after a method call
 * - preserve `this`, arguments, and the original return value
 * 
 * AI Disclaimer: Some portions of these examples and comments were generated
 * using AI tools.
 * 
 */

// -------- Example: ordinary wrapper function --------
function wrapWithLogs<Args extends any[], Return>(
  fn: (...args: Args) => Return,
) {
  return (...args: Args): Return => {
    console.log("WRAP: before");
    const result = fn(...args);
    console.log("WRAP: after");
    return result;
  };
}

const wrappedAdd = wrapWithLogs((a: number, b: number) => a + b);
console.log("example result:", wrappedAdd(2, 4));

// -------- TODO: implement the decorator --------
function loggedMethod(
  originalMethod: any,
  context: ClassMethodDecoratorContext,
) {
  // TODO:
  // Return a replacement method that:
  // 1. logs "LOG: Entering method."
  // 2. calls the original method with the same `this` and arguments
  // 3. logs "LOG: Exiting method."
  // 4. returns the original result
  return originalMethod;
}

class Person {
  constructor(public name: string) {}

  @loggedMethod
  greet() {
    console.log(`Hello, my name is ${this.name}.`);
  }
}

new Person("Ron").greet();
