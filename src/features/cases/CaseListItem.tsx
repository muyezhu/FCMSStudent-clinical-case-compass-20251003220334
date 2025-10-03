
import React, { memo } from "react";
import { Link } from "react-router-dom";
import { MedicalCase } from "@/types/case";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  User,
  Clipboard,
  Eye,
  Edit,
  Trash2,
  Tag as TagIcon,
  CalendarDays,
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface CaseListItemProps {
  medicalCase: MedicalCase;
  className?: string;
  onDelete: (caseId: string) => void;
}

export const CaseListItem = memo<CaseListItemProps>(({ medicalCase, className, onDelete }) => {
  const primaryTag = medicalCase.tags && medicalCase.tags.length > 0 ? medicalCase.tags[0] : null;
  // Simplified: just show the first tag, or more sophisticated logic like in CaseCard can be adopted if needed.

  const handleDelete = () => {
    onDelete(medicalCase.id);
  };

  return (
    <Card
      className={cn(
        "transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md",
        "border border-medical-100/70",
        className,
      )}
    >
      <CardContent className="flex flex-col gap-4 p-5 sm:gap-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          {/* Left Section: Main Info (takes up more space) */}
          <div className="min-w-0 flex-1 space-y-3">
            <h3 className="truncate text-lg font-semibold tracking-tight sm:text-xl" title={medicalCase.title}>
              {medicalCase.title}
            </h3>

            <div
              className="flex items-center gap-2 text-sm text-muted-foreground sm:text-base"
              title={`Patient: ${medicalCase.patient.name}, ${medicalCase.patient.age} y/o ${medicalCase.patient.gender}`}
            >
              <User className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">{medicalCase.patient.name}, {medicalCase.patient.age} y/o {medicalCase.patient.gender}</span>
            </div>

            <div
              className="flex items-start gap-2 text-sm text-muted-foreground sm:text-base"
              title={`Complaint: ${medicalCase.chiefComplaint}`}
            >
              <Clipboard className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <p className="line-clamp-2">
                {medicalCase.chiefComplaint}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground sm:text-sm">
              <CalendarDays className="h-3.5 w-3.5 flex-shrink-0" />
              <span>Created: {format(new Date(medicalCase.createdAt), "MMM d, yyyy")}</span>
            </div>
          </div>

          {/* Right Section: Tags & Actions (fixed width or shrinks less) */}
          <div className="flex flex-shrink-0 flex-col items-start gap-3 sm:items-end">
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
              {primaryTag && (
                <span
                  key={primaryTag.id}
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                  style={{
                    backgroundColor: `${primaryTag.color}20`, // Assuming hex color with alpha
                    color: primaryTag.color,
                  }}
                  title={`Tag: ${primaryTag.name}`}
                >
                  <TagIcon className="mr-1 h-3 w-3" /> {primaryTag.name}
                </span>
              )}
              {/* Add more tags or a "+N" badge if needed, similar to CaseCard */}
              {medicalCase.tags && medicalCase.tags.length > 1 && (
                <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  +{medicalCase.tags.length - 1}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5 pt-1 sm:pt-2">
              <Button variant="ghost" size="sm" asChild title="View Case">
                <Link to={`/cases/${medicalCase.id}`}>
                  <Eye className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild title="Edit Case">
                <Link to={`/cases/edit/${medicalCase.id}`}>
                  <Edit className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="ghost" size="sm" onClick={handleDelete} title="Delete Case">
                <Trash2 className="h-4 w-4 text-destructive hover:text-destructive/80" />
              </Button>
            </div>
          </div>

        </div>
      </CardContent>
    </Card>
  );
});

CaseListItem.displayName = "CaseListItem";
