
import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, Search, Filter, Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { getCases } from "@/lib/api/cases";
import { CaseCard } from "@/features/cases/CaseCard";
import { CaseListItem } from "@/features/cases/CaseListItem";

const Cases = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { data: cases, isLoading, isError } = useQuery({
    queryKey: ["cases", searchQuery],
    queryFn: () => getCases(searchQuery),
  });

  const filteredCases = useMemo(() => {
    if (!cases) return [];
    return cases.filter((caseItem) =>
      caseItem.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [cases, searchQuery]);

  const handleDelete = (caseId: string) => {
    console.log("Delete case:", caseId);
    // TODO: Implement delete functionality
  };

  if (isLoading) {
    return <div>Loading cases...</div>;
  }

  if (isError) {
    return <div>Error loading cases.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Cases</h1>
        <Link to="/cases/new">
          <Button size="lg" className="gap-2 px-5">
            <Plus className="h-4 w-4" />
            Add Case
          </Button>
        </Link>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto_auto] sm:items-center">
        <Input
          type="text"
          placeholder="Search cases..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-11"
        />
        <Button variant="outline" className="gap-2 sm:w-auto">
          <Search className="h-4 w-4" />
          Search
        </Button>
        <Button variant="ghost" className="gap-2 sm:w-auto">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
        <Button
          variant="ghost"
          onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
          className="gap-2 sm:justify-self-end"
        >
          {viewMode === "grid" ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
          <span className="text-sm font-medium text-muted-foreground">
            {viewMode === "grid" ? "List" : "Grid"} view
          </span>
        </Button>
      </div>

      {filteredCases.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No cases found</CardTitle>
          </CardHeader>
          <CardContent>
            <p>No cases match your search criteria.</p>
          </CardContent>
        </Card>
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
              : "space-y-4"
          }
        >
          {viewMode === "grid" ? (
            filteredCases.map((caseItem) => (
              <CaseCard key={caseItem.id} medicalCase={caseItem} />
            ))
          ) : (
            filteredCases.map((caseItem) => (
              <CaseListItem key={caseItem.id} medicalCase={caseItem} onDelete={handleDelete} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Cases;
