import { BookingsService } from './bookings.service.js';
import { type CreateBookingInput, type QueryBookingsInput, type SearchBookingsInput, type UpdateBookingInput } from './schemas/bookings.schema.js';
export declare class BookingsController {
    private readonly service;
    constructor(service: BookingsService);
    findAll(query: QueryBookingsInput): {
        data: import("./bookings.data.js").Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchBookingsInput): {
        data: import("./bookings.data.js").Booking[];
    };
    findOne(id: number): import("./bookings.data.js").Booking;
    create(body: CreateBookingInput): import("./bookings.data.js").Booking;
    update(id: number, body: UpdateBookingInput): import("./bookings.data.js").Booking;
    remove(id: number): void;
}
