import { type Product, type AppData } from "@/types";

// Helper to generate IDs
export const generateId = () => Math.random().toString(36).substr(2, 9);

// Helper to generate dates
export const getRandomDate = (monthsAgo: number) => {
  const date = new Date();
  date.setMonth(date.getMonth() - Math.floor(Math.random() * monthsAgo));
  return date.toISOString();
};

export const dummyProducts: Product[] = [
  {
    id: generateId(),
    name: "Artisan Chocolate Bars",
    description:
      "Premium dark chocolate bars with organic cocoa beans, perfect for retail and gift markets",
    versions: [
      {
        id: generateId(),
        name: "Original Recipe",
        rawMaterials: [
          {
            id: generateId(),
            supplier: "Fair Trade Cocoa Co.",
            packagePrice: 85.5,
            quantityPerPack: 5,
            unit: "kg",
            unitCost: 17.1,
          },
          {
            id: generateId(),
            supplier: "Organic Sugar Ltd",
            packagePrice: 45.0,
            quantityPerPack: 10,
            unit: "kg",
            unitCost: 4.5,
          },
          {
            id: generateId(),
            supplier: "Alpine Milk Supplies",
            packagePrice: 28.75,
            quantityPerPack: 2.5,
            unit: "L",
            unitCost: 11.5,
          },
          {
            id: generateId(),
            supplier: "Vanilla Extract Co.",
            packagePrice: 120.0,
            quantityPerPack: 1,
            unit: "L",
            unitCost: 120.0,
          },
        ],
        packaging: {
          id: generateId(),
          costPerUnit: 2.25,
        },
        overheads: [
          {
            id: generateId(),
            name: "Kitchen Rent",
            monthlyCost: 1200.0,
          },
          {
            id: generateId(),
            name: "Equipment Depreciation",
            monthlyCost: 300.0,
          },
          {
            id: generateId(),
            name: "Utilities",
            monthlyCost: 250.0,
          },
        ],
        targetMargin: 65.0,
        sellingPrice: 12.95,
        vatEnabled: true,
        discountEnabled: true,
        profitPerUnit: 6.85,
        expectedMonthlyVolume: 800,
        createdAt: getRandomDate(6),
        updatedAt: getRandomDate(2),
      },
      {
        id: generateId(),
        name: "Premium Recipe v2",
        rawMaterials: [
          {
            id: generateId(),
            supplier: "Fair Trade Cocoa Co.",
            packagePrice: 95.5,
            quantityPerPack: 5,
            unit: "kg",
            unitCost: 19.1,
          },
          {
            id: generateId(),
            supplier: "Organic Sugar Ltd",
            packagePrice: 45.0,
            quantityPerPack: 10,
            unit: "kg",
            unitCost: 4.5,
          },
          {
            id: generateId(),
            supplier: "Madagascar Vanilla",
            packagePrice: 180.0,
            quantityPerPack: 0.5,
            unit: "L",
            unitCost: 360.0,
          },
        ],
        packaging: {
          id: generateId(),
          costPerUnit: 3.5,
        },
        overheads: [
          {
            id: generateId(),
            name: "Kitchen Rent",
            monthlyCost: 1200.0,
          },
          {
            id: generateId(),
            name: "Equipment Depreciation",
            monthlyCost: 300.0,
          },
          {
            id: generateId(),
            name: "Utilities",
            monthlyCost: 250.0,
          },
          {
            id: generateId(),
            name: "Marketing",
            monthlyCost: 400.0,
          },
        ],
        targetMargin: 70.0,
        sellingPrice: 18.95,
        vatEnabled: true,
        discountEnabled: false,
        profitPerUnit: 9.25,
        expectedMonthlyVolume: 600,
        createdAt: getRandomDate(3),
        updatedAt: getRandomDate(1),
      },
    ],
    createdAt: getRandomDate(6),
    updatedAt: getRandomDate(1),
  },

  {
    id: generateId(),
    name: "Handcrafted Soap Bars",
    description:
      "Natural soap bars made with essential oils and organic ingredients for bath and body care",
    versions: [
      {
        id: generateId(),
        name: "Lavender Collection",
        rawMaterials: [
          {
            id: generateId(),
            supplier: "Oils & Butters Ltd",
            packagePrice: 65.0,
            quantityPerPack: 5,
            unit: "kg",
            unitCost: 13.0,
          },
          {
            id: generateId(),
            supplier: "Lye Solutions Inc",
            packagePrice: 35.0,
            quantityPerPack: 2,
            unit: "kg",
            unitCost: 17.5,
          },
          {
            id: generateId(),
            supplier: "Essential Oils Direct",
            packagePrice: 85.0,
            quantityPerPack: 0.5,
            unit: "L",
            unitCost: 170.0,
          },
          {
            id: generateId(),
            supplier: "Natural Colorants Co.",
            packagePrice: 25.0,
            quantityPerPack: 0.25,
            unit: "kg",
            unitCost: 100.0,
          },
        ],
        packaging: {
          id: generateId(),
          costPerUnit: 1.15,
        },
        overheads: [
          {
            id: generateId(),
            name: "Studio Rent",
            monthlyCost: 800.0,
          },
          {
            id: generateId(),
            name: "Insurance",
            monthlyCost: 150.0,
          },
          {
            id: generateId(),
            name: "Testing & Certification",
            monthlyCost: 200.0,
          },
        ],
        targetMargin: 60.0,
        sellingPrice: 8.5,
        vatEnabled: true,
        discountEnabled: true,
        profitPerUnit: 4.25,
        expectedMonthlyVolume: 1200,
        createdAt: getRandomDate(8),
        updatedAt: getRandomDate(3),
      },
    ],
    createdAt: getRandomDate(8),
    updatedAt: getRandomDate(3),
  },

  {
    id: generateId(),
    name: "Custom Phone Cases",
    description:
      "Personalized phone cases with custom designs and premium materials for various phone models",
    versions: [
      {
        id: generateId(),
        name: "Silicone Base Model",
        rawMaterials: [
          {
            id: generateId(),
            supplier: "TechPlastics Manufacturing",
            packagePrice: 180.0,
            quantityPerPack: 100,
            unit: "pieces",
            unitCost: 1.8,
          },
          {
            id: generateId(),
            supplier: "Digital Print Inks",
            packagePrice: 120.0,
            quantityPerPack: 2,
            unit: "L",
            unitCost: 60.0,
          },
          {
            id: generateId(),
            supplier: "Protective Film Co.",
            packagePrice: 45.0,
            quantityPerPack: 500,
            unit: "sheets",
            unitCost: 0.09,
          },
        ],
        packaging: {
          id: generateId(),
          costPerUnit: 0.75,
        },
        overheads: [
          {
            id: generateId(),
            name: "Workshop Rent",
            monthlyCost: 900.0,
          },
          {
            id: generateId(),
            name: "Printing Equipment Lease",
            monthlyCost: 450.0,
          },
          {
            id: generateId(),
            name: "Website & Platform Fees",
            monthlyCost: 180.0,
          },
          {
            id: generateId(),
            name: "Software Licenses",
            monthlyCost: 120.0,
          },
        ],
        targetMargin: 55.0,
        sellingPrice: 24.99,
        vatEnabled: true,
        discountEnabled: true,
        profitPerUnit: 11.85,
        expectedMonthlyVolume: 450,
        createdAt: getRandomDate(4),
        updatedAt: getRandomDate(1),
      },
    ],
    createdAt: getRandomDate(4),
    updatedAt: getRandomDate(1),
  },

  {
    id: generateId(),
    name: "Organic Coffee Blends",
    description:
      "Specialty coffee blends sourced from sustainable farms, roasted fresh for coffee shops and retail",
    versions: [
      {
        id: generateId(),
        name: "House Blend",
        rawMaterials: [
          {
            id: generateId(),
            supplier: "Ethiopian Coffee Traders",
            packagePrice: 165.0,
            quantityPerPack: 30,
            unit: "kg",
            unitCost: 5.5,
          },
          {
            id: generateId(),
            supplier: "Colombian Bean Co.",
            packagePrice: 140.0,
            quantityPerPack: 25,
            unit: "kg",
            unitCost: 5.6,
          },
          {
            id: generateId(),
            supplier: "Brazilian Direct",
            packagePrice: 120.0,
            quantityPerPack: 30,
            unit: "kg",
            unitCost: 4.0,
          },
        ],
        packaging: {
          id: generateId(),
          costPerUnit: 1.85,
        },
        overheads: [
          {
            id: generateId(),
            name: "Roastery Rent",
            monthlyCost: 2200.0,
          },
          {
            id: generateId(),
            name: "Roasting Equipment",
            monthlyCost: 800.0,
          },
          {
            id: generateId(),
            name: "Quality Testing",
            monthlyCost: 300.0,
          },
          {
            id: generateId(),
            name: "Certifications",
            monthlyCost: 150.0,
          },
        ],
        targetMargin: 45.0,
        sellingPrice: 16.5,
        vatEnabled: false,
        discountEnabled: true,
        profitPerUnit: 5.95,
        expectedMonthlyVolume: 2200,
        createdAt: getRandomDate(12),
        updatedAt: getRandomDate(2),
      },
      {
        id: generateId(),
        name: "Single Origin Premium",
        rawMaterials: [
          {
            id: generateId(),
            supplier: "Jamaica Blue Mountain Co.",
            packagePrice: 380.0,
            quantityPerPack: 15,
            unit: "kg",
            unitCost: 25.33,
          },
        ],
        packaging: {
          id: generateId(),
          costPerUnit: 3.25,
        },
        overheads: [
          {
            id: generateId(),
            name: "Roastery Rent",
            monthlyCost: 2200.0,
          },
          {
            id: generateId(),
            name: "Roasting Equipment",
            monthlyCost: 800.0,
          },
          {
            id: generateId(),
            name: "Quality Testing",
            monthlyCost: 300.0,
          },
          {
            id: generateId(),
            name: "Premium Certifications",
            monthlyCost: 250.0,
          },
        ],
        targetMargin: 60.0,
        sellingPrice: 45.0,
        vatEnabled: false,
        discountEnabled: false,
        profitPerUnit: 18.75,
        expectedMonthlyVolume: 150,
        createdAt: getRandomDate(6),
        updatedAt: getRandomDate(1),
      },
    ],
    createdAt: getRandomDate(12),
    updatedAt: getRandomDate(1),
  },

  {
    id: generateId(),
    name: "Wooden Cutting Boards",
    description:
      "Premium hardwood cutting boards handcrafted for kitchens and food preparation",
    versions: [
      {
        id: generateId(),
        name: "Bamboo Standard",
        rawMaterials: [
          {
            id: generateId(),
            supplier: "Sustainable Bamboo Ltd",
            packagePrice: 85.0,
            quantityPerPack: 20,
            unit: "pieces",
            unitCost: 4.25,
          },
          {
            id: generateId(),
            supplier: "Wood Finish Co.",
            packagePrice: 55.0,
            quantityPerPack: 5,
            unit: "L",
            unitCost: 11.0,
          },
          {
            id: generateId(),
            supplier: "Hardware Direct",
            packagePrice: 35.0,
            quantityPerPack: 50,
            unit: "sets",
            unitCost: 0.7,
          },
        ],
        packaging: {
          id: generateId(),
          costPerUnit: 2.5,
        },
        overheads: [
          {
            id: generateId(),
            name: "Workshop Space",
            monthlyCost: 1100.0,
          },
          {
            id: generateId(),
            name: "Tool Maintenance",
            monthlyCost: 200.0,
          },
          {
            id: generateId(),
            name: "Safety Equipment",
            monthlyCost: 100.0,
          },
        ],
        targetMargin: 50.0,
        sellingPrice: 35.0,
        vatEnabled: true,
        discountEnabled: true,
        profitPerUnit: 15.25,
        expectedMonthlyVolume: 180,
        createdAt: getRandomDate(10),
        updatedAt: getRandomDate(4),
      },
    ],
    createdAt: getRandomDate(10),
    updatedAt: getRandomDate(4),
  },
];

// Complete app data structure
export const dummyAppData: AppData = {
  products: dummyProducts,
  settings: {
    subscription: "free",
    currency: "USD",
    vatRate: 20.0,
    seniorDiscountRate: 10.0,
    onboardingCompleted: true,
  },
  version: "1.0.0",
};

// Usage examples:
console.log(`Created ${dummyProducts.length} dummy products:`);
dummyProducts.forEach((product) => {
  console.log(`- ${product.name}: ${product.versions.length} version(s)`);
});

// Calculate total expected monthly revenue
const totalMonthlyRevenue = dummyProducts.reduce((total, product) => {
  const productRevenue = product.versions.reduce((versionTotal, version) => {
    return versionTotal + version.sellingPrice * version.expectedMonthlyVolume;
  }, 0);
  return total + productRevenue;
}, 0);

console.log(
  `Total expected monthly revenue: $${totalMonthlyRevenue.toLocaleString()}`,
);

// Export individual products for easy testing
export const chocolateBars = dummyProducts[0];
export const soapBars = dummyProducts[1];
export const phoneCases = dummyProducts[2];
export const coffeeBlends = dummyProducts[3];
export const cuttingBoards = dummyProducts[4];
