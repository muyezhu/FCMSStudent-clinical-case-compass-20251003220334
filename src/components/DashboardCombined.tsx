import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { MedicalCase } from "@/types/case";
import { format } from "date-fns";
import { Briefcase, CheckCircle, FileEdit, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { typography, componentSpacing, cardLayouts } from "@/lib/design-system";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  icon,
  description,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("hover:shadow-md transition-all duration-200 hover:scale-[1.02]", className)}>
      <CardHeader className={cn("flex flex-row items-center justify-between", cardLayouts.headerPadding.sm, "pb-2 sm:pb-3")}>
        <CardTitle className={cn(typography.label, "text-muted-foreground")}>
          {title}
        </CardTitle>
        <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </CardHeader>
      <CardContent className={cardLayouts.contentPadding.sm}>
        <div className={cn("font-bold", typography.display.xs)}>{value}</div>
        {description && (
          <p className={cn("mt-1 sm:mt-1.5", typography.caption)}>{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

export function ActiveCasesWidget() {
  return (
    <StatCard
      title="Active Cases"
      value="0" 
      icon={<Briefcase className={cn(componentSpacing.icon.sm, "text-muted-foreground")} />}
      description="Currently ongoing cases"
    />
  );
}

export function CompletedWidget() {
  return (
    <StatCard
      title="Completed Cases"
      value="0" 
      icon={<CheckCircle className={cn(componentSpacing.icon.sm, "text-muted-foreground")} />}
      description="Successfully closed cases"
    />
  );
}

export function DraftsWidget() {
  return (
    <StatCard
      title="Drafts"
      value="0" 
      icon={<FileEdit className={cn(componentSpacing.icon.sm, "text-muted-foreground")} />}
      description="Cases saved as drafts"
    />
  );
}

export function QuickStartPanel() {
  // Placeholder for actual draft cases
  const draftCases = [
    { id: 1, title: "Draft: Follow-up on Patient Y", progress: 50, currentStep: "Step 2 of 4: Patient Info" },
    { id: 2, title: "Draft: Initial Assessment for Patient Z", progress: 25, currentStep: "Step 1 of 4: Chief Complaint" },
  ];
  // const draftCases = []; // Use this to test the "No draft cases" message

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Start</CardTitle>
      </CardHeader>
      <CardContent className={cn(cardLayouts.contentPadding.md, "space-y-5 sm:space-y-6")}>
        <Link to="/cases/new" className="block">
          <Button size="lg" className="w-full text-base sm:text-lg py-5 sm:py-6 shadow-md hover:shadow-lg transition-all duration-200">
            + New Clinical Case
          </Button>
        </Link>

        <div>
          <h3 className={cn(typography.heading.h5, "mb-3 sm:mb-4 text-foreground")}>Resume Drafts</h3>
          {draftCases.length > 0 ? (
            <div className={cardLayouts.stack.md}>
              {draftCases.map((draft) => (
                <Link to={`/cases/new?draftId=${draft.id}`} key={draft.id} className="block hover:no-underline">
                  <Card className="hover:shadow-md transition-all duration-200 hover:scale-[1.01] bg-background/50 hover:bg-background/80">
                    <CardContent className={cardLayouts.padding.sm}>
                      <div className="flex justify-between items-center mb-2">
                        <p className={cn(typography.body.base, "font-medium text-foreground")}>{draft.title}</p>
                      </div>
                      <Progress value={draft.progress} className="h-2 mb-1.5" />
                      <p className={typography.caption}>{draft.currentStep}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <p className={cn(typography.body.sm, "text-muted-foreground text-center py-4")}>
              No draft cases to resume. Start a new case to see it here.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function RecentActivity() {
  // Placeholder for actual activity items
  const activityItems = [
    { id: 1, description: "Case 'Viral Pneumonia' updated", time: "2 hours ago" },
    { id: 2, description: "New case 'Sprained Ankle' created", time: "1 day ago" },
    { id: 3, description: "Settings updated: Notifications enabled", time: "3 days ago" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {activityItems.length > 0 ? (
          <ul className={cardLayouts.stack.md}>
            {activityItems.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <span className={cn(typography.body.sm, "text-muted-foreground")}>●</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn(typography.body.sm, "font-medium text-foreground truncate")}>
                    {item.description}
                  </p>
                  <p className={typography.caption}>
                    {item.time}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className={cn(typography.body.sm, "text-muted-foreground")}>No recent activity yet.</p>
        )}
      </CardContent>
    </Card>
  );
}

interface RecentCasesListProps {
  cases: MedicalCase[];
}

export function RecentCasesList({ cases }: RecentCasesListProps) {
  if (cases.length === 0) {
    return (
      <Card className="border-border shadow-md transition-all duration-200 hover:shadow-lg">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <p className="text-muted-foreground mb-4 text-center">No cases found</p>
          <Button asChild>
            <Link to="/cases/new">Add your first case</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border shadow-md transition-all duration-200 hover:shadow-lg">
      <CardHeader className={cn(cardLayouts.headerPadding.md, "pb-3 sm:pb-4")}>
        <CardTitle className={typography.heading.h4}>Recent Cases</CardTitle>
        <CardDescription className={typography.body.sm}>Your most recently updated cases</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {cases.map((medCase) => (
            <Link
              key={medCase.id}
              to={`/cases/${medCase.id}`}
              className="block hover:bg-muted/50 px-4 sm:px-5 lg:px-6 py-3 sm:py-4 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className={cn(typography.body.base, "font-medium text-primary")}>{medCase.title}</h3>
                  <p className={cn(typography.body.sm, "text-muted-foreground mt-1")}>
                    {medCase.patient.name}, {medCase.patient.age} y/o{" "}
                    {medCase.patient.gender}
                  </p>
                </div>
                <div className={cn(typography.body.sm, "text-muted-foreground")}>
                  {format(new Date(medCase.updatedAt), "MMM d, yyyy")}
                </div>
              </div>
              <div className="flex gap-1.5 sm:gap-2 mt-2 flex-wrap">
                {medCase.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-xs sm:text-sm transition-all duration-200 hover:scale-105"
                    style={{
                      backgroundColor: `${tag.color}20`,
                      color: tag.color,
                    }}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function SearchBar() {
  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className={cn(componentSpacing.icon.md, "text-muted-foreground")} />
      </div>
      <Input
        type="search"
        placeholder="Search case titles and chief complaints..."
        className="pl-10 pr-4 py-2 h-10 sm:h-11 text-sm sm:text-base w-full"
      />
    </div>
  );
}
