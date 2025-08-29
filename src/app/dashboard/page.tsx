"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  Package2,
  Plus,
  ArrowRight,
  Coins,
  PhilippinePeso,
  HandCoins,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

import {
  type KPIData,
  type Product,
  SUBSCRIPTION_LIMITS,
  type AppSettings,
} from "@/types";
import {
  calculateKPIs,
  formatCurrency,
  formatPercentage,
} from "@/lib/calculations";

// Dummy data ----------------
const dummyProducts: Product[] = [
  {
    id: "p1",
    name: "Organic Soap",
    description: "Handmade natural soap",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    versions: [
      {
        id: "v1",
        name: "100g Bar",
        rawMaterials: [
          {
            id: "rm1",
            supplier: "Supplier A",
            packagePrice: 100,
            quantityPerPack: 50,
            unit: "g",
            unitCost: 2,
          },
        ],
        packaging: { id: "pk1", costPerUnit: 1 },
        overheads: [{ id: "o1", name: "Rent", monthlyCost: 1000 }],
        targetMargin: 25,
        sellingPrice: 10,
        vatEnabled: true,
        discountEnabled: false,
        profitPerUnit: 4,
        expectedMonthlyVolume: 500,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ],
  },
  {
    id: "p2",
    name: "Organic Lotion",
    description: "Moisturizing lotion",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    versions: [],
  },
];

const dummySettings: AppSettings = {
  subscription: "free",
  currency: "₱",
  vatRate: 0.12,
  seniorDiscountRate: 0.2,
  onboardingCompleted: true,
};
// ----------------------------------

export default function Page() {
  const [kpis, setKpis] = useState<KPIData>({
    totalRevenue: 0,
    totalCosts: 0,
    netProfit: 0,
    profitMargin: 0,
    monthlyGrowth: 0,
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [subscription, setSubscription] = useState<
    "free" | "pro" | "enterprise"
  >("free");

  useEffect(() => {
    // simulate loading from local storage / db
    setProducts(dummyProducts);
    setSubscription(dummySettings.subscription);
    setKpis(calculateKPIs(dummyProducts));
  }, []);

  const limits = SUBSCRIPTION_LIMITS[subscription];
  const usagePercentage =
    (products.length / (limits.maxProducts === -1 ? 100 : limits.maxProducts)) *
    100;

  const kpiCards = [
    {
      title: "Monthly Revenue",
      value: formatCurrency(kpis.totalRevenue, dummySettings.currency),
      // value: kpis.totalRevenue,
      change: kpis.monthlyGrowth,
      icon: PhilippinePeso,
      gradient: "bg-background",
    },
    {
      title: "Operating Costs",
      value: formatCurrency(kpis.totalCosts, dummySettings.currency),
      change: -2.4,
      icon: TrendingDown,
      gradient: "bg-background",
    },
    {
      title: "Net Profit",
      value: formatCurrency(kpis.netProfit, dummySettings.currency),
      change: kpis.netProfit > 0 ? 8.2 : -5.1,
      icon: kpis.netProfit > 0 ? TrendingUp : TrendingDown,
      gradient: kpis.netProfit > 0 ? "bg-background" : "bg-destructive",
    },
  ];

  return (
    <div className="bg-background min-h-screen pt-4 pb-20 md:pt-20 md:pb-6">
      <div className="container mx-auto space-y-6 px-1">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">
              Track your business performance and profitability
            </p>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {kpiCards.map((kpi, index) => {
            const Icon = kpi.icon;
            const isPositive = kpi.change > 0;

            return (
              <Card key={index} className="relative overflow-hidden">
                <div
                  className={cn("absolute inset-0 opacity-5", kpi.gradient)}
                />
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {kpi.title}
                  </CardTitle>
                  <Icon className="text-muted-foreground h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="font-number mb-1 flex items-center gap-1 text-2xl font-bold break-words">
                    <PhilippinePeso className="size-5" />
                    {kpi.value}
                  </div>
                  <div className="flex items-center text-xs">
                    {kpi.change !== 0 && (
                      <>
                        {isPositive ? (
                          <TrendingUp className="text-profit-positive mr-1 h-3 w-3" />
                        ) : (
                          <TrendingDown className="text-profit-negative mr-1 h-3 w-3" />
                        )}
                        <span
                          className={
                            isPositive
                              ? "text-profit-positive"
                              : "text-profit-negative"
                          }
                        >
                          {isPositive ? "+" : ""}
                          {kpi.change.toFixed(1)}%
                        </span>
                        <span className="text-muted-foreground ml-1">
                          from last month
                        </span>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Profit Margin Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Profit Margin Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Current Margin</span>
                <span className="font-mono text-2xl font-bold">
                  {formatPercentage(kpis.profitMargin)}
                </span>
              </div>
              <Progress
                value={Math.min(kpis.profitMargin, 100)}
                className="h-2"
              />
              <div className="text-muted-foreground flex justify-between text-xs">
                <span>0%</span>
                <span>Target: 25%</span>
                <span>100%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Recent Products */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Products</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/products" className="flex items-center gap-1">
                  View All <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {products.length === 0 ? (
                <div className="py-8 text-center">
                  <Package2 className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
                  <p className="text-muted-foreground mb-4">No products yet</p>
                  <Button asChild>
                    <Link href="/products/new">
                      <Plus className="mr-2 h-4 w-4" />
                      Create Your First Product
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {products.slice(0, 3).map((product) => (
                    <div
                      key={product.id}
                      className="border-border hover:bg-muted/50 flex items-center justify-between rounded-lg border p-3 transition-colors"
                    >
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-muted-foreground text-sm">
                          {product.versions.length} version
                          {product.versions.length !== 1 ? "s" : ""}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/products/${product.id}`}>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Usage & Limits */}
          <Card>
            <CardHeader>
              <CardTitle>Usage & Limits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium">Products</span>
                    <span className="text-muted-foreground text-sm">
                      {products.length} /{" "}
                      {limits.maxProducts === -1 ? "∞" : limits.maxProducts}
                    </span>
                  </div>
                  <Progress
                    value={Math.min(usagePercentage, 100)}
                    className="h-2"
                  />
                </div>

                <div className="text-muted-foreground flex items-center justify-between text-xs">
                  <span>Current: {subscription}</span>
                  {subscription === "free" && (
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/settings">Upgrade</Link>
                    </Button>
                  )}
                </div>

                {subscription === "free" && usagePercentage > 80 && (
                  <div className="bg-accent/50 rounded-lg p-3">
                    <p className="text-accent-foreground text-xs">
                      {"You're"} approaching your product limit. Consider
                      upgrading for unlimited products.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
