import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { typography, cardLayouts, componentSpacing, grid } from "@/lib/design-system";
import { Info, CheckCircle, AlertCircle, XCircle } from "lucide-react";

export default function DesignSystemShowcase() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className={cn(typography.display.md, "text-primary")}>
          Design System Showcase
        </h1>
        <p className={cn(typography.body.lg, "text-muted-foreground")}>
          Demonstrating responsive spacing, typography, and card layouts
        </p>
      </div>

      {/* Typography Section */}
      <section className="space-y-6">
        <h2 className={cn(typography.heading.h2, "border-b pb-2")}>
          Typography Scale
        </h2>
        
        <Card>
          <CardHeader>
            <CardTitle>Responsive Typography</CardTitle>
            <CardDescription>Text scales appropriately across breakpoints</CardDescription>
          </CardHeader>
          <CardContent className={cardLayouts.stack.md}>
            <div>
              <p className={cn(typography.overline, "mb-1")}>Display Large</p>
              <h1 className={typography.display.lg}>The quick brown fox</h1>
            </div>
            <div>
              <p className={cn(typography.overline, "mb-1")}>Display Medium</p>
              <h2 className={typography.display.md}>Jumps over the lazy dog</h2>
            </div>
            <div>
              <p className={cn(typography.overline, "mb-1")}>Heading 1</p>
              <h3 className={typography.heading.h1}>Primary heading style</h3>
            </div>
            <div>
              <p className={cn(typography.overline, "mb-1")}>Heading 2</p>
              <h4 className={typography.heading.h2}>Secondary heading style</h4>
            </div>
            <div>
              <p className={cn(typography.overline, "mb-1")}>Body Large</p>
              <p className={typography.body.lg}>
                This is large body text that scales responsively across different screen sizes.
              </p>
            </div>
            <div>
              <p className={cn(typography.overline, "mb-1")}>Body Base</p>
              <p className={typography.body.base}>
                This is standard body text with optimal readability on all devices.
              </p>
            </div>
            <div>
              <p className={cn(typography.overline, "mb-1")}>Caption</p>
              <p className={typography.caption}>
                Small supporting text for additional context
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Spacing Section */}
      <section className="space-y-6">
        <h2 className={cn(typography.heading.h2, "border-b pb-2")}>
          Spacing & Layout
        </h2>

        <div className={cn(grid.cols[3], grid.gap.md)}>
          {/* Small Card */}
          <Card>
            <CardHeader className={cardLayouts.headerPadding.sm}>
              <CardTitle className={typography.heading.h5}>Small Card</CardTitle>
            </CardHeader>
            <CardContent className={cardLayouts.contentPadding.sm}>
              <p className={typography.body.sm}>
                Compact spacing for dense information display
              </p>
              <div className="mt-3 flex gap-2">
                <Badge variant="secondary">Tag 1</Badge>
                <Badge variant="secondary">Tag 2</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Medium Card */}
          <Card>
            <CardHeader className={cardLayouts.headerPadding.md}>
              <CardTitle className={typography.heading.h4}>Medium Card</CardTitle>
            </CardHeader>
            <CardContent className={cardLayouts.contentPadding.md}>
              <p className={typography.body.base}>
                Standard spacing for typical content cards
              </p>
              <div className="mt-4 flex gap-2">
                <Button size="sm">Action</Button>
                <Button size="sm" variant="outline">Secondary</Button>
              </div>
            </CardContent>
          </Card>

          {/* Large Card */}
          <Card>
            <CardHeader className={cardLayouts.headerPadding.lg}>
              <CardTitle className={typography.heading.h3}>Large Card</CardTitle>
            </CardHeader>
            <CardContent className={cardLayouts.contentPadding.lg}>
              <p className={typography.body.lg}>
                Generous spacing for featured content
              </p>
              <div className="mt-5 flex gap-3">
                <Button>Primary Action</Button>
                <Button variant="outline">Learn More</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Component Sizes */}
      <section className="space-y-6">
        <h2 className={cn(typography.heading.h2, "border-b pb-2")}>
          Component Sizing
        </h2>

        <Card>
          <CardHeader>
            <CardTitle>Responsive Buttons</CardTitle>
          </CardHeader>
          <CardContent className={cn(cardLayouts.contentPadding.md, "space-y-4")}>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small Button</Button>
              <Button size="default">Default Button</Button>
              <Button size="lg">Large Button</Button>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <Button size="icon" variant="outline">
                <Info className={componentSpacing.icon.sm} />
              </Button>
              <Button size="icon">
                <CheckCircle className={componentSpacing.icon.md} />
              </Button>
              <Button size="icon" variant="secondary">
                <AlertCircle className={componentSpacing.icon.lg} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Alert Examples */}
      <section className="space-y-6">
        <h2 className={cn(typography.heading.h2, "border-b pb-2")}>
          Alert Components
        </h2>

        <div className={cardLayouts.stack.md}>
          <Alert>
            <Info className={componentSpacing.icon.sm} />
            <AlertDescription className={typography.body.base}>
              Default alert with responsive typography and spacing
            </AlertDescription>
          </Alert>

          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className={cn(componentSpacing.icon.sm, "text-green-600")} />
            <AlertDescription className={cn(typography.body.base, "text-green-800")}>
              Success alert with custom colors and consistent spacing
            </AlertDescription>
          </Alert>

          <Alert className="border-yellow-200 bg-yellow-50">
            <AlertCircle className={cn(componentSpacing.icon.sm, "text-yellow-600")} />
            <AlertDescription className={cn(typography.body.base, "text-yellow-800")}>
              Warning alert maintaining design system standards
            </AlertDescription>
          </Alert>

          <Alert className="border-red-200 bg-red-50">
            <XCircle className={cn(componentSpacing.icon.sm, "text-red-600")} />
            <AlertDescription className={cn(typography.body.base, "text-red-800")}>
              Error alert with proper icon sizing and text scaling
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* Grid Layouts */}
      <section className="space-y-6">
        <h2 className={cn(typography.heading.h2, "border-b pb-2")}>
          Responsive Grid
        </h2>

        <div className={cn(grid.cols[4], grid.gap.sm)}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Card key={i} className="hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
              <CardContent className={cardLayouts.padding.sm}>
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center">
                  <span className={cn(typography.heading.h3, "text-primary")}>
                    {i}
                  </span>
                </div>
                <p className={cn(typography.body.sm, "mt-2 text-center")}>
                  Grid Item {i}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Responsive Utilities Demo */}
      <section className="space-y-6">
        <h2 className={cn(typography.heading.h2, "border-b pb-2")}>
          Responsive Utilities
        </h2>

        <Card>
          <CardHeader>
            <CardTitle>Breakpoint Indicators</CardTitle>
            <CardDescription>Resize your browser to see responsive changes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-blue-100 rounded sm:hidden">
                <p className="text-blue-800 font-medium">Mobile View (< 640px)</p>
              </div>
              <div className="hidden sm:block md:hidden p-3 bg-green-100 rounded">
                <p className="text-green-800 font-medium">Small Tablet (640px - 768px)</p>
              </div>
              <div className="hidden md:block lg:hidden p-3 bg-yellow-100 rounded">
                <p className="text-yellow-800 font-medium">Tablet (768px - 1024px)</p>
              </div>
              <div className="hidden lg:block xl:hidden p-3 bg-purple-100 rounded">
                <p className="text-purple-800 font-medium">Desktop (1024px - 1280px)</p>
              </div>
              <div className="hidden xl:block p-3 bg-pink-100 rounded">
                <p className="text-pink-800 font-medium">Large Desktop (> 1280px)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}