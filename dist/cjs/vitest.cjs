"use strict";
let vitest = require("vitest");
const require_toHaveStyle = require("./matchers/toHaveStyle.cjs");
// src/vitest.ts
vitest.expect.extend({ toHaveStyle: require_toHaveStyle.toHaveStyle });
