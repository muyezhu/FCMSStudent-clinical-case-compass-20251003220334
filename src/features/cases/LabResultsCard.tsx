
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { TestTube, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { typography, componentSpacing, cardLayouts } from "@/lib/design-system";

interface LabResultsCardProps {
  onLabResultsChange?: (results: LabTest[]) => void;
  initialResults?: LabTest[];
}

export interface LabTest {
  id: string;
  name: string;
  value: string;
  unit: string;
}

// Expanded lab test options in alphabetical order
const LAB_TEST_OPTIONS = [
  { name: "ALT (Alanine Aminotransferase)", unit: "U/L" },
  { name: "Albumin", unit: "g/dL" },
  { name: "Alkaline Phosphatase", unit: "U/L" },
  { name: "AST (Aspartate Aminotransferase)", unit: "U/L" },
  { name: "Bilirubin, Direct", unit: "mg/dL" },
  { name: "Bilirubin, Total", unit: "mg/dL" },
  { name: "Blood Glucose", unit: "mg/dL" },
  { name: "Blood Urea Nitrogen", unit: "mg/dL" },
  { name: "C-Reactive Protein", unit: "mg/L" },
  { name: "Calcium", unit: "mg/dL" },
  { name: "Chloride", unit: "mmol/L" },
  { name: "Complete Blood Count (CBC)", unit: "" },
  { name: "Creatinine", unit: "mg/dL" },
  { name: "D-Dimer", unit: "ng/mL" },
  { name: "Erythrocyte Sedimentation Rate", unit: "mm/hr" },
  { name: "Ferritin", unit: "ng/mL" },
  { name: "Fibrinogen", unit: "mg/dL" },
  { name: "GGT (Gamma-Glutamyl Transferase)", unit: "U/L" },
  { name: "Hematocrit", unit: "%" },
  { name: "Hemoglobin", unit: "g/dL" },
  { name: "Hemoglobin A1C", unit: "%" },
  { name: "Iron", unit: "μg/dL" },
  { name: "Lactate", unit: "mmol/L" },
  { name: "Lipase", unit: "U/L" },
  { name: "Lipid Panel", unit: "mg/dL" },
  { name: "Magnesium", unit: "mg/dL" },
  { name: "Partial Thromboplastin Time", unit: "sec" },
  { name: "Platelets", unit: "K/μL" },
  { name: "Potassium", unit: "mmol/L" },
  { name: "Procalcitonin", unit: "ng/mL" },
  { name: "Prothrombin Time", unit: "sec" },
  { name: "Sodium", unit: "mmol/L" },
  { name: "Thyroid Stimulating Hormone", unit: "mIU/L" },
  { name: "Thyroxine (T4)", unit: "μg/dL" },
  { name: "Troponin I", unit: "ng/mL" },
  { name: "Urinalysis", unit: "" },
  { name: "White Blood Cell Count", unit: "K/μL" },
  { name: "Other", unit: "" }
];

export function LabResultsCard({ onLabResultsChange, initialResults = [] }: LabResultsCardProps) {
  const [labResults, setLabResults] = useState<LabTest[]>(initialResults);

  const handleAddTest = () => {
    const newTest: LabTest = {
      id: `lab-${Date.now()}`,
      name: "",
      value: "",
      unit: ""
    };
    
    const updatedResults = [...labResults, newTest];
    setLabResults(updatedResults);
    
    if (onLabResultsChange) {
      onLabResultsChange(updatedResults);
    }
  };

  const handleRemoveTest = (id: string) => {
    const updatedResults = labResults.filter(test => test.id !== id);
    setLabResults(updatedResults);
    
    if (onLabResultsChange) {
      onLabResultsChange(updatedResults);
    }
  };

  const handleTestChange = (id: string, field: keyof LabTest, value: string) => {
    const updatedResults = labResults.map(test => {
      if (test.id === id) {
        const updatedTest = { ...test, [field]: value };
        
        // Set the unit when test name is selected
        if (field === "name") {
          const selectedTest = LAB_TEST_OPTIONS.find(option => option.name === value);
          if (selectedTest) {
            updatedTest.unit = selectedTest.unit;
          }
        }
        
        return updatedTest;
      }
      return test;
    });
    
    setLabResults(updatedResults);
    
    if (onLabResultsChange) {
      onLabResultsChange(updatedResults);
    }
  };

  return (
    <Card className="border-medical-200 shadow-sm hover:shadow-md transition-shadow duration-200">
      <CardContent className={cn(cardLayouts.padding.sm, cardLayouts.stack.sm)}>
        {labResults.length === 0 ? (
          <div className={cn(typography.body.sm, "text-medical-500 italic")}>No lab tests added yet</div>
        ) : (
          labResults.map((test) => (
            <div key={test.id} className="border border-medical-100 rounded-lg p-3 sm:p-4 bg-white">
              <div className="flex justify-between mb-2 sm:mb-3">
                <div className="flex items-center gap-2">
                  <TestTube className={cn(componentSpacing.icon.sm, "text-medical-600")} />
                  <Label className={cn(typography.label, "text-medical-700")}>Test</Label>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-7 w-7 sm:h-8 sm:w-8 p-0" 
                  onClick={() => handleRemoveTest(test.id)}
                >
                  <X className={cn(componentSpacing.icon.sm, "text-medical-500")} />
                </Button>
              </div>
              <Select
                value={test.name}
                onValueChange={(value) => handleTestChange(test.id, "name", value)}
              >
                <SelectTrigger className={cn("w-full mb-2 sm:mb-3 h-8 sm:h-9 border-medical-200", typography.body.sm)}>
                  <SelectValue placeholder="Select test" />
                </SelectTrigger>
                <SelectContent>
                  {LAB_TEST_OPTIONS.map((option) => (
                    <SelectItem key={option.name} value={option.name} className={typography.body.sm}>
                      {option.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex-grow">
                  <Label className={cn(typography.label, "text-medical-600")}>Result Value</Label>
                  <Input
                    value={test.value}
                    onChange={(e) => handleTestChange(test.id, "value", e.target.value)}
                    className={cn("h-8 sm:h-9 px-2 sm:px-3 py-1 sm:py-1.5 border-medical-200", typography.body.sm)}
                    placeholder="Result"
                  />
                </div>
                {test.unit && (
                  <div className="w-16 sm:w-20 flex-shrink-0">
                    <Label className={cn(typography.label, "text-medical-600")}>Unit</Label>
                    <div className={cn(
                      "h-8 sm:h-9 px-2 sm:px-3 py-1 sm:py-1.5 border border-medical-200 bg-medical-50 rounded-md flex items-center",
                      typography.body.sm
                    )}>
                      {test.unit}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        
        <Button
          type="button"
          variant="outline"
          size="sm"
          className={cn(
            "w-full mt-2 sm:mt-3 border-dashed border-medical-300 hover:bg-medical-50 text-medical-600 hover:text-medical-700",
            typography.body.sm
          )}
          onClick={handleAddTest}
        >
          <Plus className={cn(componentSpacing.icon.xs, "mr-1.5 text-medical-600")} /> 
          Add Lab Test
        </Button>
      </CardContent>
    </Card>
  );
}
