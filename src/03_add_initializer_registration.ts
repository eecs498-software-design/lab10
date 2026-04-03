/**
 * Exercise 3 — `addInitializer(...)` + decorator stacking
 *
 * In this file you will:
 * - see a worked example where `addInitializer(...)` updates a new instance field
 * - implement a decorator that records method names into a new array on each instance
 * - stack that decorator with another decorator that changes the return value
 *
 * AI Disclaimer: Some portions of these examples and comments were generated
 * using AI tools.
 */

// -------- Example: addInitializer can update an existing field --------
function countSetup(originalMethod: any, context: ClassMethodDecoratorContext) {
  context.addInitializer(function () {
    const self = this as any;
    self.setupCount ??= 0;
    self.setupCount += 1;
  });
}

class ExampleCounter {
  @countSetup
  ping() {
    return "ping";
  }
}

const exampleCounter = new ExampleCounter();
console.log("example setup count:", (exampleCounter as any).setupCount);

// -------- Provided: a working decorator that changes string results --------
function suffixResult(suffix = "!") {
  return function actualDecorator(
    originalMethod: any,
    context: ClassMethodDecoratorContext,
  ) {
    return function replacementMethod(this: any, ...args: any[]) {
      const result = originalMethod.call(this, ...args);
      return typeof result === "string" ? result + suffix : result;
    };
  };
}

// -------- TODO: implement registerAction --------
function registerAction(
  originalMethod: any,
  context: ClassMethodDecoratorContext,
) {
  // TODO:
  // 1. Read the method name from the context object.
  // 2. Reject private methods.
  // 3. Use addInitializer(...) so that each instance pushes the decorated
  //    method name into a new `registeredActions` array.
  //
  // Important:
  // - do NOT use .bind(...)
  // - do NOT return a replacement method
  // - the setup should happen automatically when an instance is created
}

class ActionPanel {
  // This method should be registered, and its returned string should be changed.
  @registerAction
  @suffixResult("!")
  save() {
    return "save";
  }

  // This method should also be registered.
  @registerAction
  cancel() {
    return "cancel";
  }

  actionSummary() {
    return (this as any).registeredActions.join(",");
  }
}

const panel = new ActionPanel();
console.log("registered actions:", panel.actionSummary());
console.log("save result:", panel.save());
console.log("cancel result:", panel.cancel());
