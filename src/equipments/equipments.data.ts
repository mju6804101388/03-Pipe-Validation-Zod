export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  category: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'กล้องดิจิทัล Canon',
    category: 'camera',
    status: 'available',
    pricePerDay: 300,
    year: 2565,
  },
  {
    id: 2,
    name: 'กล้องถ่ายภาพ Sony',
    category: 'camera',
    status: 'borrowed',
    pricePerDay: 350,
    year: 2566,
  },
  {
    id: 3,
    name: 'โน้ตบุ๊ก Lenovo ThinkPad',
    category: 'laptop',
    status: 'available',
    pricePerDay: 250,
    year: 2564,
  },
  {
    id: 4,
    name: 'โน้ตบุ๊ก Dell Latitude',
    category: 'laptop',
    status: 'repair',
    pricePerDay: 0,
    year: 2563,
  },
  {
    id: 5,
    name: 'เซนเซอร์วัดอุณหภูมิ',
    category: 'sensor',
    status: 'available',
    pricePerDay: 80,
    year: 2567,
  },
  {
    id: 6,
    name: 'เซนเซอร์วัดความชื้น',
    category: 'sensor',
    status: 'borrowed',
    pricePerDay: 90,
    year: 2566,
  },
  {
    id: 7,
    name: 'โปรเจกเตอร์ Epson',
    category: 'projector',
    status: 'available',
    pricePerDay: 400,
    year: 2562,
  },
  {
    id: 8,
    name: 'โปรเจกเตอร์ BenQ',
    category: 'projector',
    status: 'borrowed',
    pricePerDay: 380,
    year: 2565,
  },
  {
    id: 9,
    name: 'กล้องเว็บแคม Logitech',
    category: 'camera',
    status: 'repair',
    pricePerDay: 0,
    year: 2561,
  },
  {
    id: 10,
    name: 'โน้ตบุ๊ก ASUS VivoBook',
    category: 'laptop',
    status: 'available',
    pricePerDay: 220,
    year: 2567,
  },
];
