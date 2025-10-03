import React, { memo, useMemo } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { Clipboard, Stethoscope, Tag, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MedicalCase } from "@/types/case";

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
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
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
          "flex h-full flex-col border border-medical-100/70 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md",
          className,
        )}
      >
        {/* — Header — */}
        <CardHeader className="flex-shrink-0 space-y-3 px-6 pb-4 sm:space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <CardTitle
              className="line-clamp-2 !text-lg leading-tight tracking-tight sm:!text-xl lg:!text-2xl"
              title={medicalCase.title}
            >
              {medicalCase.title}
            </CardTitle>
            <time
              dateTime={new Date(medicalCase.createdAt).toISOString()}
              className="flex-shrink-0 whitespace-nowrap text-xs text-muted-foreground sm:text-sm"
            >
              {createdDate}
            </time>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground sm:text-base">
            <User className="h-4 w-4 flex-shrink-0" aria-hidden />
            {medicalCase.patient.name}, {medicalCase.patient.age} y/o {medicalCase.patient.gender}
          </div>
        </CardHeader>

        {/* — Body — */}
        <CardContent className="flex flex-1 flex-col gap-6 border-t border-medical-100/70 px-6 pb-6 pt-6 sm:gap-7">
          <div className="flex-1 space-y-4">
            {/* Chief complaint */}
            <section className="space-y-2">
              <h4 className="flex items-center gap-2 text-sm font-semibold text-primary sm:text-base">
                <Clipboard className="h-4 w-4 flex-shrink-0" aria-hidden /> Chief Complaint
              </h4>
              <p className="line-clamp-2 text-sm text-muted-foreground sm:text-base" title={medicalCase.chiefComplaint}>
                {medicalCase.chiefComplaint}
              </p>
            </section>

            {/* Diagnosis */}
            {primaryDx && (
              <section className="space-y-2">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-primary sm:text-base">
                  <Stethoscope className="h-4 w-4 flex-shrink-0" aria-hidden /> Diagnosis
                </h4>
                <p className="line-clamp-2 text-sm text-muted-foreground sm:text-base" title={primaryDx.name}>
                  {primaryDx.name}
                  {primaryDx.status !== "confirmed" && (
                    <span className="ml-1 text-xs">({primaryDx.status})</span>
                  )}
                </p>
              </section>
            )}
          </div>

          {/* Tags & action */}
          <footer className="space-y-3 border-t border-dashed border-medical-100/70 pt-4 sm:space-y-4">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-primary sm:text-base">
              <Tag className="h-4 w-4 flex-shrink-0" aria-hidden /> Tags
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {visibleTags.map((tag) => (
                <TagPill key={tag.id} tag={tag} />
              ))}
              {hiddenTagCount > 0 && (
                <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                  +{hiddenTagCount}
                </span>
              )}
            </div>
            <div className="flex justify-end">
              <Button asChild size="sm" variant="outline" className="px-4">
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
