import { expect } from "vitest";
import { toHaveStyle } from "./matchers/toHaveStyle.mjs";
// src/vitest.ts
expect.extend({ toHaveStyle });
