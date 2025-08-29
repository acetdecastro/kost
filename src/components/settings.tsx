"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Settings as SettingsIcon,
  Download,
  Upload,
  Trash2,
  Crown,
  Check,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";
import {
  loadAppData,
  saveSettings,
  resetAppData,
  exportAppData,
  importAppData,
} from "@/lib/storage";
import { type AppSettings, SUBSCRIPTION_LIMITS } from "@/types";
import { cn } from "@/lib/utils";
import { ThemeSwitcher } from "./theme-switcher";

export default function Settings() {
  const [settings, setSettings] = useState<AppSettings>({
    subscription: "free",
    currency: "₱", // Default to Philippine Peso
    vatRate: 0.12,
    seniorDiscountRate: 0.2,
    onboardingCompleted: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const data = loadAppData();
    setSettings(data.settings);
  }, []);

  const handleSaveSettings = async () => {
    setIsLoading(true);
    try {
      saveSettings(settings);
      toast.success("Settings saved");
    } catch (error) {
      console.log("Error saving settings: ", error);
      toast.error("Failed to save settings. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportData = () => {
    try {
      const data = exportAppData();
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `kost-backup-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);

      toast.success("Your data has been exported successfully.");
    } catch (error) {
      toast.error("Failed to export data. Please try again.");
    }
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const success = importAppData(content);

        if (success) {
          toast.success(
            "Your data has been imported successfully. Please refresh the page.",
          );
          setTimeout(() => window.location.reload(), 1500);
        } else {
          throw new Error("Invalid file format");
        }
      } catch (error) {
        console.log("Import failed: ", error);
        toast.error("Import failed. Please check the file format.");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const handleResetData = () => {
    if (
      window.confirm(
        "Are you sure you want to reset all data? This action cannot be undone.",
      )
    ) {
      resetAppData();
      toast.success(
        "Data reset. All data has been cleared. Please refresh the page.",
      );
      setTimeout(() => window.location.reload(), 1500);
    }
  };

  const subscriptionPlans = [
    {
      name: "Free",
      value: "free" as const,
      price: "₱0",
      features: [
        "3 products maximum",
        "2 versions per product",
        "Basic calculations",
        "Local data storage",
      ],
      limits: SUBSCRIPTION_LIMITS.free,
    },
    {
      name: "Pro",
      value: "pro" as const,
      price: "₱499/month", // Adjusted for local pricing
      features: [
        "50 products maximum",
        "10 versions per product",
        "Advanced analytics",
        "Data export/import",
        "Email support",
      ],
      limits: SUBSCRIPTION_LIMITS.pro,
      popular: true,
    },
    {
      name: "Enterprise",
      value: "enterprise" as const,
      price: "Custom",
      features: [
        "Unlimited products",
        "Unlimited versions",
        "Custom integrations",
        "Priority support",
        "Team collaboration",
      ],
      limits: SUBSCRIPTION_LIMITS.enterprise,
    },
  ];

  return (
    <div className="bg-background min-h-screen pt-4 pb-20 md:pt-20 md:pb-6">
      <div className="container mx-auto max-w-4xl space-y-6 px-1">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          {/* <SettingsIcon className="h-8 w-8" /> */}
          <div>
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-muted-foreground">
              Manage your preferences and account settings
            </p>
          </div>
        </div>

        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle>General Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="currency">Currency Symbol</Label>
                <Input
                  id="currency"
                  value={settings.currency}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      currency: e.target.value,
                    }))
                  }
                  placeholder="₱"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vatRate">VAT Rate (%)</Label>
                <Input
                  id="vatRate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={(settings.vatRate * 100).toFixed(2)}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      vatRate: parseFloat(e.target.value) / 100,
                    }))
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="discountRate">Senior Discount Rate (%)</Label>
                <Input
                  id="discountRate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={(settings.seniorDiscountRate * 100).toFixed(2)}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      seniorDiscountRate: parseFloat(e.target.value) / 100,
                    }))
                  }
                />
                <div className="pt-2">
                  <ThemeSwitcher />
                </div>
              </div>
            </div>

            <Button onClick={handleSaveSettings} disabled={isLoading}>
              {isLoading ? "Saving..." : "Save Settings"}
            </Button>
          </CardContent>
        </Card>

        {/* Subscription Plans */}
        {/* <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5" />
              Subscription Plans
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {subscriptionPlans.map((plan) => (
                <div
                  key={plan.value}
                  className={cn(
                    "relative rounded-lg border p-4 transition-all",
                    settings.subscription === plan.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50",
                    plan.popular && "ring-primary/20 ring-2",
                  )}
                >
                  {plan.popular && (
                    <Badge className="bg-primary absolute -top-2 left-1/2 -translate-x-1/2 transform">
                      Popular
                    </Badge>
                  )}

                  <div className="mb-4 text-center">
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    <p className="text-primary font-mono text-2xl font-bold">
                      {plan.price}
                    </p>
                  </div>

                  <ul className="mb-4 space-y-2">
                    {plan.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-sm"
                      >
                        <Check className="text-profit-positive h-4 w-4" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {settings.subscription === plan.value ? (
                    <Button variant="outline" className="w-full" disabled>
                      Current Plan
                    </Button>
                  ) : (
                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => {
                        toast.info(
                          "Upgrade Coming Soon. Subscription upgrades will be available in a future update.",
                        );
                      }}
                    >
                      {plan.value === "free" ? "Downgrade" : "Upgrade"}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card> */}

        {/* Data Management */}
        {/* <Card>
          <CardHeader>
            <CardTitle>Data Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Button
                variant="outline"
                onClick={handleExportData}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Export Data
              </Button>

              <div className="relative">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportData}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
                <Button
                  variant="outline"
                  className="flex w-full items-center gap-2"
                >
                  <Upload className="h-4 w-4" />
                  Import Data
                </Button>
              </div>
            </div>

            <Separator />

            <div className="bg-destructive/10 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-destructive mt-0.5 h-5 w-5" />
                <div className="flex-1">
                  <h4 className="text-destructive mb-1 font-medium">
                    Danger Zone
                  </h4>
                  <p className="text-muted-foreground mb-3 text-sm">
                    This will permanently delete all your products, versions,
                    and settings. This action cannot be undone.
                  </p>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleResetData}
                    className="flex items-center gap-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    Reset All Data
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card> */}
      </div>
    </div>
  );
}
