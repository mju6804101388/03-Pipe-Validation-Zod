import { z } from 'zod';

export const BookingRoomSchema = z.enum(['R301', 'R302', 'R401', 'R402']);
const ActualDateSchema = z.string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD')
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
  }, 'date ต้องเป็นวันที่จริง');

const BookingFields = {
  room: BookingRoomSchema,
  bookedBy: z.string().trim().min(1).max(80),
  date: ActualDateSchema,
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
};
const validateHours = (data: { startHour?: number; hours?: number }) =>
  data.startHour === undefined || data.hours === undefined || data.startHour + data.hours <= 20;

export const CreateBookingSchema = z.object(BookingFields).strict().refine(validateHours,
  { path: ['hours'], message: 'เวลาเริ่มต้นรวมจำนวนชั่วโมงต้องไม่เกิน 20:00 น.' });

export const UpdateBookingSchema = z.object(BookingFields).partial().strict()
  .refine((data) => Object.keys(data).length > 0,
    { message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล' })
  .refine(validateHours,
    { path: ['hours'], message: 'เวลาเริ่มต้นรวมจำนวนชั่วโมงต้องไม่เกิน 20:00 น.' });

export const QueryBookingsSchema = z.object({
  room: BookingRoomSchema.optional(),
  date: ActualDateSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
}).strict();

export const SearchBookingsSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingInput = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingInput = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsInput = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsInput = z.infer<typeof SearchBookingsSchema>;
