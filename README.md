# Decorators Lab

This repo follows the same format as the earlier labs:

- each exercise lives in `src/`
- each exercise prints deterministic output
- `npm run test` runs the student files and diffs them against the expected output in `solution/`
- `teacher_solution_src/` contains completed reference implementations
- `npm run teacher:test` runs the teacher versions directly

## Setup

```bash
npm install
npm run teacher:test
```

This lab uses the **new standard decorators model** supported by TypeScript 5.0+.
We are **not** using legacy `--experimentalDecorators`.

## Lab structure

This lab is about **metaprogramming**, but the exercises focus almost entirely on **decorators**.

1. **Exercise 1 — first decorator**
   - build `@loggedMethod`
   - wrap a method with enter/exit logs
2. **Exercise 2 — context + decorator factory**
   - use `context.name`
   - turn `loggedMethod` into `@loggedMethod("⚠️")`
3. **Exercise 3 — `addInitializer(...)` + stacking**
   - use `addInitializer(...)` for per-instance setup
   - implement a decorator that records method names into an existing per-instance array
   - stack it with another decorator that changes the return value

## Teacher solutions

Run everything:
```bash
npm run teacher:test
```

Or individually:
```bash
npm run teacher:ex01
npm run teacher:ex02
npm run teacher:ex03
```

## Exercise 1 — `@loggedMethod`

Open `src/01_logged_method.ts`.

This file covers:
- a small worked example of wrapping behavior
- the basic shape of a method decorator
- returning a replacement method
- preserving `this`, arguments, and return value

Run:
```bash
npm run ex01
```

## Exercise 2 — context + factory

Open `src/02_context_and_factory.ts`.

This file covers:
- `ClassMethodDecoratorContext`
- `context.name`
- decorator factories
- configurable prefixes like `@loggedMethod("⚠️")`

Run:
```bash
npm run ex02
```

## Exercise 3 — `addInitializer(...)` + stacking

Open `src/03_add_initializer_registration.ts`.

This file covers:
- `context.addInitializer(...)`
- using the context object during setup
- a decorator that records method names into an existing per-instance array
- stacking that decorator with a decorator that changes returned strings

Run:
```bash
npm run ex03
```

## Full check

Student files:
```bash
npm run test
```

Teacher files:
```bash
npm run teacher:test
```
