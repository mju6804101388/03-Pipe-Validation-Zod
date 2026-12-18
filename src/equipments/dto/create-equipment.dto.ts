import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

export class CreateEquipmentDto {
  name!: string;
  category!: EquipmentType;
  status!: EquipmentStatus;
  pricePerDay!: number;
  year!: number;
}
