import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';
export declare class CreateEquipmentDto {
    name: string;
    category: EquipmentType;
    status: EquipmentStatus;
    pricePerDay: number;
    year: number;
}
