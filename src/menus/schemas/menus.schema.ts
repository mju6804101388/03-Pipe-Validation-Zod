import { z } from 'zod';

export const MenuCategorySchema = z.enum(['rice', 'noodle', 'drink', 'dessert']);
const MenuFields = {
  name: z.string().trim().min(1).max(120),
  shop: z.string().trim().min(1).max(60),
  category: MenuCategorySchema,
  price: z.number().int().min(10).max(500),
  spicyLevel: z.number().int().min(0).max(5),
};

const validateSpice = (data: { category?: string; spicyLevel?: number }) =>
  !(['drink', 'dessert'].includes(data.category ?? '') &&
    data.spicyLevel !== undefined && data.spicyLevel !== 0);

export const CreateMenuSchema = z.object(MenuFields).strict().refine(validateSpice,
  { path: ['spicyLevel'], message: 'หมวด drink หรือ dessert ต้องมี spicyLevel เป็น 0' });

export const UpdateMenuSchema = z.object(MenuFields).partial().strict()
  .refine((data) => Object.keys(data).length > 0,
    { message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล' })
  .refine(validateSpice,
    { path: ['spicyLevel'], message: 'หมวด drink หรือ dessert ต้องมี spicyLevel เป็น 0' });

export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
}).strict();

export const SearchMenusSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateMenuInput = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuInput = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusInput = z.infer<typeof QueryMenusSchema>;
export type SearchMenusInput = z.infer<typeof SearchMenusSchema>;
