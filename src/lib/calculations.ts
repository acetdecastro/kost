import { evaluate } from "mathjs";
import { type RawMaterial, type Overhead, type Product } from "@/types";

export const calculateUnitCost = (
  packagePrice: number,
  quantityPerPack: number,
): number => {
  if (quantityPerPack === 0) return 0;
  return evaluate(`${packagePrice} / ${quantityPerPack}`) as number;
};

export const calculateTotalMaterialCost = (
  materials: RawMaterial[],
): number => {
  return evaluate(
    materials.length > 0 ? materials.map((m) => m.unitCost).join(" + ") : "0",
  ) as number;
};

export const calculateOverheadPerUnit = (
  overheads: Overhead[],
  expectedMonthlyVolume: number,
): number => {
  if (expectedMonthlyVolume === 0) return 0;

  const totalMonthlyOverheads = evaluate(
    overheads.length > 0
      ? overheads.map((o) => o.monthlyCost).join(" + ")
      : "0",
  ) as number;

  return evaluate(
    `${totalMonthlyOverheads} / ${expectedMonthlyVolume}`,
  ) as number;
};

export const calculateBaseUnitCost = (
  materials: RawMaterial[],
  packagingCost: number,
  overheads: Overhead[],
  expectedMonthlyVolume: number,
): number => {
  const materialCost = calculateTotalMaterialCost(materials);
  const overheadCost = calculateOverheadPerUnit(
    overheads,
    expectedMonthlyVolume,
  );

  return evaluate(
    `${materialCost} + ${packagingCost} + ${overheadCost}`,
  ) as number;
};

export const calculateSellingPrice = (
  baseUnitCost: number,
  targetMargin: number,
): number => {
  if (targetMargin >= 100) return baseUnitCost; // Prevent division by zero/negative

  const marginMultiplier = evaluate(`100 / (100 - ${targetMargin})`) as number;
  return evaluate(`${baseUnitCost} * ${marginMultiplier}`) as number;
};

export const calculateFinalPrice = (
  sellingPrice: number,
  vatEnabled: boolean,
  vatRate: number,
  discountEnabled: boolean,
  discountRate: number,
): number => {
  let finalPrice = sellingPrice;

  // Apply VAT
  if (vatEnabled) {
    finalPrice = evaluate(`${finalPrice} * (1 + ${vatRate})`) as number;
  }

  // Apply discount
  if (discountEnabled) {
    finalPrice = evaluate(`${finalPrice} * (1 - ${discountRate})`) as number;
  }

  return finalPrice;
};

export const calculateProfitPerUnit = (
  finalPrice: number,
  baseUnitCost: number,
): number => {
  return evaluate(`${finalPrice} - ${baseUnitCost}`) as number;
};

export const calculateProfitMargin = (
  profitPerUnit: number,
  finalPrice: number,
): number => {
  if (finalPrice === 0) return 0;
  return evaluate(`(${profitPerUnit} / ${finalPrice}) * 100`) as number;
};

export const calculateRequiredUnits = (
  targetMonthlyProfit: number,
  profitPerUnit: number,
): number => {
  if (profitPerUnit <= 0) return 0;
  return evaluate(`${targetMonthlyProfit} / ${profitPerUnit}`) as number;
};

export const calculateMonthlyRevenue = (
  sellingPrice: number,
  unitsSold: number,
): number => {
  return evaluate(`${sellingPrice} * ${unitsSold}`) as number;
};

export const calculateMonthlyProfit = (
  profitPerUnit: number,
  unitsSold: number,
): number => {
  return evaluate(`${profitPerUnit} * ${unitsSold}`) as number;
};

export const calculateKPIs = (products: Product[]) => {
  let totalRevenue = 0;
  let totalCosts = 0;
  let totalProfit = 0;

  products.forEach((product) => {
    product.versions.forEach((version) => {
      const baseUnitCost = calculateBaseUnitCost(
        version.rawMaterials,
        version.packaging.costPerUnit,
        version.overheads,
        version.expectedMonthlyVolume,
      );

      const monthlyRevenue = calculateMonthlyRevenue(
        version.sellingPrice,
        version.expectedMonthlyVolume,
      );

      const monthlyProfit = calculateMonthlyProfit(
        version.profitPerUnit,
        version.expectedMonthlyVolume,
      );

      const monthlyCosts = evaluate(
        `${monthlyRevenue} - ${monthlyProfit}`,
      ) as number;

      totalRevenue = evaluate(`${totalRevenue} + ${monthlyRevenue}`) as number;
      totalCosts = evaluate(`${totalCosts} + ${monthlyCosts}`) as number;
      totalProfit = evaluate(`${totalProfit} + ${monthlyProfit}`) as number;
    });
  });

  const profitMargin =
    totalRevenue > 0
      ? (evaluate(`(${totalProfit} / ${totalRevenue}) * 100`) as number)
      : 0;

  return {
    totalRevenue,
    totalCosts,
    netProfit: totalProfit,
    profitMargin,
    monthlyGrowth: 0, // TODO: Calculate based on historical data
  };
};

// Utility to format currency
export const formatCurrency = (amount: number, currency = "₱"): string => {
  return `${new Intl.NumberFormat("en-US", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
};

// Utility to format percentage
export const formatPercentage = (percent: number): string => {
  return `${percent.toFixed(1)}%`;
};
