export enum UserRole {
  BUYER = 'BUYER',
  TRADER = 'TRADER',
  DELIVERY = 'DELIVERY'
}

export enum ProductCategory {
  SHEET = 'Sheet',
  ROD = 'Rod',
  PIPE = 'Pipe',
  TMT = 'TMT Bar',
  SCRAP = 'Scrap',
  BEAM = 'Beam'
}

export enum Grade {
  MS = 'Mild Steel',
  SS304 = 'SS 304',
  SS316 = 'SS 316',
  GI = 'Galvanized Iron',
  HR = 'Hot Rolled',
  CR = 'Cold Rolled',
  TMT = 'TMT'
}

export enum VerificationStatus {
  UNVERIFIED = 'Unverified',
  PENDING = 'Pending',
  VERIFIED = 'Verified'
}

export interface UserProfile {
  id: string;
  mobile: string;
  role: UserRole;
  businessName: string;
  gstNumber?: string;
  panNumber?: string;
  address?: string;
  verificationStatus: VerificationStatus;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  grade: Grade;
  dimensions: string; // e.g., "2mm x 4ft x 8ft"
  pricePerUnit: number; // in INR
  unit: 'kg' | 'ton' | 'pc' | 'bundle';
  stock: number;
  traderId: string;
  traderName: string;
  location: string;
  distance: number; // km (simulated)
  isVerified: boolean; // MTC available
  imageUrl: string;
  deliveryTimeHours: number;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  status: 'Pending' | 'Accepted' | 'Processing' | 'Out for Delivery' | 'Delivered';
  date: string;
  type: 'Standard' | 'Custom';
}

export interface CustomRequest {
  id: string;
  description: string;
  dimensions: string;
  grade: Grade;
  status: 'Open' | 'Quoted' | 'Closed';
}

export interface MarketTrend {
  grade: Grade;
  price: number;
  change: number; // percentage
  trend: 'up' | 'down' | 'stable';
}