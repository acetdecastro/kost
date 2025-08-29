export interface RawMaterial {
  id: string;
  supplier: string;
  packagePrice: number;
  quantityPerPack: number;
  unit: string;
  unitCost: number;
}

export interface Overhead {
  id: string;
  name: string;
  monthlyCost: number;
}

export interface Packaging {
  id: string;
  costPerUnit: number;
}

export interface Version {
  id: string;
  name: string;
  rawMaterials: RawMaterial[];
  packaging: Packaging;
  overheads: Overhead[];
  targetMargin: number;
  sellingPrice: number;
  vatEnabled: boolean;
  discountEnabled: boolean;
  profitPerUnit: number;
  expectedMonthlyVolume: number;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  versions: Version[];
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  subscription: "free" | "pro" | "enterprise";
  currency: string;
  vatRate: number;
  seniorDiscountRate: number;
  onboardingCompleted: boolean;
}

export interface AppData {
  products: Product[];
  settings: AppSettings;
  version: string;
}

export interface KPIData {
  totalRevenue: number;
  totalCosts: number;
  netProfit: number;
  profitMargin: number;
  monthlyGrowth: number;
}

// Freemium limits
export const SUBSCRIPTION_LIMITS = {
  free: {
    maxProducts: 3,
    maxVersionsPerProduct: 2,
    maxMaterialsPerVersion: 10,
    maxOverheads: 5,
  },
  pro: {
    maxProducts: 50,
    maxVersionsPerProduct: 10,
    maxMaterialsPerVersion: 100,
    maxOverheads: 25,
  },
  enterprise: {
    maxProducts: -1, // unlimited
    maxVersionsPerProduct: -1,
    maxMaterialsPerVersion: -1,
    maxOverheads: -1,
  },
} as const;
