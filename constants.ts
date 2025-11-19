import { Grade, Product, ProductCategory, MarketTrend } from "./types";

export const APP_NAME = "QuickSteel";
export const CURRENCY_SYMBOL = "₹";

export const CATEGORIES = [
  { id: ProductCategory.SHEET, name: 'Sheets', icon: '📄' },
  { id: ProductCategory.ROD, name: 'Rods', icon: '🥢' },
  { id: ProductCategory.PIPE, name: 'Pipes', icon: '⭕' },
  { id: ProductCategory.TMT, name: 'TMT Bars', icon: '🏗️' },
  { id: ProductCategory.BEAM, name: 'Beams', icon: 'H' },
  { id: ProductCategory.SCRAP, name: 'Scrap', icon: '♻️' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'MS Sheet 2mm',
    category: ProductCategory.SHEET,
    grade: Grade.MS,
    dimensions: '2mm x 1250mm x 2500mm',
    pricePerUnit: 65,
    unit: 'kg',
    stock: 5000,
    traderId: 't1',
    traderName: 'Steel City Traders',
    location: 'Peenya Ind. Area',
    distance: 2.5,
    isVerified: true,
    imageUrl: 'https://picsum.photos/200/200?random=1',
    deliveryTimeHours: 4
  },
  {
    id: '2',
    name: 'SS 304 Rod 20mm',
    category: ProductCategory.ROD,
    grade: Grade.SS304,
    dimensions: '20mm dia x 6m',
    pricePerUnit: 240,
    unit: 'kg',
    stock: 1200,
    traderId: 't2',
    traderName: 'QuickSteel Warehouse A',
    location: 'Whitefield',
    distance: 12,
    isVerified: true,
    imageUrl: 'https://picsum.photos/200/200?random=2',
    deliveryTimeHours: 24
  },
  {
    id: '3',
    name: 'GI Pipe 1 Inch',
    category: ProductCategory.PIPE,
    grade: Grade.GI,
    dimensions: '1 inch NB Class B',
    pricePerUnit: 85,
    unit: 'kg',
    stock: 8000,
    traderId: 't1',
    traderName: 'Steel City Traders',
    location: 'Peenya Ind. Area',
    distance: 2.5,
    isVerified: false,
    imageUrl: 'https://picsum.photos/200/200?random=3',
    deliveryTimeHours: 2
  },
  {
    id: '4',
    name: 'HR Sheet 5mm',
    category: ProductCategory.SHEET,
    grade: Grade.HR,
    dimensions: '5mm x 1500mm x 3000mm',
    pricePerUnit: 58,
    unit: 'kg',
    stock: 25000,
    traderId: 't3',
    traderName: 'Global Metals',
    location: 'Jigani',
    distance: 25,
    isVerified: true,
    imageUrl: 'https://picsum.photos/200/200?random=4',
    deliveryTimeHours: 48
  }
];

export const MOCK_TRENDS: MarketTrend[] = [
  { grade: Grade.MS, price: 58000, change: 1.2, trend: 'up' }, // Price per ton
  { grade: Grade.SS304, price: 225000, change: -0.5, trend: 'down' },
  { grade: Grade.TMT, price: 52000, change: 0.0, trend: 'stable' },
];