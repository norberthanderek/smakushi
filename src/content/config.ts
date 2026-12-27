import { defineCollection, z } from 'astro:content';

const ingredient = z.object({
  name: z.string(),
  amount: z.string(),
  // Shopping total when the amount is per batch (e.g. dough made twice).
  total: z.string().optional(),
});

// A flat list, or named groups for recipes made of several parts (e.g. dough and filling).
const groupable = <T extends z.ZodTypeAny>(item: T) => z.union([
  z.array(item),
  z.array(z.object({ group: z.string(), items: z.array(item).min(1) })),
]);

const recipesCollection = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    note: z.string().optional(),
    thumbnail: image().optional(),
    categories: z.array(z.string()),
    timeEstimate: z.number().optional(),
    prepTime: z.number().optional(),
    cookTime: z.number().optional(),
    portions: z.number(),
    portionUnit: z.enum(['portion', 'piece']).default('portion'),
    featured: z.boolean().default(false),
    difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
    ingredients: groupable(ingredient),
    steps: groupable(z.string()),
    tags: z.array(z.string()).optional(),
    nutritionalInfo: z.object({
      calories: z.number().optional(),
      protein: z.number().optional(),
      carbs: z.number().optional(),
      fat: z.number().optional(),
    }).optional(),
  }).refine(
    (data) => data.timeEstimate || (data.prepTime && data.cookTime),
    {
      message: "Either timeEstimate or both prepTime and cookTime must be provided",
    }
  ),
});

export const collections = {
  recipes: recipesCollection,
};
