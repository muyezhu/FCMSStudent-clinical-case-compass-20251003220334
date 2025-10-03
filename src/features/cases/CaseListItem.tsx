
import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { MedicalCase } from '@/types/case';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Clipboard, Eye, Edit, Trash2, Tag as TagIcon, CalendarDays } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { typography, componentSpacing } from '@/lib/design-system';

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
    <Card className={cn("hover:shadow-md transition-all duration-200 hover:scale-[1.005]", className)}>
      <CardContent className="p-3 sm:p-4 lg:p-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
          
          {/* Left Section: Main Info */}
          <div className="flex-grow space-y-2 sm:space-y-2.5 min-w-0">
            <h3 className={cn("font-semibold truncate", typography.heading.h5)} title={medicalCase.title}>
              {medicalCase.title}
            </h3>

            <div className={cn("flex items-center text-muted-foreground", typography.body.sm)} 
                 title={`Patient: ${medicalCase.patient.name}, ${medicalCase.patient.age} y/o ${medicalCase.patient.gender}`}>
              <User className={cn("mr-2 flex-shrink-0", componentSpacing.icon.sm)} />
              <span className="truncate">
                {medicalCase.patient.name}, {medicalCase.patient.age} y/o {medicalCase.patient.gender}
              </span>
            </div>

            <div className={cn("flex items-start text-muted-foreground", typography.body.sm)} 
                 title={`Complaint: ${medicalCase.chiefComplaint}`}>
              <Clipboard className={cn("mr-2 mt-0.5 flex-shrink-0", componentSpacing.icon.sm)} />
              <p className="truncate">
                {medicalCase.chiefComplaint}
              </p>
            </div>
            
            <div className={cn("flex items-center text-muted-foreground pt-1", typography.caption)}>
              <CalendarDays className={cn("mr-1.5 flex-shrink-0", componentSpacing.icon.xs)} />
              <span>Created: {format(new Date(medicalCase.createdAt), "MMM d, yyyy")}</span>
            </div>
          </div>

          {/* Right Section: Tags & Actions */}
          <div className="flex sm:flex-col items-start sm:items-end justify-between sm:justify-start gap-3 sm:gap-2 sm:flex-shrink-0">
            {/* Tags */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {primaryTag && (
                <span
                  key={primaryTag.id}
                  className="inline-flex items-center px-2.5 py-1 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-105"
                  style={{
                    backgroundColor: `${primaryTag.color}20`,
                    color: primaryTag.color,
                  }}
                  title={`Tag: ${primaryTag.name}`}
                >
                  <TagIcon className={cn("mr-1", componentSpacing.icon.xs)} /> 
                  {primaryTag.name}
                </span>
              )}
               {medicalCase.tags && medicalCase.tags.length > 1 && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs sm:text-sm font-medium bg-muted text-muted-foreground">
                    +{medicalCase.tags.length - 1}
                  </span>
                )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1 sm:gap-1.5 sm:pt-2">
              <Button variant="ghost" size="sm" asChild title="View Case" className="h-8 w-8 sm:h-9 sm:w-9 p-0">
                <Link to={`/cases/${medicalCase.id}`}>
                  <Eye className={componentSpacing.icon.sm} />
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild title="Edit Case" className="h-8 w-8 sm:h-9 sm:w-9 p-0">
                <Link to={`/cases/edit/${medicalCase.id}`}>
                  <Edit className={componentSpacing.icon.sm} />
                </Link>
              </Button>
              <Button variant="ghost" size="sm" onClick={handleDelete} title="Delete Case" className="h-8 w-8 sm:h-9 sm:w-9 p-0">
                <Trash2 className={cn(componentSpacing.icon.sm, "text-destructive hover:text-destructive/80")} />
              </Button>
            </div>
          </div>

        </div>
      </CardContent>
    </Card>
  );
});

CaseListItem.displayName = "CaseListItem";
