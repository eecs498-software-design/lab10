/**
 * Exercise 3 — `addInitializer(...)` + decorator stacking
 *
 * In this file you will:
 * - see a worked example where `addInitializer(...)` updates an existing instance field
 * - implement a decorator that records method names into an existing array on each instance
 * - stack that decorator with another decorator that changes the return value
 *
 * This exercise intentionally does NOT use `.bind(...)`.
 */

// -------- Example: addInitializer can update an existing field --------
function countSetup(_originalMethod: any, context: ClassMethodDecoratorContext) {
  context.addInitializer(function () {
    const self = this as any;
    self.setupCount += 1;
  });
}

class ExampleCounter {
  setupCount = 0;

  @countSetup
  ping() {
    return "ping";
  }
}

const exampleCounter = new ExampleCounter();
console.log("example setup count:", exampleCounter.setupCount);

// -------- Provided: a working decorator that changes string results --------
function suffixResult(suffix = "!") {
  return function actualDecorator(
    originalMethod: any,
    _context: ClassMethodDecoratorContext,
  ) {
    return function replacementMethod(this: any, ...args: any[]) {
      const result = originalMethod.call(this, ...args);
      return typeof result === "string" ? result + suffix : result;
    };
  };
}

// -------- TODO: implement registerAction --------
function registerAction(_originalMethod: any, _context: ClassMethodDecoratorContext) {
  // TODO:
  // 1. Read the method name from the context object.
  // 2. Reject private methods.
  // 3. Use addInitializer(...) so that each instance pushes the decorated
  //    method name into its existing `registeredActions` array.
  //
  // Important:
  // - do NOT use .bind(...)
  // - do NOT return a replacement method
  // - the setup should happen automatically when an instance is created
}

class ActionPanel {
  registeredActions: string[] = [];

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
    return this.registeredActions.join(",");
  }
}

const panel = new ActionPanel();
console.log("registered actions:", panel.actionSummary());
console.log("save result:", panel.save());
console.log("cancel result:", panel.cancel());
