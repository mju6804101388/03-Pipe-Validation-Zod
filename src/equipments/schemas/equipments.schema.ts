import { z } from 'zod';

export const EquipmentCategorySchema = z.enum(['camera', 'laptop', 'sensor', 'projector']);
export const EquipmentStatusSchema = z.enum(['available', 'borrowed', 'repair']);

const EquipmentFields = {
  name: z.string().trim().min(1).max(120),
  category: EquipmentCategorySchema,
  status: EquipmentStatusSchema,
  pricePerDay: z.number().int().min(0).max(5000),
  year: z.number().int().min(2550).max(2569),
};

const validateRepairPrice = (data: { status?: string; pricePerDay?: number }) =>
  data.status !== 'repair' || data.pricePerDay === undefined || data.pricePerDay === 0;

export const CreateEquipmentSchema = z.object(EquipmentFields).strict().refine(
  ({ status, pricePerDay }) => status !== 'repair' || pricePerDay === 0,
  { path: ['pricePerDay'], message: 'อุปกรณ์สถานะ repair ต้องมี pricePerDay เป็น 0' },
);

export const UpdateEquipmentSchema = z.object(EquipmentFields).partial().strict()
  .refine((data) => Object.keys(data).length > 0,
    { message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล' })
  .refine(validateRepairPrice,
    { path: ['pricePerDay'], message: 'อุปกรณ์สถานะ repair ต้องมี pricePerDay เป็น 0' });

export const QueryEquipmentsSchema = z.object({
  category: EquipmentCategorySchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
}).strict();

export const SearchEquipmentsSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateEquipmentInput = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentInput = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsInput = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsInput = z.infer<typeof SearchEquipmentsSchema>;
