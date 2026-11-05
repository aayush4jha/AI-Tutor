import { describe, expect, it } from "vitest";
import { runCalculator } from "./calculator";

describe("calculator tool", () => {
  it("does arithmetic and functions", () => {
    expect(runCalculator({ expression: "20^2 / (2 * 10)" }).result).toBe("20");
    expect(runCalculator({ expression: "sqrt(2 * 10 * 45)" }).result).toBe("30");
    expect(runCalculator({ expression: "sin(30 deg)" }).result).toBe("0.5");
  });
  it("handles units and conversions", () => {
    expect(runCalculator({ expression: "72 km/h to m/s" }).result).toBe("20 m / s");
    expect(runCalculator({ expression: "20 m/s * 3 s" }).result).toBe("60 m");
  });
  it("reports errors instead of throwing", () => {
    expect(runCalculator({ expression: "2 +* 3" }).error).toBeTruthy();
    expect(runCalculator({ expression: "" }).error).toMatch(/Invalid input/);
    expect(runCalculator({}).error).toMatch(/Invalid input/);
  });
  it("blocks parser access and large allocations", () => {
    expect(runCalculator({ expression: 'evaluate("1+1")' }).error).toMatch(/disabled/);
    expect(runCalculator({ expression: 'import({x: 1})' }).error).toBeTruthy();
    expect(runCalculator({ expression: "ones(10000, 10000)" }).error).toMatch(/disabled/);
    expect(runCalculator({ expression: 'createUnit("foo")' }).error).toMatch(/disabled/);
    expect(runCalculator({ expression: "x".repeat(301) }).error).toMatch(/Invalid input/);
  });
});
