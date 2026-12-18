import { MenusService } from './menus.service.js';
import { type CreateMenuInput, type QueryMenusInput, type SearchMenusInput, type UpdateMenuInput } from './schemas/menus.schema.js';
export declare class MenusController {
    private readonly service;
    constructor(service: MenusService);
    findAll(query: QueryMenusInput): {
        data: import("./menus.data.js").Menu[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchMenusInput): {
        data: import("./menus.data.js").Menu[];
    };
    findOne(id: number): import("./menus.data.js").Menu;
    create(body: CreateMenuInput): import("./menus.data.js").Menu;
    update(id: number, body: UpdateMenuInput): import("./menus.data.js").Menu;
    remove(id: number): void;
}
