import { z } from "zod";

export const plotSchema = z.object({
  title: z.string().optional(),
  xLabel: z.string(),
  yLabel: z.string(),
  xDomain: z.tuple([z.number(), z.number()]),
  yDomain: z.tuple([z.number(), z.number()]),
  series: z
    .array(
      z.object({
        label: z.string().optional(),
        points: z.array(z.tuple([z.number(), z.number()])).optional(),
        expr: z.string().max(200).optional(),
        from: z.number().optional(),
        to: z.number().optional(),
        dashed: z.boolean().optional(),
      }),
    )
    .min(1),
  annotations: z.array(z.object({ x: z.number(), y: z.number(), text: z.string().max(60) })).optional(),
});

export type PlotSpec = z.infer<typeof plotSchema>;
