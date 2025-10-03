import React, { memo, useMemo } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { Clipboard, Stethoscope, Tag, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MedicalCase } from "@/types/case";
import { typography, componentSpacing } from "@/lib/design-system";

/**
 * ────────────────────────────────────────────────────────────────────────────────
 * CONSTANTS & HELPERS
 * ────────────────────────────────────────────────────────────────────────────────
 */
const VISIBLE_TAGS = 2;

function getPrimaryDiagnosis(caseData: MedicalCase) {
  if (!caseData.diagnoses?.length) return null;
  return (
    caseData.diagnoses.find((d) => d.status === "confirmed") ||
    caseData.diagnoses[0]
  );
}

function TagPill({ tag }: { tag: MedicalCase["tags"][number] }) {
  return (
    <span
      key={tag.id}
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-105"
      style={{
        backgroundColor: `${tag.color}20`, // subtle tint
        color: tag.color,
      }}
    >
      {tag.name}
    </span>
  );
}

/**
 * ────────────────────────────────────────────────────────────────────────────────
 * PROPS
 * ────────────────────────────────────────────────────────────────────────────────
 */
export interface CaseCardProps {
  medicalCase: MedicalCase;
  className?: string;
}

/**
 * Compact card summarising a clinical case.
 */
export const CaseCard: React.FC<CaseCardProps> = memo(
  ({ medicalCase, className }) => {
    const primaryDx = useMemo(() => getPrimaryDiagnosis(medicalCase), [medicalCase]);

    const createdDate = useMemo(
      () => format(new Date(medicalCase.createdAt), "MMM d, yyyy"),
      [medicalCase.createdAt],
    );

    const visibleTags = medicalCase.tags?.slice(0, VISIBLE_TAGS) ?? [];
    const hiddenTagCount = (medicalCase.tags?.length ?? 0) - visibleTags.length;

    return (
      <Card
        className={cn(
          "flex h-full flex-col transition-all duration-200 hover:scale-[1.01] hover:shadow-lg",
          className,
        )}
      >
        {/* — Header — */}
        <CardHeader className="flex-shrink-0 p-4 sm:p-5 pb-3 sm:pb-4">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className={cn("line-clamp-2 leading-tight", typography.heading.h4)} title={medicalCase.title}>
              {medicalCase.title}
            </CardTitle>
            <time
              dateTime={new Date(medicalCase.createdAt).toISOString()}
              className={cn("flex-shrink-0 whitespace-nowrap", typography.caption)}
            >
              {createdDate}
            </time>
          </div>

          <div className={cn("mt-2 flex items-center text-muted-foreground", typography.body.sm)}>
            <User className={cn("mr-2 flex-shrink-0", componentSpacing.icon.sm)} aria-hidden />
            {medicalCase.patient.name}, {medicalCase.patient.age} y/o {medicalCase.patient.gender}
          </div>
        </CardHeader>

        {/* — Body — */}
        <CardContent className="flex flex-1 flex-col px-4 sm:px-5 pb-4 sm:pb-5">
          <div className="flex-1 space-y-3 sm:space-y-4">
            {/* Chief complaint */}
            <section>
              <h4 className={cn("mb-1.5 flex items-center font-medium text-primary", typography.label)}>
                <Clipboard className={cn("mr-2 flex-shrink-0", componentSpacing.icon.sm)} aria-hidden /> 
                Chief Complaint
              </h4>
              <p className={cn("line-clamp-2 text-muted-foreground", typography.body.sm)} title={medicalCase.chiefComplaint}>
                {medicalCase.chiefComplaint}
              </p>
            </section>

            {/* Diagnosis */}
            {primaryDx && (
              <section>
                <h4 className={cn("mb-1.5 flex items-center font-medium text-primary", typography.label)}>
                  <Stethoscope className={cn("mr-2 flex-shrink-0", componentSpacing.icon.sm)} aria-hidden /> 
                  Diagnosis
                </h4>
                <p className={cn("line-clamp-2 text-muted-foreground", typography.body.sm)} title={primaryDx.name}>
                  {primaryDx.name}
                  {primaryDx.status !== "confirmed" && (
                    <span className={cn("ml-1", typography.caption)}>({primaryDx.status})</span>
                  )}
                </p>
              </section>
            )}
          </div>

          {/* Tags & action */}
          <footer className="mt-4 sm:mt-5 border-t border-medical-100 pt-3 sm:pt-4">
            <h4 className={cn("mb-2 flex items-center font-medium text-primary", typography.label)}>
              <Tag className={cn("mr-2 flex-shrink-0", componentSpacing.icon.sm)} aria-hidden /> 
              Tags
            </h4>
            <div className="mb-3 sm:mb-4 flex flex-wrap gap-1.5 sm:gap-2">
              {visibleTags.map((tag) => (
                <TagPill key={tag.id} tag={tag} />
              ))}
              {hiddenTagCount > 0 && (
                <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-xs sm:text-sm font-medium text-muted-foreground">
                  +{hiddenTagCount}
                </span>
              )}
            </div>
            <div className="flex justify-end">
              <Button asChild size="sm" variant="outline" className="text-sm sm:text-base">
                <Link to={`/cases/${medicalCase.id}`}>View Details</Link>
              </Button>
            </div>
          </footer>
        </CardContent>
      </Card>
    );
  },
);

CaseCard.displayName = "CaseCard";
