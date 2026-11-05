import { all, create, type MathJsInstance } from "mathjs";
import { z } from "zod";
import type { ToolSpec } from "../types";

/**
 * A restricted mathjs instance: arithmetic, functions and units, but no access to the parser itself,
 * no unit/function creation and no large-allocation helpers. See mathjs "security" guidance.
 */
const math: MathJsInstance = create(all!);
const evaluate = math.evaluate.bind(math);
const disabled = () => {
  throw new Error("This function is disabled in the calculator.");
};
math.import(
  {
    import: disabled,
    createUnit: disabled,
    evaluate: disabled,
    parse: disabled,
    simplify: disabled,
    derivative: disabled,
    resolve: disabled,
    compile: disabled,
    reviver: disabled,
    ones: disabled,
    zeros: disabled,
    identity: disabled,
    range: disabled,
    random: disabled,
    randomInt: disabled,
    pickRandom: disabled,
  },
  { override: true },
);

export const CALCULATOR_TOOL: ToolSpec = {
  name: "calculate",
  description:
    "Evaluate a mathematical expression exactly as a scientific calculator would, to verify arithmetic before " +
    "stating any numerical result. Supports + - * / ^, parentheses, sqrt, sin/cos/tan (radians, or use 'deg' e.g. " +
    "sin(30 deg)), log (natural), log10, exp, pi, e, abs, and physical units with conversion, e.g. " +
    "'20 m/s * 3 s', '0.5 * 9.8 m/s^2 * (2 s)^2', '72 km/h to m/s'. One expression per call.",
  inputSchema: {
    type: "object",
    properties: {
      expression: { type: "string", description: "The expression to evaluate." },
      purpose: { type: "string", description: "Short note on what this checks, e.g. 'maximum height'." },
    },
    required: ["expression"],
    additionalProperties: false,
  },
};

export const calculatorInputSchema = z.object({
  expression: z.string().min(1).max(300),
  purpose: z.string().max(120).optional(),
});

export type CalculatorResult = { expression: string; result?: string; error?: string };

export function runCalculator(input: unknown): CalculatorResult {
  const parsed = calculatorInputSchema.safeParse(input);
  if (!parsed.success) return { expression: String((input as { expression?: unknown })?.expression ?? ""), error: "Invalid input: provide { expression: string } (max 300 characters)." };
  const { expression } = parsed.data;
  try {
    const value = evaluate(expression);
    if (typeof value === "function") return { expression, error: "Expression evaluates to a function, not a value." };
    const result = math.format(value, { precision: 10 });
    if (result.length > 500) return { expression, error: "Result too large to display." };
    return { expression, result };
  } catch (error) {
    return { expression, error: error instanceof Error ? error.message : String(error) };
  }
}
