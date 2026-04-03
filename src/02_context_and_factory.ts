/**
 * Exercise 2 — Context object + decorator factory
 *
 * In this file you will:
 * - look at a tiny worked example using `context.name`
 * - use `ClassMethodDecoratorContext`
 * - turn `loggedMethod` into a decorator factory
 * - customize logging prefixes like `@loggedMethod("⚠️")`
 *
 * AI Disclaimer: Some portions of these examples and comments were generated
 * using AI tools.
 *
 */

// -------- Example: the context knows the method name --------
function announceName(
  originalMethod: any,
  context: ClassMethodDecoratorContext,
) {
  console.log("example method name:", String(context.name));
}

class Example {
  @announceName
  ping() {
    console.log("ping body");
  }
}

new Example().ping();

// -------- TODO: turn this into a decorator factory --------
function loggedMethod(_headMessage = "LOG:") {
  return function actualDecorator(
    originalMethod: any,
    context: ClassMethodDecoratorContext,
  ) {
    // TODO:
    // 1. use the real method name from context.name
    // 2. log with the configured prefix
    // 3. return a replacement method
    return originalMethod;
  };
}

class OrderService {
  @loggedMethod("⚠️")
  placeOrder(item: string) {
    console.log(`Placing order for ${item}`);
  }
}

new OrderService().placeOrder("mug");
