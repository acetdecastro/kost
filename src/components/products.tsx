/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Package2,
  Plus,
  Search,
  ArrowRight,
  Calendar,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { loadAppData } from "@/lib/storage";
import { formatCurrency } from "@/lib/calculations";
import { type Product, SUBSCRIPTION_LIMITS } from "@/types";
import { cn } from "@/lib/utils";
import { dummyProducts, generateId, getRandomDate } from "@/lib/products";

export function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [subscription, setSubscription] = useState<
    "free" | "pro" | "enterprise"
  >("free");

  useEffect(() => {
    const data = loadAppData();
    setProducts(data.products);
    setSubscription(data.settings.subscription);
  }, []);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const limits = SUBSCRIPTION_LIMITS[subscription];
  const canAddProduct =
    limits.maxProducts === -1 || products.length < limits.maxProducts;

  return (
    <div className="bg-background min-h-screen pt-4 pb-20 md:pt-20 md:pb-6">
      <div className="container mx-auto space-y-6 px-1">
        {/* Header */}
        <Header
          products={products}
          subscription={subscription}
          canAddProduct={canAddProduct}
          limits={limits}
        />

        {/* Search */}
        <div className="relative">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Products Grid / Empty State */}
        <ProductsGrid
          products={filteredProducts}
          allProducts={products}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          canAddProduct={canAddProduct}
        />

        {/* Usage info */}
        {/* {subscription === "free" && (
          <UsageInfo products={products} limits={limits} />
        )} */}
      </div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Header({ products, subscription, canAddProduct, limits }: any) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="mb-2 text-3xl font-bold">Products</h1>
        <p className="text-muted-foreground">
          Manage your product pricing and profitability
        </p>
      </div>

      {canAddProduct ? (
        <Button asChild className="bg-primary">
          <Link href="/products/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Link>
        </Button>
      ) : (
        <div className="text-right">
          <p className="text-muted-foreground mb-1 text-sm">
            Product limit reached ({products.length}/{limits.maxProducts})
          </p>
          <Button variant="outline" size="sm" asChild>
            <Link href="/settings">Upgrade Plan</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

function ProductsGrid({
  products,
  allProducts,
  searchQuery,
  setSearchQuery,
  canAddProduct,
}: any) {
  if (products.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16">
          <Package2 className="text-muted-foreground mb-4 h-16 w-16" />
          {searchQuery ? (
            <>
              <h3 className="mb-2 text-lg font-semibold">No products found</h3>
              <p className="text-muted-foreground mb-4 text-center">
                Try adjusting your search query
              </p>
              <Button variant="outline" onClick={() => setSearchQuery("")}>
                Clear Search
              </Button>
            </>
          ) : (
            <>
              <h3 className="mb-2 text-lg font-semibold">No products yet</h3>
              <p className="text-muted-foreground mb-4 text-center">
                Create your first product to start calculating costs and profits
              </p>
              {canAddProduct && (
                <Button asChild className="bg-primary">
                  <Link href="/products/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Your First Product
                  </Link>
                </Button>
              )}
            </>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const stats = getProductStats(product);
  const isPositive = stats.profit > 0;

  return (
    <Card className="group cursor-pointer transition-all duration-200 hover:shadow-lg">
      <Link href={`/products/${product.id}`} className="block">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="min-w-0 flex-1">
              <CardTitle className="mb-1 truncate">{product.name}</CardTitle>
              {product.description && (
                <p className="text-muted-foreground line-clamp-2 text-sm">
                  {product.description}
                </p>
              )}
            </div>
            <ArrowRight className="text-muted-foreground group-hover:text-primary ml-2 h-4 w-4 flex-shrink-0 transition-colors" />
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-muted-foreground text-xs">Monthly Profit</p>
              <p
                className={cn(
                  "font-mono text-lg font-bold",
                  isPositive ? "text-profit-positive" : "text-profit-negative",
                )}
              >
                {formatCurrency(stats.profit)}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Profit Margin</p>
              <p
                className={cn(
                  "flex items-center gap-1 font-mono text-lg font-bold",
                  isPositive ? "text-profit-positive" : "text-profit-negative",
                )}
              >
                {stats.margin.toFixed(1)}%
                {isPositive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
              </p>
            </div>
          </div>

          {/* Meta info */}
          <div className="border-border flex items-center justify-between border-t pt-2">
            <Badge variant="secondary" className="text-xs">
              {stats.versions} version{stats.versions !== 1 ? "s" : ""}
            </Badge>
            <div className="text-muted-foreground flex items-center text-xs">
              <Calendar className="mr-1 h-3 w-3" />
              {new Date(product.updatedAt).toLocaleDateString()}
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}

function UsageInfo({ products, limits }: any) {
  return (
    <Card className="bg-muted/30">
      <CardContent className="py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">
              Products: {products.length} / {limits.maxProducts}
            </p>
            <p className="text-muted-foreground text-xs">
              Upgrade to Pro for unlimited products and advanced features
            </p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/settings">Upgrade</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* ---------------- HELPERS ---------------- */

function getProductStats(product: Product) {
  const versions = product.versions.length;
  const latestVersion = product.versions[product.versions.length - 1];

  if (!latestVersion) {
    return { versions, profit: 0, margin: 0 };
  }

  const profit =
    latestVersion.profitPerUnit * latestVersion.expectedMonthlyVolume;
  const revenue =
    latestVersion.sellingPrice * latestVersion.expectedMonthlyVolume;
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0;

  return { versions, profit, margin };
}
