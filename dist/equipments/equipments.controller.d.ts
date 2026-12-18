import { EquipmentsService } from './equipments.service.js';
import { type CreateEquipmentInput, type QueryEquipmentsInput, type SearchEquipmentsInput, type UpdateEquipmentInput } from './schemas/equipments.schema.js';
export declare class EquipmentsController {
    private readonly service;
    constructor(service: EquipmentsService);
    findAll(query: QueryEquipmentsInput): {
        data: import("./equipments.data.js").Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchEquipmentsInput): {
        data: import("./equipments.data.js").Equipment[];
    };
    findOne(id: number): import("./equipments.data.js").Equipment;
    create(body: CreateEquipmentInput): import("./equipments.data.js").Equipment;
    update(id: number, body: UpdateEquipmentInput): import("./equipments.data.js").Equipment;
    remove(id: number): void;
}
