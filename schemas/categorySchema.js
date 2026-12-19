
import { z } from "zod";

export const categorySchema = z.object({
  name: z
    .string()
    .min(2, "Category name must be at least 2 characters"),

  type: z
    .enum(["income", "expense"], {
      message: "Type must be income or expense",
    }),
});
