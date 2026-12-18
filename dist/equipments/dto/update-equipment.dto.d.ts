import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';
export declare class UpdateEquipmentDto {
    name?: string;
    category?: EquipmentType;
    status?: EquipmentStatus;
    pricePerDay?: number;
    year?: number;
}
