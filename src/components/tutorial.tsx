"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  HelpCircle,
  Play,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  LayoutDashboard,
  Package2,
  Calculator,
  Target,
  TrendingUp,
  DollarSign,
  BarChart3,
  Settings as SettingsIcon,
  TrendingDown,
  Crown,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TutorialStep {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  content: React.ReactNode;
  route?: string;
  tips: string[];
}

export default function Tutorial() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  const tutorialSteps: TutorialStep[] = [
    {
      id: "dashboard",
      title: "Dashboard Overview",
      description: "Monitor your business performance with key metrics",
      icon: LayoutDashboard,
      route: "/",
      content: (
        <div className="space-y-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <h4 className="mb-2 font-semibold">
              Key Performance Indicators (KPIs)
            </h4>
            <p className="text-muted-foreground text-sm">
              Your dashboard shows three essential metrics: Monthly Revenue,
              Operating Costs, and Net Profit. These update automatically based
              on your product data.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border-border rounded-lg border p-3">
              <div className="mb-2 flex items-center gap-2">
                <TrendingUp className="text-profit-positive h-4 w-4" />
                <span className="text-sm font-medium">Revenue Tracking</span>
              </div>
              <p className="text-muted-foreground text-xs">
                Monitor your total expected monthly revenue across all products
              </p>
            </div>

            <div className="border-border rounded-lg border p-3">
              <div className="mb-2 flex items-center gap-2">
                <BarChart3 className="text-primary h-4 w-4" />
                <span className="text-sm font-medium">Profit Margins</span>
              </div>
              <p className="text-muted-foreground text-xs">
                Track profitability percentages to optimize pricing
              </p>
            </div>
          </div>
        </div>
      ),
      tips: [
        "Check your dashboard daily to monitor performance trends",
        "Profit margins above 25% indicate healthy pricing",
        "Use the growth indicators to spot opportunities",
      ],
    },
    {
      id: "products",
      title: "Product Management",
      description: "Create and organize your products for pricing analysis",
      icon: Package2,
      route: "/products",
      content: (
        <div className="space-y-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <h4 className="mb-2 font-semibold">Product Organization</h4>
            <p className="text-muted-foreground text-sm">
              Each product can have multiple versions for testing different
              pricing strategies. Compare versions to find the most profitable
              approach.
            </p>
          </div>

          <div className="space-y-3">
            <div className="border-border flex items-start gap-3 rounded-lg border p-3">
              <div className="bg-primary/10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full">
                <span className="text-primary text-sm font-bold">1</span>
              </div>
              <div>
                <p className="text-sm font-medium">Create Product</p>
                <p className="text-muted-foreground text-xs">
                  Start with a clear product name and description
                </p>
              </div>
            </div>

            <div className="border-border flex items-start gap-3 rounded-lg border p-3">
              <div className="bg-primary/10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full">
                <span className="text-primary text-sm font-bold">2</span>
              </div>
              <div>
                <p className="text-sm font-medium">Add Versions</p>
                <p className="text-muted-foreground text-xs">
                  Create different pricing scenarios to compare
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
      tips: [
        "Use descriptive names for products and versions",
        "Create multiple versions to test different pricing strategies",
        "Regular updates ensure accurate profitability calculations",
      ],
    },
    {
      id: "materials",
      title: "Raw Materials & Costs",
      description: "Input material costs for accurate pricing calculations",
      icon: Calculator,
      content: (
        <div className="space-y-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <h4 className="mb-2 font-semibold">Material Cost Calculation</h4>
            <p className="text-muted-foreground text-sm">
              Enter supplier information, package prices, and quantities. The
              unit cost is automatically calculated.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="border-border w-full rounded-lg border text-xs">
              <thead className="bg-muted/50">
                <tr>
                  <th className="p-2 text-left">Supplier</th>
                  <th className="p-2 text-left">Package Price</th>
                  <th className="p-2 text-left">Qty per Pack</th>
                  <th className="p-2 text-left">Unit Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-border border-t">
                  <td className="p-2">Flour Co.</td>
                  <td className="p-2 font-mono">R45.00</td>
                  <td className="p-2">5kg</td>
                  <td className="text-primary p-2 font-mono">R9.00/kg</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ),
      tips: [
        "Always include all material costs, even small ones",
        "Update prices regularly when suppliers change rates",
        "Use consistent units (kg, liters, pieces) for accurate calculations",
      ],
    },
    {
      id: "overheads",
      title: "Overheads & Packaging",
      description: "Account for indirect costs and packaging expenses",
      icon: TrendingDown,
      content: (
        <div className="space-y-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <h4 className="mb-2 font-semibold">Overhead Allocation</h4>
            <p className="text-muted-foreground text-sm">
              Monthly overhead costs are divided by expected production volume
              to get per-unit overhead costs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h5 className="text-sm font-medium">Common Overheads</h5>
              <ul className="text-muted-foreground space-y-1 text-xs">
                <li>• Rent & utilities</li>
                <li>• Insurance</li>
                <li>• Equipment depreciation</li>
                <li>• Marketing expenses</li>
                <li>• Administrative costs</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h5 className="text-sm font-medium">Packaging Costs</h5>
              <ul className="text-muted-foreground space-y-1 text-xs">
                <li>• Primary packaging (containers)</li>
                <li>• Labels & branding</li>
                <li>• Secondary packaging (boxes)</li>
                <li>• Protective materials</li>
              </ul>
            </div>
          </div>
        </div>
      ),
      tips: [
        "Include all indirect costs that support production",
        "Review overhead allocations monthly",
        "Factor in seasonal variations in production volume",
      ],
    },
    {
      id: "pricing",
      title: "Pricing & Profitability",
      description: "Set target margins and optimize selling prices",
      icon: Target,
      content: (
        <div className="space-y-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <h4 className="mb-2 font-semibold">Pricing Strategy</h4>
            <p className="text-muted-foreground text-sm">
              Set your target profit margin, enable VAT and discounts as needed.
              The system calculates optimal selling prices automatically.
            </p>
          </div>

          <div className="space-y-3">
            <div className="border-border rounded-lg border p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium">Base Unit Cost</span>
                <span className="font-mono text-sm">R15.50</span>
              </div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium">Target Margin (30%)</span>
                <span className="text-primary font-mono text-sm">+R6.64</span>
              </div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium">VAT (12%)</span>
                <span className="font-mono text-sm">+R2.66</span>
              </div>
              <div className="border-border border-t pt-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold">Final Selling Price</span>
                  <span className="text-profit-positive font-mono text-lg font-bold">
                    R24.80
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      tips: [
        "Target margins of 25-40% are typically healthy for small businesses",
        "Consider market pricing when setting margins",
        "Test different scenarios with version comparisons",
      ],
    },
    {
      id: "analysis",
      title: "Profit Analysis & Goals",
      description: "Analyze profitability and set revenue targets",
      icon: BarChart3,
      content: (
        <div className="space-y-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <h4 className="mb-2 font-semibold">Profit Goal Planning</h4>
            <p className="text-muted-foreground text-sm">
              Set monthly profit targets and calculate how many units you need
              to sell to achieve them.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border-profit-positive/20 bg-profit-positive/5 rounded-lg border p-4">
              <h5 className="text-profit-positive mb-2 text-sm font-semibold">
                Profit Per Unit
              </h5>
              <p className="text-profit-positive font-mono text-2xl font-bold">
                R9.30
              </p>
              <p className="text-muted-foreground mt-1 text-xs">
                After all costs and taxes
              </p>
            </div>

            <div className="border-primary/20 bg-primary/5 rounded-lg border p-4">
              <h5 className="text-primary mb-2 text-sm font-semibold">
                Units Needed
              </h5>
              <p className="text-primary font-number text-2xl font-bold">108</p>
              <p className="text-muted-foreground mt-1 text-xs">
                For R1,000 monthly profit
              </p>
            </div>
          </div>
        </div>
      ),
      tips: [
        "Set realistic monthly profit targets based on market capacity",
        "Monitor actual vs. projected sales regularly",
        "Adjust pricing or costs if targets aren't being met",
      ],
    },
  ];

  const currentTutorialStep = tutorialSteps[currentStep];
  const progressPercentage = ((currentStep + 1) / tutorialSteps.length) * 100;

  const markStepComplete = (stepId: string) => {
    setCompletedSteps((prev) => new Set([...prev, stepId]));
  };

  const nextStep = () => {
    markStepComplete(currentTutorialStep!.id);
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth", // Optional: for a smooth scrolling animation
    });
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="bg-background min-h-screen pt-4 pb-20 md:pt-20 md:pb-6">
      <div className="container mx-auto max-w-4xl space-y-6 px-1">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          {/* <HelpCircle className="h-8 w-8" /> */}
          <div>
            <h1 className="text-3xl font-bold">Tutorial</h1>
            <p className="text-muted-foreground">
              Learn how to use Kost effectively for your business
            </p>
          </div>
        </div>

        {/* Steps Overview */}
        {/* <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tutorialSteps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = completedSteps.has(step.id);
            const isCurrent = index === currentStep;

            return (
              <Card
                key={step.id}
                className={cn(
                  "cursor-pointer transition-all hover:shadow-md",
                  isCurrent && "ring-primary ring-2",
                  isCompleted &&
                    "bg-profit-positive/5 border-profit-positive/20",
                )}
                onClick={() => setCurrentStep(index)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full",
                        isCompleted
                          ? "bg-profit-positive text-white"
                          : isCurrent
                            ? "bg-background text-primary"
                            : "bg-muted",
                      )}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <Icon className="h-5 w-5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground line-clamp-2 text-xs">
                        {step.description}
                      </p>
                      {isCurrent && (
                        <Badge variant="default" className="mt-2 text-xs">
                          Current
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div> */}

        {/* Current Step */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 flex h-12 w-12 items-center justify-center rounded">
                {currentTutorialStep?.icon && (
                  <currentTutorialStep.icon className="text-primary h-6 w-6" />
                )}
              </div>
              <div>
                <CardTitle className="text-xl">
                  {currentTutorialStep!.title}
                </CardTitle>
                <p className="text-muted-foreground">
                  {currentTutorialStep!.description}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {currentTutorialStep!.content}

            {/* Tips */}
            <div className="bg-muted/30 rounded-lg p-4">
              <h4 className="mb-3 flex items-center gap-2 font-semibold">
                <Play className="h-4 w-4" />
                Pro Tips
              </h4>
              <ul className="space-y-2">
                {currentTutorialStep!.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="text-profit-positive mt-0.5 h-4 w-4 flex-shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation */}
            <div className="border-border flex items-center justify-between border-t pt-4">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>

              <div className="flex items-center gap-3">
                {currentTutorialStep!.route && (
                  <Button variant="outline" asChild>
                    <Link href={currentTutorialStep!.route}>Try It Out</Link>
                  </Button>
                )}

                <Button
                  onClick={nextStep}
                  disabled={currentStep === tutorialSteps.length - 1}
                  className="flex items-center gap-2"
                >
                  {currentStep === tutorialSteps.length - 1
                    ? "Complete"
                    : "Next"}
                  {!currentStep ? <ArrowRight className="h-4 w-4" /> : null}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress */}
        <Card>
          <CardContent className="py-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-muted-foreground text-sm">
                {currentStep + 1} of {tutorialSteps.length}
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </CardContent>
        </Card>

        {/* Quick Links */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
              <Button variant="outline" size="sm" asChild>
                <Link href="/" className="flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/products" className="flex items-center gap-2">
                  <Package2 className="h-4 w-4" />
                  Products
                </Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/products/new" className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  Create Product
                </Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/settings" className="flex items-center gap-2">
                  <SettingsIcon className="h-4 w-4" />
                  Settings
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
