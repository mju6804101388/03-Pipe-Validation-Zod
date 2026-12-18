import { z } from 'zod';

export const BookCategorySchema = z.enum([
  'hardware', 'system', 'programming', 'database', 'network', 'security', 'ai',
]);

export const CreateBookSchema = z.object({
  title: z.string().trim().min(1, 'ต้องระบุชื่อหนังสือ').max(150),
  author: z.string().trim().min(1, 'ต้องระบุชื่อผู้แต่ง').max(100),
  category: BookCategorySchema,
  price: z.number().int('ราคาต้องเป็นจำนวนเต็ม').min(0).max(10000),
  year: z.number().int().min(2500).max(2600),
}).strict();

export const UpdateBookSchema = CreateBookSchema.partial().strict().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล' },
);

export const QueryBooksSchema = z.object({
  category: BookCategorySchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
}).strict();

export const SearchBooksSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookInput = z.infer<typeof CreateBookSchema>;
export type UpdateBookInput = z.infer<typeof UpdateBookSchema>;
export type QueryBooksInput = z.infer<typeof QueryBooksSchema>;
export type SearchBooksInput = z.infer<typeof SearchBooksSchema>;
