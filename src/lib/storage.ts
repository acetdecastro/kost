import { type AppData, type AppSettings, type Product } from "@/types";

const STORAGE_KEY = "kost-app-data";
const STORAGE_VERSION = "1.0.0";

const defaultSettings: AppSettings = {
  subscription: "free",
  currency: "₱",
  vatRate: 0.12, // 12% VAT
  seniorDiscountRate: 0.2, // 20% senior discount
  onboardingCompleted: false,
};

const defaultAppData: AppData = {
  products: [],
  settings: defaultSettings,
  version: STORAGE_VERSION,
};

export const loadAppData = (): AppData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return defaultAppData;
    }

    const parsed = JSON.parse(stored) as AppData;

    // Version migration logic can be added here
    if (parsed.version !== STORAGE_VERSION) {
      console.log("Migrating app data version...");
      // Perform any necessary migrations
      parsed.version = STORAGE_VERSION;
    }

    // Ensure all required fields exist
    return {
      ...defaultAppData,
      ...parsed,
      settings: {
        ...defaultSettings,
        ...parsed.settings,
      },
    };
  } catch (error) {
    console.error("Error loading app data:", error);
    return defaultAppData;
  }
};

export const saveAppData = (data: AppData): void => {
  try {
    const toSave = {
      ...data,
      version: STORAGE_VERSION,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch (error) {
    console.error("Error saving app data:", error);
  }
};

export const saveProduct = (product: Product): void => {
  const data = loadAppData();
  const existingIndex = data.products.findIndex((p) => p.id === product.id);

  if (existingIndex >= 0) {
    data.products[existingIndex] = product;
  } else {
    data.products.push(product);
  }

  saveAppData(data);
};

export const deleteProduct = (productId: string): void => {
  const data = loadAppData();
  data.products = data.products.filter((p) => p.id !== productId);
  saveAppData(data);
};

export const saveSettings = (settings: AppSettings): void => {
  const data = loadAppData();
  data.settings = settings;
  saveAppData(data);
};

export const resetAppData = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

export const exportAppData = (): string => {
  const data = loadAppData();
  return JSON.stringify(data, null, 2);
};

export const importAppData = (jsonData: string): boolean => {
  try {
    const parsed = JSON.parse(jsonData) as AppData;

    // Basic validation
    if (!Array.isArray(parsed.products) || !parsed.settings) {
      throw new Error("Invalid data format");
    }

    saveAppData(parsed);
    return true;
  } catch (error) {
    console.error("Error importing app data:", error);
    return false;
  }
};
