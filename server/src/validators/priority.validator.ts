
import { z } from "zod";

export const prioritySuggestionSchema = z.object({
  suggestions: z
    .array(
      z.object({
        taskId: z.string().min(1),

        suggestedPriority: z.enum([
          "LOW",
          "MEDIUM",
          "HIGH",
        ]),

        reason: z
          .string()
          .trim()
          .min(5)
          .max(250),
      })
    )
    .min(1)
    .max(10),
});

export type PrioritySuggestionResponse = z.infer<
  typeof prioritySuggestionSchema
>;
