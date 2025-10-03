import React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { 
  Home, 
  Briefcase, 
  Calendar, 
  BookOpen, 
  FileText,
  Settings,
  LogOut,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "@/app/AuthContext";
import { useSidebar } from "@/components/ui/sidebar";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { componentSpacing, typography } from "@/lib/design-system";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
}

const navigationItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Cases",
    href: "/cases",
    icon: Briefcase,
  },
  {
    title: "Schedule",
    href: "/schedule",
    icon: Calendar,
  },
  {
    title: "Study",
    href: "/study",
    icon: BookOpen,
  },
  {
    title: "Resources",
    href: "/resources",
    icon: FileText,
  },
];

function SidebarContent() {
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <div className="flex h-full flex-col">
      {/* Logo/Brand */}
      <div className={cn(
        "flex items-center gap-2 border-b px-4 py-4 sm:py-5",
        isCollapsed && "justify-center"
      )}>
        <Briefcase className={cn(componentSpacing.icon.lg, "text-primary")} />
        {!isCollapsed && (
          <span className={cn(typography.heading.h5, "text-primary")}>
            Clinical Compass
          </span>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1 sm:space-y-1.5">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.href || 
                           (item.href === "/cases" && location.pathname.startsWith("/cases"));
            const Icon = item.icon;
            
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 sm:py-2.5 transition-all duration-200",
                  "hover:bg-accent hover:text-accent-foreground",
                  isActive && "bg-primary/10 text-primary font-medium",
                  isCollapsed && "justify-center"
                )}
              >
                <Icon className={cn(
                  componentSpacing.icon.md,
                  isActive && "text-primary"
                )} />
                {!isCollapsed && (
                  <span className={cn(
                    typography.body.base,
                    isActive && "font-medium"
                  )}>
                    {item.title}
                  </span>
                )}
                {!isCollapsed && item.badge && (
                  <span className="ml-auto flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* User Section */}
      <div className="border-t p-3 sm:p-4">
        {user && !isCollapsed && (
          <div className={cn("mb-3 flex items-center gap-3", typography.body.sm)}>
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-primary/10">
              <User className={componentSpacing.icon.sm} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate font-medium">{user.email}</p>
            </div>
          </div>
        )}
        
        <div className={cn("space-y-1", isCollapsed && "flex flex-col items-center")}>
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "w-full justify-start",
              isCollapsed && "w-auto px-2"
            )}
            asChild
          >
            <Link to="/settings">
              <Settings className={componentSpacing.icon.sm} />
              {!isCollapsed && <span className="ml-2">Settings</span>}
            </Link>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "w-full justify-start text-destructive hover:text-destructive",
              isCollapsed && "w-auto px-2"
            )}
            onClick={signOut}
          >
            <LogOut className={componentSpacing.icon.sm} />
            {!isCollapsed && <span className="ml-2">Sign Out</span>}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const { isMobile, openMobile, setOpenMobile, state } = useSidebar();
  
  if (isMobile) {
    // Mobile: Use Sheet
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent side="left" className="w-64 p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    );
  }

  // Desktop: Fixed sidebar
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-background border-r transition-all duration-300",
        state === "expanded" ? "w-64" : "w-16"
      )}
    >
      <SidebarContent />
    </aside>
  );
}