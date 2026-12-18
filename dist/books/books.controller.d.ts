import { BooksService } from './books.service.js';
import { type CreateBookInput, type QueryBooksInput, type SearchBooksInput, type UpdateBookInput } from './schemas/books.schema.js';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(query: QueryBooksInput): {
        data: import("./books.data.js").Book[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchBooksInput): {
        data: import("./books.data.js").Book[];
    };
    findOne(id: number): import("./books.data.js").Book;
    create(body: CreateBookInput): import("./books.data.js").Book;
    update(id: number, body: UpdateBookInput): import("./books.data.js").Book;
    remove(id: number): void;
}
